export default function StepsSection() {
  const steps = [
    { num: "01", icon: "🌌", title: "Elige un universo", desc: "Navega entre decenas de mundos ficticios y selecciona aquel que siempre quisiste habitar." },
    { num: "02", icon: "🎭", title: "Diseña tu personaje", desc: "Define nombre, habilidades y trasfondo. La IA adaptará el mundo a tu identidad única." },
    { num: "03", icon: "🤝", title: "Conoce a los originales", desc: "Interactúa con Naruto, Hermione, El Profesor y cientos más. Cada uno te recuerda." },
    { num: "04", icon: "📖", title: "Vive tu historia", desc: "Cada decisión importa. Tu aventura es única, irrepetible y completamente tuya." },
  ];

  return (
    <section className="relative z-10 px-10 py-24 bg-[var(--bg2)]">
      <div className="text-center mb-14">
        <div className="inline-block px-3 py-1 rounded text-xs tracking-widest text-[var(--blue2)] bg-[var(--blue3)] border border-[rgba(37,99,235,0.3)] mb-4">
          ✦ CÓMO FUNCIONA
        </div>
        <h2 className="font-['Cinzel',serif] font-semibold text-[clamp(1.8rem,4vw,3rem)]">
          Tu historia en 4 pasos
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
        {steps.map((step, i) => (
          <div
            key={step.num}
            className="relative p-6 rounded-xl bg-[var(--bg3)] border border-[var(--border)] hover:border-[rgba(201,168,76,0.3)] hover:-translate-y-1 transition-all duration-300"
          >
            <div className="font-['Cinzel',serif] text-4xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--gold2)] bg-clip-text text-transparent mb-3 leading-none">
              {step.num}
            </div>
            <div className="text-3xl mb-3">{step.icon}</div>
            <h3 className="font-medium mb-2 text-sm">{step.title}</h3>
            <p className="text-[var(--text2)] text-xs leading-relaxed">{step.desc}</p>
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-[var(--text3)] z-10">→</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
