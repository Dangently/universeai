import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border)]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 px-10 py-12">
        <div>
          <div className="font-['Cinzel',serif] text-lg font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--gold2)] bg-clip-text text-transparent mb-3">
            UniverseAI
          </div>
          <p className="text-[var(--text3)] text-sm leading-relaxed max-w-56">
            La plataforma de narrativa interactiva con IA más avanzada del mundo.
          </p>
        </div>
        {[
          { title: "Plataforma", links: ["Universos", "Personajes", "Mis Aventuras", "Novedades"] },
          { title: "Empresa", links: ["Acerca de", "Blog", "Carreras", "Contacto"] },
          { title: "Legal", links: ["Términos", "Privacidad", "Cookies"] },
        ].map(({ title, links }) => (
          <div key={title}>
            <h4 className="text-[var(--text2)] text-xs tracking-widest uppercase mb-4">{title}</h4>
            {links.map((l) => (
              <Link key={l} href="#" className="block text-[var(--text3)] text-sm hover:text-[var(--text)] transition-colors mb-2">
                {l}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--border)] px-10 py-4 flex items-center justify-between">
        <span className="text-[var(--text3)] text-xs">© 2026 UniverseAI. Todos los derechos reservados.</span>
        <div className="flex gap-2">
          {["𝕏", "in", "▶", "📸"].map((s) => (
            <a key={s} href="#" className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--text3)] hover:text-[var(--text)] hover:border-[var(--text3)] transition-all text-sm">
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
