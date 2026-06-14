"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { UNIVERSES } from "@/lib/universes";
import { PlayerCharacter } from "@/types";
import Button from "@/components/ui/Button";

const CLASSES = [
  { id: "estratega", icon: "🧠", name: "Estratega", desc: "Planificas cada movimiento. Los líderes confían en ti." },
  { id: "combatiente", icon: "⚔️", name: "Combatiente", desc: "Tu fuerza habla más que las palabras. Primera línea." },
  { id: "infiltrado", icon: "🎭", name: "Infiltrado", desc: "Maestro del engaño. Nadie sabe quién eres realmente." },
  { id: "medico", icon: "💊", name: "Médico", desc: "Tu valor es incuestionable. Todos te necesitan." },
  { id: "hacker", icon: "💻", name: "Hacker", desc: "Los sistemas no tienen secretos para ti." },
  { id: "negociador", icon: "🗣️", name: "Negociador", desc: "Conviertes enemigos en aliados con palabras." },
  { id: "explorador", icon: "🗺️", name: "Explorador", desc: "Conoces cada rincón. La información salva vidas." },
  { id: "comodin", icon: "🃏", name: "Comodín", desc: "Impredecible. Nadie sabe de qué eres capaz." },
];

const GOALS = [
  { id: "poder", icon: "👑", title: "Poder e influencia", desc: "Quieres escalar en la jerarquía y ser respetado." },
  { id: "alianzas", icon: "🤝", title: "Alianzas y relaciones", desc: "Las conexiones humanas son tu prioridad." },
  { id: "supervivencia", icon: "🛡️", title: "Supervivencia y protección", desc: "Mantenerte vivo y salvar a los demás." },
  { id: "secretos", icon: "🔍", title: "Verdades ocultas", desc: "Hay algo que nadie sabe. Tú lo encontrarás." },
  { id: "destino", icon: "🔀", title: "Reescribir el destino", desc: "El canon fue un error. Quieres cambiarlo." },
  { id: "redencion", icon: "🌅", title: "Redención", desc: "Cometiste errores. Estás aquí para compensarlos." },
];

const SKILL_SKILLS: Record<string, string[]> = {
  naruto: ["Ninjutsu básico", "Control de chakra", "Taijutsu", "Sello de manos", "Ilusión genjutsu", "★ Habilidad única"],
  "harry-potter": ["Hechizos de ataque", "Encantamientos", "Pociones", "Transformaciones", "Magia oscura", "★ Habilidad única"],
  "la-casa-de-papel": ["Hackeo avanzado", "Explosivos", "Negociación bajo presión", "Disfraz e identidad", "Conducción extrema", "★ Habilidad única"],
  "attack-on-titan": ["Manejo de ODM", "Combate anti-titán", "Reconocimiento", "Liderazgo", "Resistencia física", "★ Habilidad única"],
  "the-walking-dead": ["Sigilo urbano", "Supervivencia", "Combate cuerpo a cuerpo", "Medicina de campo", "Redes de aliados", "★ Habilidad única"],
  "peaky-blinders": ["Negociación política", "Combate callejero", "Intimidación", "Redes criminales", "Lectura de personas", "★ Habilidad única"],
};

const STAT_COLORS: Record<string, string> = {
  fuerza: "#EF4444", inteligencia: "#3B82F6", carisma: "#C9A84C", sigilo: "#7C3AED", resistencia: "#22C55E",
};

function WizardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedUniverse = searchParams.get("universe") || "";

  const [step, setStep] = useState(preselectedUniverse ? 1 : 0);
  const [universeId, setUniverseId] = useState(preselectedUniverse);
  const [form, setForm] = useState({ name: "", alias: "", age: "", origin: "", backstory: "", traits: "" });
  const [charClass, setCharClass] = useState("");
  const [stats, setStats] = useState({ fuerza: 1, inteligencia: 1, carisma: 1, sigilo: 1, resistencia: 1 });
  const [pointsLeft, setPointsLeft] = useState(10);
  const [skills, setSkills] = useState<string[]>([]);
  const [goal, setGoal] = useState("");

  const totalSteps = 5;
  const stepLabels = ["Universo", "Identidad", "Clase", "Habilidades", "Objetivo"];

  const universe = UNIVERSES.find((u) => u.id === universeId);
  const availableSkills = SKILL_SKILLS[universeId] || SKILL_SKILLS["la-casa-de-papel"];

  const changeStat = (stat: keyof typeof stats, delta: number) => {
    const newVal = stats[stat] + delta;
    const newPts = pointsLeft - delta;
    if (newVal < 1 || newVal > 10 || newPts < 0 || newPts > 10) return;
    setStats((s) => ({ ...s, [stat]: newVal }));
    setPointsLeft(newPts);
  };

  const toggleSkill = (skill: string) => {
    if (skills.includes(skill)) setSkills((s) => s.filter((x) => x !== skill));
    else if (skills.length < 3) setSkills((s) => [...s, skill]);
  };

  const goNext = () => {
    if (step === 0 && !universeId) return alert("Selecciona un universo");
    if (step === 2 && !charClass) return alert("Elige una clase");
    if (step === 4 && !goal) return alert("Elige un objetivo");
    if (step < totalSteps - 1) { setStep((s) => s + 1); return; }

    const character: PlayerCharacter = {
      name: form.name || "Aventurero",
      alias: form.alias,
      age: parseInt(form.age) || 25,
      origin: form.origin,
      backstory: form.backstory,
      traits: form.traits,
      characterClass: charClass,
      stats,
      skills,
      goal,
      universeId,
    };
    localStorage.setItem("playerCharacter", JSON.stringify(character));
    const firstChar = universe?.characters[0]?.id || "profesor";
    router.push(`/aventura/${universeId}-${firstChar}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-4 border-b border-[var(--border)] bg-[var(--bg2)] sticky top-0 z-50">
        <div className="font-['Cinzel',serif] font-bold text-[var(--gold)]">
          Universe<span className="text-[var(--blue2)]">AI</span>
        </div>

        {/* Step indicators */}
        <div className="hidden md:flex items-center gap-1">
          {stepLabels.map((label, i) => (
            <div key={label} className="flex items-center gap-1">
              <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-medium border transition-all ${
                i < step ? "bg-[var(--green)] border-[var(--green)] text-white" :
                i === step ? "bg-[var(--blue)] border-[var(--blue)] text-white shadow-[0_0_14px_rgba(37,99,235,0.4)]" :
                "bg-[var(--bg2)] border-[var(--border)] text-[var(--text3)]"
              }`}>
                {i < step ? "✓" : i + 1}
              </div>
              <span className={`text-xs ${i === step ? "text-[var(--text)]" : "text-[var(--text3)]"}`}>{label}</span>
              {i < stepLabels.length - 1 && <div className={`w-6 h-px mx-1 ${i < step ? "bg-[var(--green)]" : "bg-[var(--border)]"}`} />}
            </div>
          ))}
        </div>

        <button onClick={() => router.back()} className="text-[var(--text2)] text-sm hover:text-[var(--text)] transition-colors">← Salir</button>
      </div>

      {/* Screen */}
      <div className="flex-1 flex items-start justify-center px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-3xl">

          {/* STEP 0: Universe */}
          {step === 0 && (
            <div>
              <div className="inline-block px-3 py-1 rounded text-xs tracking-widest text-[var(--blue2)] bg-[var(--blue3)] border border-[rgba(37,99,235,0.3)] mb-4">Paso 1 de 5</div>
              <h2 className="font-['Cinzel',serif] font-bold text-4xl mb-2">¿En qué mundo quieres vivir?</h2>
              <p className="text-[var(--text2)] mb-8">Cada universo tiene sus propias reglas, personajes y posibilidades.</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {UNIVERSES.map((u) => (
                  <div key={u.id} onClick={() => setUniverseId(u.id)}
                    className={`relative rounded-xl overflow-hidden border cursor-pointer transition-all hover:-translate-y-1 ${universeId === u.id ? "border-[var(--blue2)] shadow-[0_0_24px_rgba(37,99,235,0.25)]" : "border-[var(--border)] hover:border-[rgba(37,99,235,0.3)]"}`}>
                    <div className={`h-24 flex items-center justify-center text-4xl bg-gradient-to-br ${u.bgClass} relative`}>
                      <span className="relative z-10">{u.emoji}</span>
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg2)] to-transparent" />
                      {universeId === u.id && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--blue)] flex items-center justify-center text-white text-xs z-10">✓</div>
                      )}
                    </div>
                    <div className="p-3 bg-[var(--bg2)]">
                      <div className="font-['Cinzel',serif] text-sm font-semibold">{u.name}</div>
                      <div className="text-[var(--text3)] text-xs">{u.genre[0]}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 1: Identity */}
          {step === 1 && (
            <div>
              <div className="inline-block px-3 py-1 rounded text-xs tracking-widest text-[var(--blue2)] bg-[var(--blue3)] border border-[rgba(37,99,235,0.3)] mb-4">Paso 2 de 5</div>
              <h2 className="font-['Cinzel',serif] font-bold text-4xl mb-2">Define tu identidad</h2>
              <p className="text-[var(--text2)] mb-8">Tu trasfondo moldea cómo los personajes originales te perciben desde el primer momento.</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                {[
                  { key: "name", label: "Nombre del personaje", placeholder: "Ej: Kai, Valentina..." },
                  { key: "alias", label: "Nombre en clave (opcional)", placeholder: "Ej: Atenas, Sombra..." },
                  { key: "age", label: "Edad", placeholder: "18-40", type: "number" },
                  { key: "origin", label: "Origen", placeholder: "Ciudad, región..." },
                ].map(({ key, label, placeholder, type }) => (
                  <div key={key}>
                    <label className="block text-xs uppercase tracking-widest text-[var(--text2)] mb-2">{label}</label>
                    <input type={type || "text"} placeholder={placeholder}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg bg-[var(--bg2)] border border-[var(--border)] text-[var(--text)] text-sm outline-none focus:border-[rgba(37,99,235,0.5)] transition-colors placeholder:text-[var(--text3)]"
                    />
                  </div>
                ))}
              </div>
              {[
                { key: "backstory", label: "Trasfondo", placeholder: "¿Quién eras antes? ¿Qué te trajo hasta aquí?", rows: 3 },
                { key: "traits", label: "Rasgos de personalidad", placeholder: "Calculador, leal, impulsivo...", rows: 2 },
              ].map(({ key, label, placeholder, rows }) => (
                <div key={key} className="mb-4">
                  <label className="block text-xs uppercase tracking-widest text-[var(--text2)] mb-2">{label}</label>
                  <textarea rows={rows} placeholder={placeholder}
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg bg-[var(--bg2)] border border-[var(--border)] text-[var(--text)] text-sm outline-none focus:border-[rgba(37,99,235,0.5)] transition-colors resize-none placeholder:text-[var(--text3)]"
                  />
                </div>
              ))}
              <div className="p-3 rounded-lg bg-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.15)] text-[var(--gold)] text-xs">
                ✦ El trasfondo afecta cómo los personajes reaccionan a ti en los primeros encuentros.
              </div>
            </div>
          )}

          {/* STEP 2: Class */}
          {step === 2 && (
            <div>
              <div className="inline-block px-3 py-1 rounded text-xs tracking-widest text-[var(--blue2)] bg-[var(--blue3)] border border-[rgba(37,99,235,0.3)] mb-4">Paso 3 de 5</div>
              <h2 className="font-['Cinzel',serif] font-bold text-4xl mb-2">Elige tu clase</h2>
              <p className="text-[var(--text2)] mb-8">Tu clase define tu rol y las situaciones en las que brillarás naturalmente.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {CLASSES.map((c) => (
                  <div key={c.id} onClick={() => setCharClass(c.id)}
                    className={`p-4 rounded-xl border cursor-pointer text-center transition-all hover:-translate-y-1 ${charClass === c.id ? "border-[var(--blue2)] bg-[rgba(37,99,235,0.08)]" : "border-[var(--border)] bg-[var(--bg2)] hover:border-[rgba(37,99,235,0.3)]"}`}>
                    <div className="text-3xl mb-2">{c.icon}</div>
                    <div className="text-sm font-medium mb-1">{c.name}</div>
                    <div className="text-[var(--text3)] text-xs leading-relaxed">{c.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Skills & Stats */}
          {step === 3 && (
            <div>
              <div className="inline-block px-3 py-1 rounded text-xs tracking-widest text-[var(--blue2)] bg-[var(--blue3)] border border-[rgba(37,99,235,0.3)] mb-4">Paso 4 de 5</div>
              <h2 className="font-['Cinzel',serif] font-bold text-4xl mb-2">Distribuye tus atributos</h2>
              <p className="text-[var(--text2)] mb-6">10 puntos para distribuir entre 5 atributos. Tus elecciones crean un personaje con fortalezas y debilidades reales.</p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.2)] text-[var(--gold)] text-xs mb-5">
                ⬡ {pointsLeft} punto{pointsLeft !== 1 ? "s" : ""} disponible{pointsLeft !== 1 ? "s" : ""}
              </div>

              <div className="flex flex-col gap-3 mb-8">
                {(Object.keys(stats) as Array<keyof typeof stats>).map((stat) => (
                  <div key={stat} className="flex items-center gap-3">
                    <div className="text-[var(--text2)] text-sm w-24 capitalize">{stat}</div>
                    <div className="flex-1 h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${stats[stat] * 10}%`, background: STAT_COLORS[stat] }} />
                    </div>
                    <div className="text-sm font-medium w-5 text-right">{stats[stat]}</div>
                    <div className="flex gap-1">
                      <button onClick={() => changeStat(stat, -1)} className="w-6 h-6 rounded-md bg-[var(--bg3)] border border-[var(--border)] text-[var(--text2)] hover:bg-[var(--bg4)] transition-colors flex items-center justify-center text-xs">−</button>
                      <button onClick={() => changeStat(stat, 1)} className="w-6 h-6 rounded-md bg-[var(--bg3)] border border-[var(--border)] text-[var(--text2)] hover:bg-[var(--bg4)] transition-colors flex items-center justify-center text-xs">+</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-xs uppercase tracking-widest text-[var(--text2)] mb-2">
                Habilidades especiales <span className="text-[var(--text3)] normal-case tracking-normal">(elige hasta 3)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {availableSkills.map((skill) => (
                  <button key={skill} onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                      skills.includes(skill)
                        ? skill.startsWith("★")
                          ? "border-[var(--gold)] bg-[rgba(201,168,76,0.1)] text-[var(--gold)]"
                          : "border-[var(--blue2)] bg-[rgba(37,99,235,0.1)] text-[var(--blue2)]"
                        : "border-[var(--border)] bg-[var(--bg2)] text-[var(--text2)] hover:border-[rgba(37,99,235,0.3)]"
                    }`}>
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Goal */}
          {step === 4 && (
            <div>
              <div className="inline-block px-3 py-1 rounded text-xs tracking-widest text-[var(--blue2)] bg-[var(--blue3)] border border-[rgba(37,99,235,0.3)] mb-4">Paso 5 de 5</div>
              <h2 className="font-['Cinzel',serif] font-bold text-4xl mb-2">¿Cuál es tu objetivo?</h2>
              <p className="text-[var(--text2)] mb-8">Tu objetivo moldea las decisiones de la IA contigo. Puedes cambiarlo durante la historia.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GOALS.map((g) => (
                  <div key={g.id} onClick={() => setGoal(g.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all hover:-translate-y-1 ${goal === g.id ? "border-[var(--blue2)] bg-[rgba(37,99,235,0.07)]" : "border-[var(--border)] bg-[var(--bg2)] hover:border-[rgba(37,99,235,0.3)]"}`}>
                    <div className="text-2xl mb-2">{g.icon}</div>
                    <div className="font-medium text-sm mb-1">{g.title}</div>
                    <div className="text-[var(--text2)] text-xs leading-relaxed">{g.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom nav */}
      <div className="sticky bottom-0 flex items-center justify-between px-8 py-4 border-t border-[var(--border)] bg-[rgba(7,7,15,0.92)] backdrop-blur-xl">
        <button onClick={() => step > 0 && setStep((s) => s - 1)}
          className={`px-5 py-2.5 rounded-lg border border-[var(--border)] text-[var(--text2)] text-sm hover:text-[var(--text)] hover:border-[var(--text2)] transition-all ${step === 0 ? "invisible" : ""}`}>
          ← Atrás
        </button>
        <div className="text-xs text-[var(--text3)]">Paso {step + 1} de {totalSteps}</div>
        <Button variant={step === totalSteps - 1 ? "gold" : "primary"} onClick={goNext}>
          {step === totalSteps - 1 ? "✦ Comenzar aventura" : "Continuar →"}
        </Button>
      </div>
    </div>
  );
}

export default function CrearPersonajePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg)] flex items-center justify-center text-[var(--text2)]">Cargando...</div>}>
      <WizardInner />
    </Suspense>
  );
}
