"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { imgUrl } from "@/lib/sanity";
import type { Slide } from "@/lib/types";

const INTERVALO = 7000;

export default function HeroSlider({
  slides,
  especialidad,
  matriculas,
}: {
  slides: Slide[];
  especialidad: string;
  matriculas: string;
}) {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const total = slides.length;

  const ir = useCallback((i: number) => setActual(((i % total) + total) % total), [total]);

  useEffect(() => {
    if (pausado || total < 2) return;
    const t = setTimeout(() => ir(actual + 1), INTERVALO);
    return () => clearTimeout(t);
  }, [actual, pausado, total, ir]);

  if (total === 0) return null;

  return (
    <section
      className="relative h-[78svh] min-h-[520px] overflow-hidden bg-azul-oscuro"
      aria-roledescription="carrusel"
      aria-label="Presentación"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      {slides.map((s, i) => {
        const visible = i === actual;
        const externo = s.botonLink?.startsWith("http");
        const derecha = Boolean(s.textoDerecha);
        return (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
            aria-hidden={!visible}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${total}`}
          >
            {s.imagen?.url && (
              <Image
                src={imgUrl(s.imagen.url, 2000)}
                alt={s.imagen.alt || ""}
                fill
                priority={i === 0}
                sizes="100vw"
                quality={90}
                className={`object-cover transition-transform duration-[8000ms] ease-out ${derecha ? "object-left" : ""} ${visible ? "scale-105" : "scale-100"}`}
              />
            )}
            <div
              className={`absolute inset-0 from-azul-oscuro/85 via-azul-oscuro/45 to-transparent ${derecha ? "bg-gradient-to-l" : "bg-gradient-to-r"}`}
            />
            <div
              className={`relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pb-24 sm:px-6 lg:px-10 ${derecha ? "items-end text-right" : ""}`}
            >
              {s.etiqueta && (
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-celeste">{s.etiqueta}</p>
              )}
              <h2 className="mt-4 max-w-3xl text-balance text-4xl font-light uppercase leading-[1.02] text-white sm:text-6xl lg:text-7xl">
                {s.titulo}
              </h2>
              {s.texto && <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-xl">{s.texto}</p>}
              {s.botonTexto && s.botonLink && (
                <div className="mt-8">
                  {externo ? (
                    <a
                      href={s.botonLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={visible ? 0 : -1}
                      className="inline-flex rounded-full border border-white px-7 py-3 text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-azul"
                    >
                      {s.botonTexto}
                    </a>
                  ) : (
                    <Link
                      href={s.botonLink}
                      tabIndex={visible ? 0 : -1}
                      className="inline-flex rounded-full border border-white px-7 py-3 text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-azul"
                    >
                      {s.botonTexto}
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Tarjeta fija abajo a la izquierda (referencia Dr. Campero) */}
      <div className="absolute bottom-0 left-0 z-10 hidden max-w-md rounded-tr-[2.5rem] bg-naranja/75 px-8 py-7 text-white backdrop-blur md:block lg:left-[max(0px,calc((100vw-80rem)/2))]">
        <p className="text-sm font-semibold uppercase tracking-[0.18em]">{especialidad}</p>
        <span className="my-4 block h-px w-full bg-white/40" aria-hidden />
        <p className="text-[15px] text-white/90">{matriculas}</p>
      </div>

      {total > 1 && (
        <div className="absolute bottom-8 right-4 z-10 flex items-center gap-3 sm:right-6 lg:right-10">
          <button
            type="button"
            onClick={() => ir(actual - 1)}
            aria-label="Anterior"
            className="grid size-11 place-items-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-azul"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="m15 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => ir(i)}
                aria-label={`Ir a la diapositiva ${i + 1}`}
                aria-current={i === actual}
                className={`h-1.5 rounded-full transition-all ${i === actual ? "w-8 bg-white" : "w-3 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => ir(actual + 1)}
            aria-label="Siguiente"
            className="grid size-11 place-items-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-azul"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
