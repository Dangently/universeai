import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/ui/Navbar";
import Button from "@/components/ui/Button";
import { getUniverse, UNIVERSES } from "@/lib/universes";

export async function generateStaticParams() {
  return UNIVERSES.map((u) => ({ slug: u.slug }));
}

export default async function UniversePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const universe = getUniverse(slug);
  if (!universe) notFound();

  const diffColors = {
    easy: "text-[var(--green)] bg-[rgba(34,197,94,0.1)] border-[rgba(34,197,94,0.2)]",
    medium: "text-[var(--amber)] bg-[rgba(245,158,11,0.1)] border-[rgba(245,158,11,0.2)]",
    hard: "text-[var(--red)] bg-[rgba(239,68,68,0.1)] border-[rgba(239,68,68,0.2)]",
  };
  const diffLabel = { easy: "Fácil", medium: "Medio", hard: "Difícil" };

  const moodColors = {
    friendly: "text-[var(--green)] bg-[rgba(34,197,94,0.1)] border-[rgba(34,197,94,0.2)]",
    neutral: "text-[var(--amber)] bg-[rgba(245,158,11,0.1)] border-[rgba(245,158,11,0.2)]",
    hostile: "text-[var(--red)] bg-[rgba(239,68,68,0.1)] border-[rgba(239,68,68,0.2)]",
    analytical: "text-[var(--blue2)] bg-[var(--blue3)] border-[rgba(37,99,235,0.25)]",
  };
  const moodLabel = { friendly: "💚 Amistoso", neutral: "😐 Neutral", hostile: "🔴 Hostil", analytical: "🧠 Analítico" };

  return (
    <main>
      <Navbar />

      {/* HERO */}
      <div className={`relative h-[88vh] min-h-[520px] flex items-end overflow-hidden bg-gradient-to-br ${universe.bgClass}`}>
        <div className="absolute inset-0 flex items-center justify-center text-[20rem] opacity-[0.06] select-none pointer-events-none">
          {universe.emoji}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[rgba(7,7,15,0.5)] to-[rgba(7,7,15,0.15)]" />

        <div className="relative z-10 px-10 pb-16 w-full max-w-4xl">
          <div className="flex items-center gap-2 mb-5 flex-wrap">
            {universe.genre.map((g) => (
              <span key={g} className="px-2.5 py-1 rounded text-xs border border-[rgba(239,68,68,0.25)] bg-[rgba(239,68,68,0.1)] text-red-400">
                {g}
              </span>
            ))}
            <span className="px-2.5 py-1 rounded text-xs border border-[rgba(201,168,76,0.25)] bg-[rgba(201,168,76,0.1)] text-[var(--gold)]">
              ⭐ {universe.rating}
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded text-xs border border-[rgba(34,197,94,0.25)] bg-[rgba(34,197,94,0.1)] text-[var(--green)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-pulse" />
              {universe.activeUsers.toLocaleString()} aventureros activos
            </span>
          </div>

          <h1 className="font-['Cinzel',serif] font-bold leading-[0.95] mb-4" style={{ fontSize: "clamp(3rem,7vw,5.5rem)" }}>
            {universe.name}
          </h1>
          <p className="text-[var(--text2)] max-w-lg mb-8 leading-relaxed" style={{ fontSize: "clamp(0.9rem,1.5vw,1.1rem)" }}>
            {universe.tagline}
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link href={`/crear-personaje?universe=${universe.id}`}>
              <Button variant="primary" size="lg">✦ Entrar al universo</Button>
            </Link>
            <Button variant="secondary" size="lg">▶ Ver tráiler</Button>
          </div>
        </div>

        <div className="absolute right-10 bottom-16 flex flex-col gap-4 text-right z-10">
          {[
            { num: universe.chapters, label: "CAPÍTULOS" },
            { num: (universe.totalAdventures / 1000).toFixed(0) + "K", label: "AVENTURAS" },
            { num: universe.characters.length + "+", label: "PERSONAJES IA" },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="font-['Cinzel',serif] text-2xl font-bold text-[var(--gold)]">{num}</div>
              <div className="text-[var(--text3)] text-xs tracking-widest">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-10 py-16 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12">

        {/* LEFT */}
        <div>
          {/* Synopsis */}
          <div className="mb-12">
            <div className="text-[var(--text3)] text-xs tracking-widest uppercase mb-4">El mundo</div>
            <p className="text-[var(--text2)] leading-[1.9] border-l-2 pl-5" style={{ borderColor: universe.accentColor + "66" }}>
              {universe.description}
            </p>
          </div>

          {/* Storylines */}
          <div className="mb-12">
            <div className="text-[var(--text3)] text-xs tracking-widest uppercase mb-5">Líneas de historia</div>
            <div className="flex flex-col gap-3">
              {universe.storylines.map((sl) => (
                <Link key={sl.id} href={`/crear-personaje?universe=${universe.id}&storyline=${sl.id}`}>
                  <div className={`flex items-center gap-4 p-4 rounded-xl border bg-[var(--bg2)] hover:border-[rgba(37,99,235,0.35)] hover:translate-x-1 transition-all duration-200 cursor-pointer ${sl.featured ? "border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.03)]" : "border-[var(--border)]"}`}>
                    <div className="w-11 h-11 rounded-xl bg-[var(--bg3)] border border-[var(--border)] flex items-center justify-center text-xl flex-shrink-0">
                      {sl.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">{sl.title}</span>
                        {sl.featured && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded border border-[rgba(201,168,76,0.25)] bg-[rgba(201,168,76,0.1)] text-[var(--gold)]">
                            ✦ Recomendado
                          </span>
                        )}
                      </div>
                      <p className="text-[var(--text2)] text-xs mb-2">{sl.description}</p>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border ${diffColors[sl.difficulty]}`}>
                          {diffLabel[sl.difficulty]}
                        </span>
                        <span className="text-[10px] text-[var(--text3)]">{sl.players.toLocaleString()} aventureros</span>
                      </div>
                    </div>
                    <span className="text-[var(--text3)]">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Characters */}
          <div className="mb-12">
            <div className="text-[var(--text3)] text-xs tracking-widest uppercase mb-5">Personajes disponibles</div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {universe.characters.map((char) => (
                <div key={char.id} className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg2)] hover:-translate-y-1 hover:border-[rgba(201,168,76,0.3)] transition-all duration-300 cursor-pointer">
                  <div className={`h-36 flex items-center justify-center text-5xl bg-gradient-to-br ${universe.bgClass} relative`}>
                    <span className="relative z-10">{char.emoji}</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg2)] to-transparent" />
                  </div>
                  <div className="p-4">
                    <div className="font-['Cinzel',serif] text-sm font-semibold mb-1">{char.name}</div>
                    <div className="text-[var(--text2)] text-xs mb-2">{char.role}</div>
                    <div className="text-xs text-[var(--text3)] mb-1">Confianza inicial</div>
                    <div className="h-1 bg-[var(--border)] rounded-full overflow-hidden mb-2">
                      <div className="h-full rounded-full bg-[var(--blue2)]" style={{ width: `${char.initialTrust}%` }} />
                    </div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${moodColors[char.mood]}`}>
                      {moodLabel[char.mood]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center justify-between gap-6 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg2)] flex-wrap">
            <div>
              <div className="font-['Cinzel',serif] text-lg font-semibold mb-1">¿Listo para entrar?</div>
              <div className="text-[var(--text2)] text-sm">Crea tu personaje en menos de 3 minutos.</div>
            </div>
            <Link href={`/crear-personaje?universe=${universe.id}`}>
              <Button variant="primary">✦ Crear mi personaje →</Button>
            </Link>
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="flex flex-col gap-4">
          {/* Active players */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium">Aventureros activos</span>
              <span className="flex items-center gap-1 text-xs text-[var(--green)] px-2 py-0.5 rounded bg-[rgba(34,197,94,0.1)] border border-[rgba(34,197,94,0.2)]">
                ● {universe.activeUsers.toLocaleString()}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { initials: "KM", color: "var(--blue2)", bg: "rgba(37,99,235,0.12)", chapter: "Cap. 7 · Doble agente" },
                { initials: "SR", color: "#A78BFA", bg: "rgba(124,58,237,0.12)", chapter: "Cap. 3 · Recluta" },
                { initials: "JL", color: "var(--gold)", bg: "rgba(201,168,76,0.12)", chapter: "Cap. 5 · Historia" },
              ].map((p) => (
                <div key={p.initials} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0" style={{ background: p.bg, color: p.color }}>
                    {p.initials}
                  </div>
                  <div className="flex-1 text-xs text-[var(--text2)]">{p.chapter}</div>
                </div>
              ))}
            </div>
          </div>

          {/* World events */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4">
            <div className="text-xs tracking-widest text-[var(--text3)] uppercase mb-3">Eventos del mundo</div>
            {[
              { dot: "var(--red)", text: "Tensión alta en el grupo principal", time: "Hace 4 min" },
              { dot: "var(--amber)", text: "Un personaje clave toma una decisión inesperada", time: "Hace 9 min" },
              { dot: "var(--green)", text: "Nuevo punto de historia desbloqueado", time: "Hace 18 min" },
            ].map((ev, i) => (
              <div key={i} className="flex gap-2 py-2.5 border-b border-[var(--border2)] last:border-b-0">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: ev.dot }} />
                <div>
                  <div className="text-xs text-[var(--text2)] leading-relaxed">{ev.text}</div>
                  <div className="text-[10px] text-[var(--text3)] mt-0.5">{ev.time}</div>
                </div>
              </div>
            ))}
          </div>

          {/* My chars */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4 text-center">
            <div className="text-3xl mb-2">🎭</div>
            <div className="text-sm text-[var(--text3)] mb-4 leading-relaxed">
              No tienes personajes en este universo todavía.
            </div>
            <Link href={`/crear-personaje?universe=${universe.id}`}>
              <Button variant="primary" size="sm" className="w-full">Crear personaje</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Universe Strip */}
      <div className="border-t border-[var(--border)] bg-[var(--bg2)] px-10 py-6">
        <div className="text-xs tracking-widest text-[var(--text3)] uppercase mb-4">Otros universos</div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {UNIVERSES.map((u) => (
            <Link key={u.id} href={`/universos/${u.slug}`}>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${u.slug === slug ? "border-red-500/40 bg-[rgba(239,68,68,0.06)] text-[var(--text)]" : "border-[var(--border)] bg-[var(--bg3)] text-[var(--text2)] hover:border-[rgba(37,99,235,0.35)]"}`}>
                <span>{u.emoji}</span>
                <span className="text-sm">{u.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
