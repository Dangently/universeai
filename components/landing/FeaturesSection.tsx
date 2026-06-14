const features = [
  { icon: "🧠", title: "Memoria Permanente", desc: "Los personajes recuerdan cada conversación, decisión y secreto. Las relaciones evolucionan con el tiempo." },
  { icon: "⚡", title: "Decisiones Reales", desc: "Tus acciones tienen consecuencias permanentes que cambian el rumbo de la historia para siempre." },
  { icon: "❤️", title: "Relaciones Dinámicas", desc: "Amistad, rivalidad, romance o enemistad. Las relaciones cambian según tus palabras y acciones." },
  { icon: "🌍", title: "Eventos Autónomos", desc: "El mundo sigue vivo mientras estás desconectado. Los personajes toman decisiones propias." },
  { icon: "🔀", title: "Historias Alternativas", desc: "¿Y si Sasuke no se fue? Reescribe el destino de tus universos favoritos desde el principio." },
  { icon: "∞", title: "Aventuras Ilimitadas", desc: "Sin límite de historias ni personajes. Cada sesión genera experiencias únicas e irrepetibles." },
];

export default function FeaturesSection() {
  return (
    <section className="relative z-10 px-10 py-24">
      <div className="text-center mb-14">
        <div className="inline-block px-3 py-1 rounded text-xs tracking-widest text-[var(--blue2)] bg-[var(--blue3)] border border-[rgba(37,99,235,0.3)] mb-4">
          ✦ FUNCIONES
        </div>
        <h2 className="font-['Cinzel',serif] font-semibold text-[clamp(1.8rem,4vw,3rem)] mb-4">
          Tecnología que hace la magia real
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {features.map((f) => (
          <div
            key={f.title}
            className="p-6 rounded-xl bg-[var(--bg2)] border border-[var(--border)] hover:border-[rgba(37,99,235,0.3)] hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-xl bg-[var(--blue3)] border border-[rgba(37,99,235,0.2)] flex items-center justify-center text-xl mb-4">
              {f.icon}
            </div>
            <h3 className="font-medium mb-2">{f.title}</h3>
            <p className="text-[var(--text2)] text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
