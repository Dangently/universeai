import Link from "next/link";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section id="comunidad" className="relative z-10 text-center px-10 py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[radial-gradient(ellipse,rgba(37,99,235,0.1)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.08)] text-[var(--gold)] text-xs tracking-widest mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] animate-pulse" />
          Más de 890,000 aventuras iniciadas
        </div>

        <h2 className="font-['Cinzel',serif] font-bold text-[clamp(2rem,5vw,3.5rem)] mb-6 leading-tight">
          Tu próxima aventura<br />
          <span className="bg-gradient-to-r from-[var(--blue2)] to-[var(--gold)] bg-clip-text text-transparent">
            te está esperando
          </span>
        </h2>

        <p className="text-[var(--text2)] mb-10 max-w-md mx-auto leading-relaxed">
          Únete a miles de aventureros que ya viven dentro de sus universos favoritos. Sin límites. Sin guión. Solo tu historia.
        </p>

        <Link href="/crear-personaje">
          <Button variant="primary" size="lg">✦ Crear mi personaje</Button>
        </Link>
      </div>
    </section>
  );
}
