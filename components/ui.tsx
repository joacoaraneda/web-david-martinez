import Link from "next/link";
import { Flecha } from "./icons";

/** Etiqueta chica en azul con una línea debajo (estilo "ÁREAS DE ATENCIÓN MÉDICA") */
export function Etiqueta({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${claro ? "text-celeste" : "text-azul"}`}>
      {children}
      <span className={`mt-3 block h-px w-8 ${claro ? "bg-celeste" : "bg-azul"}`} aria-hidden />
    </p>
  );
}

/** Título grande, liviano y en mayúsculas */
export function Titulo({
  children,
  as: Tag = "h2",
  className = "",
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag
      className={`text-balance text-4xl font-light uppercase leading-[1.05] text-azul sm:text-5xl lg:text-6xl ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Botón de contorno redondeado */
export function BotonContorno({
  href,
  children,
  claro = false,
}: {
  href: string;
  children: React.ReactNode;
  claro?: boolean;
}) {
  const externo = href.startsWith("http");
  const clases = `inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium uppercase tracking-wide transition-colors ${
    claro
      ? "border-white text-white hover:bg-white hover:text-azul"
      : "border-azul text-azul hover:bg-azul hover:text-white"
  }`;
  return externo ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={clases}>
      {children}
    </a>
  ) : (
    <Link href={href} className={clases}>
      {children}
    </Link>
  );
}

/** Fila de lista con flecha a la derecha (estilo listado de especialidades) */
export function FilaLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between border-b border-linea py-4 text-[15px] font-semibold uppercase tracking-wide text-tinta transition-colors hover:text-azul"
    >
      {children}
      <Flecha className="size-5 text-texto transition-transform group-hover:translate-x-1 group-hover:text-azul" />
    </Link>
  );
}

/** Encabezado de página interior */
export function CabeceraPagina({ etiqueta, titulo, texto }: { etiqueta: string; titulo: string; texto?: string }) {
  return (
    <section className="bg-gris">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <Etiqueta>{etiqueta}</Etiqueta>
        <Titulo as="h1" className="mt-6 max-w-4xl">
          {titulo}
        </Titulo>
        {texto && <p className="mt-6 max-w-2xl text-lg leading-relaxed">{texto}</p>}
      </div>
    </section>
  );
}

/** Divide un texto largo en párrafos (cada línea en blanco es un párrafo nuevo) */
export function Parrafos({ texto, className = "" }: { texto: string; className?: string }) {
  return (
    <>
      {texto
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className={className}>
            {p}
          </p>
        ))}
    </>
  );
}
