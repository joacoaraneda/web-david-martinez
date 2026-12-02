"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { WhatsApp } from "./icons";
import { NAV } from "@/lib/nav";


export default function Header({
  nombre,
  especialidad,
  whatsapp,
}: {
  nombre: string;
  especialidad: string;
  whatsapp: string;
}) {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  const activo = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${nombre}, inicio`}>
          <span className="grid size-11 place-items-center rounded-full bg-azul text-lg font-semibold text-white">
            {iniciales(nombre)}
          </span>
          <span className="leading-tight">
            <span className="block text-[17px] font-semibold text-tinta">{nombre}</span>
            <span className="block text-xs uppercase tracking-[0.18em] text-azul">{especialidad}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[13px] uppercase tracking-wide transition-colors hover:text-azul ${
                activo(item.href) ? "font-semibold text-azul" : "text-texto"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-azul px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-white transition-colors hover:bg-azul-oscuro"
          >
            <WhatsApp className="size-4" />
            Pedir turno
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          className="grid size-11 place-items-center rounded-full text-azul hover:bg-celeste-claro xl:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
            {abierto ? (
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <div className="barra-degrade h-2.5" aria-hidden />

      {abierto && (
        <div id="menu-movil" className="absolute inset-x-0 top-full border-b border-linea bg-white shadow-lg xl:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6" aria-label="Principal móvil">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setAbierto(false)}
                className={`flex items-center justify-between border-b border-linea py-4 text-base uppercase tracking-wide ${
                  activo(item.href) ? "font-semibold text-azul" : "text-tinta"
                }`}
              >
                {item.label}
                <span aria-hidden className="text-azul">→</span>
              </Link>
            ))}
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-azul px-5 py-3.5 font-semibold uppercase tracking-wide text-white"
            >
              <WhatsApp className="size-5" />
              Pedir turno por WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function iniciales(nombre: string) {
  const partes = nombre.replace(/^(dr|dra)\.?\s+/i, "").split(/\s+/);
  return (partes[0]?.[0] ?? "") + (partes[partes.length - 1]?.[0] ?? "");
}
