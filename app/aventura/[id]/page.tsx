"use client";
import { useState, useEffect, useRef, use } from "react";
import Link from "next/link";
import { getUniverse } from "@/lib/universes";
import { Message, PlayerCharacter, Decision } from "@/types";

const STAT_COLORS: Record<string, string> = {
  fuerza: "#EF4444", inteligencia: "#3B82F6", carisma: "#C9A84C", sigilo: "#7C3AED", resistencia: "#22C55E",
};

function getTime() {
  const now = new Date();
  return `${now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`;
}

function parseId(id: string) {
  const parts = id.split("-");
  const charId = parts[parts.length - 1];
  const universeId = parts.slice(0, -1).join("-");
  return { universeId, charId };
}

export default function AventuraPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { universeId, charId } = parseId(id);
  const universe = getUniverse(universeId);
  const character = universe?.characters.find((c) => c.id === charId) || universe?.characters[0];

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [playerChar, setPlayerChar] = useState<PlayerCharacter | null>(null);
  const [relations, setRelations] = useState({ trust: character?.initialTrust || 35, bond: 20, tension: 15 });
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [activeTab, setActiveTab] = useState<"decisions" | "journal">("decisions");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("playerCharacter");
    if (saved) {
      try { setPlayerChar(JSON.parse(saved)); } catch {}
    }
    // Initial message
    setMessages([{
      id: "0",
      role: "assistant",
      content: character?.id === "profesor"
        ? "Llegas tarde. *Dobla el mapa sin mirarte.* En el plan, este momento estaba calculado al segundo. Dime por qué debería seguir confiando en ti."
        : `*Te observa en silencio por un momento.* Has llegado hasta aquí. Eso ya dice algo de ti. La pregunta es... ¿qué quieres exactamente?`,
      timestamp: new Date(),
    }]);
  }, [character]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content || loading) return;
    setInput("");
    if (textareaRef.current) { textareaRef.current.style.height = "auto"; }

    const userMsg: Message = { id: Date.now().toString(), role: "user", content, timestamp: new Date() };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);

    try {
      const apiMessages = [...messages, userMsg].map((m) => ({ role: m.role, content: m.content }));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, universeId, characterId: charId, playerCharacter: playerChar }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setMessages((m) => [...m, { id: (Date.now() + 1).toString(), role: "assistant", content: data.reply, timestamp: new Date() }]);

      // Update relations heuristic
      const lower = content.toLowerCase();
      setRelations((r) => ({
        trust: Math.min(100, Math.max(0, r.trust + (lower.includes("plan") || lower.includes("confío") ? 4 : lower.includes("no voy") ? -3 : 0))),
        bond: Math.min(100, Math.max(0, r.bond + (content.includes("*") ? 2 : 1))),
        tension: Math.min(100, Math.max(0, r.tension + (lower.includes("no") || lower.includes("nunca") ? 3 : -1))),
      }));

      const impact = lower.includes("confío") || lower.includes("plan") ? "positive" : lower.includes("no voy") ? "negative" : "neutral";
      setDecisions((d) => [{ id: Date.now().toString(), text: content.replace(/\*(.*?)\*/g, "$1").substring(0, 70), impact, timestamp: new Date() }, ...d.slice(0, 19)]);

    } catch (e) {
      setMessages((m) => [...m, { id: "err", role: "assistant", content: "⚠️ Error al conectar con la IA. Verifica tu API key en las variables de entorno.", timestamp: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = (text: string) => {
    return text.replace(/\*(.*?)\*/g, '<em class="text-[var(--text2)] not-italic opacity-80">$1</em>');
  };

  if (!universe || !character) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[var(--text2)]">
        <div className="text-center">
          <div className="text-4xl mb-4">🌌</div>
          <p className="mb-4">Universo no encontrado</p>
          <Link href="/universos" className="text-[var(--blue2)] hover:underline">← Volver a universos</Link>
        </div>
      </div>
    );
  }

  const quickChoices = [
    "Entiendo la situación. Dime qué necesitas de mí ahora mismo.",
    "Estoy aquí porque creo en el plan. No en el dinero.",
    "*Se queda en silencio y espera la siguiente pregunta.*",
  ];

  return (
    <div className="h-screen flex flex-col bg-[var(--bg)] overflow-hidden">

      {/* TOPBAR */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--bg2)] border-b border-[var(--border)] flex-shrink-0">
        <div className="flex items-center gap-3">
          <Link href={`/universos/${universeId}`} className="text-[var(--text3)] hover:text-[var(--text2)] text-sm transition-colors">←</Link>
          <div className="font-['Cinzel',serif] font-bold text-sm text-[var(--gold)]">Universe<span className="text-[var(--blue2)]">AI</span></div>
          <div className="w-px h-4 bg-[var(--border)]" />
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded text-xs border border-[rgba(239,68,68,0.25)] bg-[rgba(239,68,68,0.1)] text-red-400">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />EN VIVO
          </div>
          <span className="text-[var(--text2)] text-sm hidden md:block">{universe.name} · {character.role}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[var(--text3)] text-xs px-2 py-0.5 rounded bg-[var(--bg3)] border border-[var(--border)]">claude-sonnet-4</span>
          <button className="w-7 h-7 rounded-lg border border-[var(--border)] text-[var(--text3)] hover:text-[var(--text)] transition-colors flex items-center justify-center text-xs">⋯</button>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT PANEL */}
        <div className="hidden md:flex w-52 flex-shrink-0 flex-col border-r border-[var(--border)] bg-[var(--bg2)]">
          {/* Char */}
          <div className="p-4 border-b border-[var(--border)]">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl border border-[var(--border)] mb-3 bg-gradient-to-br ${universe.bgClass} relative`}>
              {character.emoji}
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--green)] border-2 border-[var(--bg2)]" />
            </div>
            <div className="font-['Cinzel',serif] text-sm font-semibold">{character.name}</div>
            <div className="text-[var(--text2)] text-xs mb-2">{character.role}</div>
          </div>

          {/* Relations */}
          <div className="p-4 border-b border-[var(--border)]">
            <div className="text-[var(--text3)] text-[10px] tracking-widest uppercase mb-3">Relaciones</div>
            {[
              { label: "Confianza", val: relations.trust, color: "var(--blue2)" },
              { label: "Vínculo", val: relations.bond, color: "var(--green)" },
              { label: "Tensión", val: relations.tension, color: "var(--amber)" },
            ].map(({ label, val, color }) => (
              <div key={label} className="mb-2.5">
                <div className="flex justify-between mb-1">
                  <span className="text-[var(--text2)] text-xs">{label}</span>
                  <span className="text-[var(--text3)] text-xs">{val}%</span>
                </div>
                <div className="h-1 bg-[var(--border)] rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${val}%`, background: color }} />
                </div>
              </div>
            ))}
          </div>

          {/* World events */}
          <div className="p-4 flex-1 overflow-y-auto">
            <div className="text-[var(--text3)] text-[10px] tracking-widest uppercase mb-3">Mundo ahora</div>
            {[
              { dot: "var(--red)", text: "Tensión alta en el grupo", time: "Hace 3 min" },
              { dot: "var(--amber)", text: "Personaje toma decisión inesperada", time: "Hace 9 min" },
              { dot: "var(--green)", text: "Nuevo punto desbloqueado", time: "Hace 18 min" },
            ].map((ev, i) => (
              <div key={i} className="flex gap-1.5 mb-3">
                <div className="w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0" style={{ background: ev.dot }} />
                <div>
                  <div className="text-[var(--text2)] text-xs leading-relaxed">{ev.text}</div>
                  <div className="text-[var(--text3)] text-[10px]">{ev.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CHAT */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4">
            <div className="text-center py-2 px-5 rounded-lg bg-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.12)] text-[var(--gold)] text-xs italic mx-4">
              — {universe.name} · {character.role} —
            </div>

            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 border border-[var(--border)] ${msg.role === "user" ? "bg-gradient-to-br from-[var(--purple)] to-[var(--blue)]" : `bg-gradient-to-br ${universe.bgClass}`}`}>
                  {msg.role === "user" ? "👤" : character.emoji}
                </div>
                <div className={`max-w-[72%] flex flex-col gap-1 ${msg.role === "user" ? "items-end" : ""}`}>
                  <div className="text-[10px] text-[var(--text3)] px-1">{msg.role === "user" ? "Tú" : character.name}</div>
                  <div
                    className={`px-4 py-3 text-sm leading-relaxed ${msg.role === "user"
                      ? "bg-[rgba(37,99,235,0.18)] border border-[rgba(37,99,235,0.25)] rounded-xl rounded-tr-sm"
                      : "bg-[var(--bg3)] border border-[var(--border)] rounded-xl rounded-tl-sm"
                    }`}
                    dangerouslySetInnerHTML={{ __html: renderContent(msg.content) }}
                  />
                  <div className="text-[10px] text-[var(--text3)] px-1">{getTime()}</div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2.5">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 border border-[var(--border)] bg-gradient-to-br ${universe.bgClass}`}>
                  {character.emoji}
                </div>
                <div className="flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[var(--bg3)] border border-[var(--border)]">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-[var(--text3)]"
                      style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick choices */}
          {messages.length <= 2 && (
            <div className="px-5 pb-2 flex-shrink-0">
              <div className="text-[var(--text3)] text-[10px] tracking-widest uppercase mb-2">Respuestas sugeridas</div>
              <div className="flex flex-col gap-1.5">
                {quickChoices.map((choice, i) => (
                  <button key={i} onClick={() => sendMessage(choice)} disabled={loading}
                    className="text-left px-3 py-2 rounded-lg bg-[var(--bg2)] border border-[var(--border)] text-[var(--text2)] text-xs hover:bg-[var(--bg4)] hover:border-[rgba(37,99,235,0.35)] hover:text-[var(--text)] transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="px-5 py-3 border-t border-[var(--border)] bg-[var(--bg2)] flex-shrink-0">
            <div className="flex gap-2 items-end bg-[var(--bg3)] border border-[var(--border)] rounded-xl px-3 py-2.5 focus-within:border-[rgba(37,99,235,0.4)] transition-colors">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px";
                }}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder="Escribe tu respuesta... (*acciones entre asteriscos*)"
                rows={1}
                disabled={loading}
                className="flex-1 bg-transparent border-none outline-none text-[var(--text)] text-sm resize-none leading-relaxed placeholder:text-[var(--text3)] disabled:opacity-50 max-h-24"
              />
              <button onClick={() => sendMessage()} disabled={loading || !input.trim()}
                className="w-8 h-8 rounded-lg bg-[var(--blue)] hover:bg-blue-700 disabled:bg-[var(--bg4)] disabled:text-[var(--text3)] text-white flex items-center justify-center text-sm transition-all flex-shrink-0 disabled:cursor-not-allowed">
                →
              </button>
            </div>
            <div className="text-[var(--text3)] text-[10px] mt-1.5 px-1">↵ Enviar &nbsp;·&nbsp; *texto* para acciones narrativas</div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="hidden lg:flex w-52 flex-shrink-0 flex-col border-l border-[var(--border)] bg-[var(--bg2)]">
          <div className="flex border-b border-[var(--border)] flex-shrink-0">
            {(["decisions", "journal"] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2.5 text-xs capitalize transition-all border-b-2 ${activeTab === tab ? "text-[var(--blue2)] border-[var(--blue2)]" : "text-[var(--text3)] border-transparent hover:text-[var(--text2)]"}`}>
                {tab === "decisions" ? "Decisiones" : "Diario"}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {activeTab === "decisions" && (
              <>
                <div className="text-[var(--text3)] text-[10px] tracking-widest uppercase mb-3">Tu historial</div>
                {decisions.length === 0 ? (
                  <div className="text-[var(--text3)] text-xs text-center mt-8">Tus decisiones aparecerán aquí</div>
                ) : decisions.map((d) => (
                  <div key={d.id} className="py-2 border-b border-[var(--border2)] last:border-b-0">
                    <div className="text-xs text-[var(--text2)] leading-relaxed mb-1">{d.text}</div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${d.impact === "positive" ? "bg-[rgba(34,197,94,0.1)] text-[var(--green)]" : d.impact === "negative" ? "bg-[rgba(239,68,68,0.1)] text-[var(--red)]" : "bg-[rgba(245,158,11,0.1)] text-[var(--amber)]"}`}>
                      {d.impact === "positive" ? "+Confianza" : d.impact === "negative" ? "-Confianza" : "Neutral"}
                    </span>
                  </div>
                ))}
              </>
            )}

            {activeTab === "journal" && (
              <>
                <div className="text-[var(--text3)] text-[10px] tracking-widest uppercase mb-3">Tu historia</div>
                <div className="bg-[var(--bg3)] rounded-xl border border-[var(--border)] p-3 mb-3">
                  <div className="text-[10px] text-[var(--gold)] tracking-widest mb-1">CAPÍTULO 1</div>
                  <div className="text-xs font-medium mb-1">El primer encuentro</div>
                  <div className="text-[10px] text-[var(--text2)] leading-relaxed">
                    Tu historia con {character.name} acaba de comenzar. Cada respuesta definirá si mereces confiar en este universo.
                  </div>
                </div>
                {playerChar && (
                  <div className="bg-[var(--bg3)] rounded-xl border border-[var(--border)] p-3">
                    <div className="text-[10px] text-[var(--gold)] tracking-widest mb-2">TU PERSONAJE</div>
                    <div className="text-xs font-medium">{playerChar.name}{playerChar.alias ? ` "${playerChar.alias}"` : ""}</div>
                    <div className="text-[10px] text-[var(--text2)] mt-1">{playerChar.characterClass}</div>
                    {playerChar.stats && (
                      <div className="mt-2 flex flex-col gap-1">
                        {Object.entries(playerChar.stats).map(([stat, val]) => (
                          <div key={stat} className="flex items-center gap-1.5">
                            <div className="text-[10px] text-[var(--text3)] w-20 capitalize">{stat}</div>
                            <div className="flex-1 h-1 bg-[var(--border)] rounded-full overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${(val as number) * 10}%`, background: STAT_COLORS[stat] }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
}
