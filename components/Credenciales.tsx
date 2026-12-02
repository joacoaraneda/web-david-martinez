import Image from "next/image";
import { imgUrl } from "@/lib/sanity";
import type { Certificado, LugarTrabajo, Matricula } from "@/lib/types";
import { Birrete, Certificado as IconoCert, Hospital } from "./icons";

export function Matriculas({ matriculas }: { matriculas: Matricula[] }) {
  if (!matriculas.length) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {matriculas.map((m) => (
        <span
          key={m.tipo + m.numero}
          className="inline-flex items-center gap-2 rounded-full border border-azul/30 bg-celeste-claro px-4 py-2 text-sm font-semibold text-azul"
        >
          <IconoCert className="size-4" />
          {m.tipo} {m.numero}
        </span>
      ))}
    </div>
  );
}

export function LugaresTrabajo({ lugares }: { lugares: LugarTrabajo[] }) {
  if (!lugares.length) return null;
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-linea bg-linea sm:grid-cols-2 lg:grid-cols-3">
      {lugares.map((l) => (
        <li key={l.nombre} className="flex items-center gap-5 bg-white p-6">
          {l.logo?.url ? (
            <span className="relative size-16 shrink-0">
              <Image src={imgUrl(l.logo.url, 200)} alt={l.logo.alt || l.nombre} fill sizes="64px" className="object-contain" />
            </span>
          ) : (
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-celeste-claro text-azul">
              <Hospital className="size-7" />
            </span>
          )}
          <span>
            <span className="block font-semibold text-tinta">{l.nombre}</span>
            {l.cargo && <span className="block text-[15px]">{l.cargo}</span>}
            {l.ciudad && <span className="block text-sm text-azul">{l.ciudad}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Certificados({ certificados }: { certificados: Certificado[] }) {
  if (!certificados.length) return null;
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {certificados.map((c) => (
        <li key={c.titulo} className="overflow-hidden rounded-2xl border border-linea bg-white">
          {c.imagen?.url ? (
            <div className="relative aspect-[4/3] bg-gris">
              <Image
                src={imgUrl(c.imagen.url, 800)}
                alt={c.imagen.alt || c.titulo}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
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
  );
}

export function Formacion({ items }: { items: { periodo?: string | null; titulo: string; institucion?: string | null }[] }) {
  if (!items.length) return null;
  return (
    <ol className="relative space-y-8 border-l border-azul/25 pl-8">
      {items.map((f, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[45px] grid size-7 place-items-center rounded-full bg-azul text-white">
            <Birrete className="size-4" />
          </span>
          {f.periodo && <p className="text-sm font-semibold text-azul">{f.periodo}</p>}
          <p className="text-lg font-semibold text-tinta">{f.titulo}</p>
          {f.institucion && <p className="text-[15px]">{f.institucion}</p>}
        </li>
      ))}
    </ol>
  );
}
