"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 100 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.2 + 0.2,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      o: Math.random() * 0.35 + 0.08,
      color: Math.random() > 0.7 ? "201,168,76" : "37,99,235",
    }));

    let raf: number;
    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.o})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 py-32 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Glow orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[radial-gradient(ellipse,rgba(37,99,235,0.1)_0%,transparent_70%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[radial-gradient(ellipse,rgba(201,168,76,0.06)_0%,transparent_70%)]" />
      </div>

      {/* Portal rings */}
      <div className="absolute top-1/2 left-1/2 pointer-events-none z-0">
        {[500, 700, 900].map((size, i) => (
          <div
            key={size}
            className="absolute rounded-full border border-blue-600/10"
            style={{
              width: size, height: size,
              marginLeft: -size / 2, marginTop: -size / 2,
              animation: `spin ${[25, 35, 45][i]}s linear infinite`,
              animationDirection: i === 1 ? "reverse" : "normal",
              borderColor: i === 1 ? "rgba(201,168,76,0.06)" : undefined,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.08)] text-[var(--gold)] text-xs tracking-widest mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] animate-pulse" />
          IA Generativa de Nueva Generación
        </div>

        <h1 className="font-['Cinzel',serif] font-bold leading-[1.05] tracking-tight mb-6"
          style={{ fontSize: "clamp(3rem,7vw,6rem)" }}>
          <span className="block text-[var(--text)]">Entra en tus</span>
          <span className="block bg-gradient-to-r from-[var(--blue2)] via-[#60A5FA] to-[var(--gold)] bg-clip-text text-transparent">
            universos favoritos
          </span>
        </h1>

        <p className="text-[var(--text2)] max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ fontSize: "clamp(1rem,2vw,1.2rem)" }}>
          Crea tu personaje, toma decisiones y cambia la historia. Vive aventuras únicas impulsadas por inteligencia artificial.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/crear-personaje">
            <Button variant="primary" size="lg">✦ Comenzar aventura</Button>
          </Link>
          <Link href="/universos">
            <Button variant="secondary" size="lg">Explorar universos</Button>
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}
