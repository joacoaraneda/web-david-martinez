"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { imgUrl } from "@/lib/sanity";
import type { Certificado } from "@/lib/types";
import { Certificado as IconoCert, Flecha } from "./icons";

/** Carrusel de certificados: se desliza con el dedo en el celular y con flechas en la compu. */
export function CarruselCertificados({ certificados }: { certificados: Certificado[] }) {
  const pista = useRef<HTMLUListElement>(null);
  const [inicio, setInicio] = useState(true);
  const [fin, setFin] = useState(certificados.length <= 1);
  // Certificado abierto en grande (null = ninguno)
  const [abierto, setAbierto] = useState<number | null>(null);

  useEffect(() => {
    if (abierto === null) return;
    const conImagen = certificados.map((c, i) => (c.imagen?.url ? i : -1)).filter((i) => i >= 0);
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(null);
      const pos = conImagen.indexOf(abierto);
      if (e.key === "ArrowRight") setAbierto(conImagen[(pos + 1) % conImagen.length]);
      if (e.key === "ArrowLeft") setAbierto(conImagen[(pos - 1 + conImagen.length) % conImagen.length]);
    };
    document.addEventListener("keydown", tecla);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
    };
  }, [abierto, certificados]);

  function actualizar() {
    const el = pista.current;
    if (!el) return;
    setInicio(el.scrollLeft < 8);
    setFin(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }

  function mover(direccion: 1 | -1) {
    const el = pista.current;
    if (!el) return;
    const tarjeta = el.querySelector("li");
    const paso = tarjeta ? tarjeta.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: paso * direccion, behavior: "smooth" });
  }

  if (!certificados.length) return null;
  const grande = abierto !== null ? certificados[abierto] : null;

  return (
    <div>
      <ul
        ref={pista}
        onScroll={actualizar}
        className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
        aria-label="Certificados"
      >
        {certificados.map((c, i) => (
          <li
            key={c.titulo + i}
            className="w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl border border-linea bg-white sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            {c.imagen?.url ? (
              <button
                type="button"
                onClick={() => setAbierto(i)}
                aria-label={`Ver en grande: ${c.titulo}`}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in border-b border-linea bg-white"
              >
                <Image
                  src={imgUrl(c.imagen.url, 800)}
                  alt={c.imagen.alt || c.titulo}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            ) : (
              <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-celeste-claro to-white text-azul">
                <IconoCert className="size-14 stroke-1" />
              </div>
            )}
            <div className="p-6">
              {c.anio && <p className="text-sm font-semibold text-azul">{c.anio}</p>}
              <p className="mt-1 text-lg font-semibold leading-snug text-tinta">{c.titulo}</p>
              {c.entidad && <p className="mt-1 text-[15px]">{c.entidad}</p>}
            </div>
          </li>
        ))}
      </ul>

      {grande?.imagen?.url && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={grande.titulo}
          onClick={() => setAbierto(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-tinta/90 p-4 backdrop-blur-sm sm:p-10"
        >
          <button
            type="button"
            onClick={() => setAbierto(null)}
            aria-label="Cerrar"
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
          <div className="relative h-full max-h-[78vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={imgUrl(grande.imagen.url, 1600)}
              alt={grande.imagen.alt || grande.titulo}
              fill
              sizes="(min-width: 1024px) 64rem, 100vw"
              quality={90}
              className="object-contain"
            />
          </div>
          <p className="max-w-3xl text-center text-white" onClick={(e) => e.stopPropagation()}>
            <span className="font-semibold">{grande.titulo}</span>
            {grande.entidad && <span className="block text-sm text-white/70">{grande.entidad}{grande.anio ? ` · ${grande.anio}` : ""}</span>}
          </p>
        </div>
      )}

      {certificados.length > 1 && (
        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => mover(-1)}
            disabled={inicio}
            aria-label="Certificado anterior"
            className="grid size-12 place-items-center rounded-full border border-azul text-azul transition hover:bg-azul hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-azul"
          >
            <Flecha className="size-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => mover(1)}
            disabled={fin}
            aria-label="Certificado siguiente"
            className="grid size-12 place-items-center rounded-full border border-azul text-azul transition hover:bg-azul hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-azul"
          >
            <Flecha className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
