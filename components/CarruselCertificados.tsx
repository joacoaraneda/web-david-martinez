"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { imgUrl } from "@/lib/sanity";
import type { Certificado } from "@/lib/types";
import { Certificado as IconoCert, Flecha } from "./icons";

/** Carrusel de certificados: se desliza con el dedo en el celular y con flechas en la compu. */
export function CarruselCertificados({ certificados }: { certificados: Certificado[] }) {
  const pista = useRef<HTMLUListElement>(null);
  const [inicio, setInicio] = useState(true);
  const [fin, setFin] = useState(certificados.length <= 1);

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
              <div className="relative aspect-[4/3] bg-gris">
                <Image
                  src={imgUrl(c.imagen.url, 800)}
                  alt={c.imagen.alt || c.titulo}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                  className="object-contain p-4"
                />
              </div>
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
