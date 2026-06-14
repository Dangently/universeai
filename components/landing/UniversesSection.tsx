"use client";
import Link from "next/link";
import { UNIVERSES } from "@/lib/universes";

export default function UniversesSection() {
  return (
    <section id="universos" className="relative z-10 px-10 py-24">
      <div className="text-center mb-14">
        <div className="inline-block px-3 py-1 rounded text-xs tracking-widest text-[var(--blue2)] bg-[var(--blue3)] border border-[rgba(37,99,235,0.3)] mb-4">
          ✦ UNIVERSOS
        </div>
        <h2 className="font-['Cinzel',serif] font-semibold text-[clamp(1.8rem,4vw,3rem)] mb-4">
          Escoge tu mundo
        </h2>
        <p className="text-[var(--text2)] max-w-md mx-auto leading-relaxed">
          Cada universo con sus reglas, personajes y destino. Elige con cuidado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
        {UNIVERSES.map((u) => (
          <Link key={u.id} href={`/universos/${u.slug}`}>
            <div className="group relative rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg2)] cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgba(37,99,235,0.4)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_25px_rgba(37,99,235,0.1)]">
              {/* Banner */}
              <div className={`h-48 flex items-center justify-center text-7xl bg-gradient-to-br ${u.bgClass} relative`}>
                <span className="relative z-10">{u.emoji}</span>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg2)] to-transparent" />
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex gap-1 mb-2 flex-wrap">
                  {u.genre.slice(0, 2).map((g) => (
                    <span key={g} className="text-[10px] px-2 py-0.5 rounded bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.2)] text-[var(--gold)]">
                      {g}
                    </span>
                  ))}
                </div>
                <h3 className="font-['Cinzel',serif] font-semibold text-base mb-2">{u.name}</h3>
                <p className="text-[var(--text2)] text-sm leading-relaxed mb-4 line-clamp-2">{u.tagline}</p>

                <div className="flex items-center justify-between text-xs text-[var(--text3)]">
                  <span>⭐ {u.rating}</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] inline-block" />
                    {u.activeUsers.toLocaleString()} activos
                  </span>
                </div>

                <div className="mt-4 w-full py-2 rounded-lg border border-[rgba(37,99,235,0.25)] bg-[rgba(37,99,235,0.08)] text-[var(--blue2)] text-sm text-center transition-all group-hover:bg-[rgba(37,99,235,0.18)]">
                  Entrar al universo →
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
