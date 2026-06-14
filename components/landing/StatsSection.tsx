"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { target: 48, label: "UNIVERSOS", suffix: "" },
  { target: 2400, label: "PERSONAJES IA", suffix: "+" },
  { target: 890, label: "AVENTURAS (MIL)", suffix: "K" },
  { target: 14, label: "DECISIONES (M)", suffix: "M+" },
];

function useCounter(target: number, started: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const start = performance.now();
    const update = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * ease));
      if (p < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }, [target, started]);
  return value;
}

function StatItem({ target, label, suffix }: { target: number; label: string; suffix: string }) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const value = useCounter(target, started);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center py-8 px-4 border-r border-[var(--border)] last:border-r-0">
      <div className="font-['Cinzel',serif] text-4xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--gold2)] bg-clip-text text-transparent mb-1">
        {value}{suffix}
      </div>
      <div className="text-[var(--text3)] text-xs tracking-widest">{label}</div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 border-y border-[var(--border)] bg-[rgba(10,10,18,0.6)] backdrop-blur-xl">
      {stats.map((s) => <StatItem key={s.label} {...s} />)}
    </div>
  );
}
