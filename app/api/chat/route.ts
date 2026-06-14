import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getCharacter } from "@/lib/universes";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { messages, universeId, characterId, playerCharacter } = await req.json();

    const character = getCharacter(universeId, characterId);
    if (!character) {
      return NextResponse.json({ error: "Character not found" }, { status: 404 });
    }

    const playerContext = playerCharacter
      ? `\n\nEL JUGADOR (a quien llamas por su nombre en clave "${playerCharacter.alias || playerCharacter.name}"):\n- Nombre: ${playerCharacter.name}${playerCharacter.alias ? `, alias: ${playerCharacter.alias}` : ""}\n- Clase: ${playerCharacter.characterClass}\n- Trasfondo: ${playerCharacter.backstory}\n- Personalidad: ${playerCharacter.traits}\n- Objetivo: ${playerCharacter.goal}`
      : "";

    const systemPrompt = character.systemPrompt + playerContext;

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    });

    const content = response.content.find((b) => b.type === "text");
    return NextResponse.json({ reply: content?.text || "..." });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Error al conectar con la IA" },
      { status: 500 }
    );
  }
}
