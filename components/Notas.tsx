import Image from "next/image";
import { imgUrl } from "@/lib/sanity";
import type { Nota } from "@/lib/types";
import { Etiqueta, Titulo } from "./ui";
import { Flecha } from "./icons";

/** Notas de prensa sobre el doctor (sección "En los medios" del inicio). */
export function Notas({ notas }: { notas: Nota[] }) {
  if (!notas.length) return null;
  return (
    <section className="bg-gris">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <Etiqueta>En los medios</Etiqueta>
        <Titulo className="mt-6">{notas.length > 1 ? "Notas de prensa" : "Nota de prensa"}</Titulo>
        <ul className="mt-12 grid gap-8">
          {notas.map((n, i) => {
            const contenido = (
              <>
                {n.imagen?.url && (
                  <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-full">
                    <Image
                      src={imgUrl(n.imagen.url, 1200)}
                      alt={n.imagen.alt || ""}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-col justify-center gap-4 p-8 sm:p-10 lg:p-14">
                  {(n.medio || n.fecha) && (
                    <p className="text-sm font-semibold uppercase tracking-wide text-azul">
                      {[n.medio, n.fecha].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <p className="text-2xl font-semibold leading-snug text-tinta sm:text-3xl">{n.titulo}</p>
                  {n.resumen && <p className="leading-relaxed">{n.resumen}</p>}
                  {n.link && (
                    <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-azul">
                      Leer la nota completa
                      <Flecha className="size-5 transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </div>
              </>
            );
            const clases = `group grid overflow-hidden rounded-2xl border border-linea bg-white ${
              n.imagen?.url ? "lg:grid-cols-[45%_1fr]" : ""
            }`;
            return (
              <li key={n.titulo + i}>
                {n.link ? (
                  <a href={n.link} target="_blank" rel="noopener noreferrer" className={clases}>
                    {contenido}
                  </a>
                ) : (
                  <div className={clases}>{contenido}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
