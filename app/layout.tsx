import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UniverseAI — Vive dentro de tus universos favoritos",
  description:
    "Crea tu personaje, toma decisiones y cambia la historia. Aventuras narrativas impulsadas por inteligencia artificial.",
  keywords: ["naruto", "harry potter", "roleplay", "IA", "aventura", "personajes"],
  openGraph: {
    title: "UniverseAI",
    description: "Vive dentro de tus universos favoritos con inteligencia artificial.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
