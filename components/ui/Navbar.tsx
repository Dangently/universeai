"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Button from "./Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-4 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(7,7,15,0.92)] backdrop-blur-xl border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <Link href="/" className="font-['Cinzel',serif] text-lg font-bold">
        <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold2)] bg-clip-text text-transparent">
          Universe
        </span>
        <span className="text-[var(--blue2)]">AI</span>
      </Link>

      <ul className="hidden md:flex items-center gap-8 list-none">
        {[
          { href: "/#universos", label: "Universos" },
          { href: "/universos", label: "Explorar" },
          { href: "/#personajes", label: "Personajes" },
          { href: "/#comunidad", label: "Comunidad" },
        ].map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-[var(--text2)] hover:text-[var(--text)] text-sm tracking-wide transition-colors duration-200"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm">Iniciar sesión</Button>
        <Button variant="primary" size="sm">Registrarse</Button>
      </div>
    </nav>
  );
}
