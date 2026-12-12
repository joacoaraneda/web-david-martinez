"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// useLayoutEffect avisa en el servidor; ahí no hace falta
const useEfectoAntesDePintar = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Cifra que cuenta desde 0 hasta su valor cuando aparece en pantalla.
 * Acepta textos como "+250", "3", "95%" o "1.200": anima solo la parte numérica.
 * Sin JavaScript, o si la persona pidió menos movimiento, muestra el número final.
 */
export function Contador({ valor, duracion = 1800 }: { valor: string; duracion?: number }) {
  const partes = valor.match(/^(\D*)([\d.,]+)(.*)$/);
  const objetivo = partes ? Number(partes[2].replace(/[.,]/g, "")) : NaN;
  const [actual, setActual] = useState<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  useEfectoAntesDePintar(() => {
    if (!partes || !Number.isFinite(objetivo)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    setActual(0);

    let frame = 0;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observador.disconnect();
        const inicio = performance.now();
        const paso = (ahora: number) => {
          const t = Math.min(1, (ahora - inicio) / duracion);
          const suave = 1 - Math.pow(1 - t, 3); // arranca rápido y frena al final
          setActual(Math.round(objetivo * suave));
          if (t < 1) frame = requestAnimationFrame(paso);
        };
        frame = requestAnimationFrame(paso);
      },
      { threshold: 0.4 },
    );
    observador.observe(el);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [valor]);

  const texto =
    partes && actual !== null ? `${partes[1]}${actual.toLocaleString("es-AR")}${partes[3]}` : valor;

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{texto}</span>
      <span className="sr-only">{valor}</span>
    </span>
  );
}
