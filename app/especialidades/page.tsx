import type { Metadata } from "next";
import Image from "next/image";
import { BotonContorno, CabeceraPagina } from "@/components/ui";
import { getEspecialidades } from "@/lib/content";
import { imgUrl } from "@/lib/sanity";
import { slug } from "@/lib/slug";

export async function generateMetadata(): Promise<Metadata> {
  const e = await getEspecialidades();
  return { title: "Especialidades y patologías", description: e.intro };
}

export default async function EspecialidadesPagina() {
  const esp = await getEspecialidades();

  return (
    <>
      <CabeceraPagina etiqueta="Áreas de atención" titulo="Especialidades y patologías" texto={esp.intro} />

      {/* Índice rápido */}
      <nav aria-label="Especialidades" className="border-b border-linea">
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-3 px-4 py-6 sm:px-6 lg:px-10">
          {esp.items.map((e) => (
            <li key={e.nombre}>
              <a
                href={`#${slug(e.nombre)}`}
                className="inline-flex rounded-full border border-linea px-4 py-2 text-sm font-medium text-tinta transition-colors hover:border-azul hover:text-azul"
              >
                {e.nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {esp.items.map((e, i) => (
          <section
            key={e.nombre}
            id={slug(e.nombre)}
            className="grid scroll-mt-28 items-center gap-10 border-b border-linea py-16 last:border-0 lg:grid-cols-2 lg:gap-20 lg:py-24"
          >
            {e.imagen?.url && (
              <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-gris ${i % 2 ? "lg:order-2" : ""}`}>
                <Image
                  src={imgUrl(e.imagen.url, 1200)}
                  alt={e.imagen.alt || e.nombre}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className={e.imagen?.url ? "" : "lg:col-span-2"}>
              <p className="text-sm font-semibold text-azul">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 text-3xl font-light uppercase leading-tight text-azul sm:text-4xl">{e.nombre}</h2>
              <p className="mt-6 text-lg leading-relaxed">{e.descripcion}</p>
              {e.patologias.length > 0 && (
                <>
                  <p className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-tinta">Patologías que trata</p>
                  <ul className="mt-4 border-t border-linea">
                    {e.patologias.map((p) => (
                      <li key={p} className="flex items-center gap-3 border-b border-linea py-3 text-[15px] text-tinta">
                        <span className="size-1.5 rounded-full bg-azul" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
        ))}
      </div>

      <section className="bg-gris">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-10">
          <p className="max-w-2xl text-2xl font-light uppercase text-azul sm:text-3xl">
            ¿Tenés un diagnóstico y querés una opinión especializada?
          </p>
          <BotonContorno href="/contacto">Pedir turno</BotonContorno>
        </div>
      </section>
    </>
  );
}
