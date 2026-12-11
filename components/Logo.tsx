/**
 * Logo del doctor: cerebro de una sola línea + nombre en dos renglones + especialidad.
 * El cerebro se pinta con el color del texto (currentColor), así sirve sobre fondo claro u oscuro.
 */
export function Cerebro({ className = "" }: { className?: string }) {
  const mascara = "url(/logo-cerebro.svg) center / contain no-repeat";
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ mask: mascara, WebkitMask: mascara }}
    />
  );
}

/** "Dr. David Martínez" → ["Dr. David", "Martínez"] */
function renglones(nombre: string): [string, string] {
  const partes = nombre.trim().split(/\s+/);
  if (partes.length < 2) return [nombre, ""];
  return [partes.slice(0, -1).join(" "), partes[partes.length - 1]];
}

export function Logo({
  nombre,
  especialidad,
  claro = false,
  tamano = "chico",
}: {
  nombre: string;
  especialidad: string;
  /** true para usarlo sobre fondo oscuro */
  claro?: boolean;
  tamano?: "chico" | "grande";
}) {
  const [linea1, linea2] = renglones(nombre);
  const grande = tamano === "grande";
  return (
    <span className="flex items-center gap-3">
      <Cerebro className={`${grande ? "size-16" : "size-12"} ${claro ? "text-white" : "text-azul"}`} />
      <span className="leading-none">
        <span
          className={`block font-light uppercase ${grande ? "text-2xl" : "text-[17px]"} leading-[1.05] ${
            claro ? "text-white" : "text-azul-oscuro"
          }`}
        >
          {linea1}
          <br />
          {linea2}
        </span>
        <span
          className={`mt-1.5 block font-medium uppercase ${grande ? "text-[11px]" : "text-[9.5px]"} tracking-[0.3em] ${
            claro ? "text-celeste" : "text-azul"
          }`}
        >
          {especialidad}
        </span>
      </span>
    </span>
  );
}
