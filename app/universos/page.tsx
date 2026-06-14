import Link from "next/link";
import Navbar from "@/components/ui/Navbar";
import { UNIVERSES } from "@/lib/universes";

export default function UniversosPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-28 px-10 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="inline-block px-3 py-1 rounded text-xs tracking-widest text-[var(--blue2)] bg-[var(--blue3)] border border-[rgba(37,99,235,0.3)] mb-4">
              ✦ TODOS LOS UNIVERSOS
            </div>
            <h1 className="font-['Cinzel',serif] font-bold text-5xl mb-4">Escoge tu mundo</h1>
            <p className="text-[var(--text2)] max-w-lg">
              {UNIVERSES.length} universos disponibles. Cada uno con personajes únicos, líneas narrativas y posibilidades ilimitadas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {UNIVERSES.map((u) => (
              <Link key={u.id} href={`/universos/${u.slug}`}>
                <div className="group rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg2)] hover:-translate-y-1.5 hover:border-[rgba(37,99,235,0.4)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 cursor-pointer">
                  <div className={`h-40 flex items-center justify-center text-6xl bg-gradient-to-br ${u.bgClass} relative`}>
                    <span className="relative z-10">{u.emoji}</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg2)] to-transparent" />
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-0.5 rounded bg-[rgba(34,197,94,0.15)] border border-[rgba(34,197,94,0.25)] text-[var(--green)] text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                      {u.activeUsers.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex gap-1 flex-wrap mb-2">
                      {u.genre.map((g) => (
                        <span key={g} className="text-[10px] px-2 py-0.5 rounded bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.2)] text-[var(--gold)]">{g}</span>
                      ))}
                    </div>
                    <h3 className="font-['Cinzel',serif] font-semibold text-base mb-1">{u.name}</h3>
                    <p className="text-[var(--text2)] text-sm line-clamp-2 mb-3">{u.tagline}</p>
                    <div className="flex items-center justify-between text-xs text-[var(--text3)]">
                      <span>⭐ {u.rating} · {u.chapters} caps</span>
                      <span>{(u.totalAdventures / 1000).toFixed(0)}K aventuras</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
