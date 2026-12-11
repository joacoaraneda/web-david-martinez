// Genera contenido-ejemplo.ndjson a partir de lib/sample.ts (el mismo contenido que muestra la web sin Sanity).
// Uso: node studio/seed/generar.ts   (desde la carpeta del proyecto)
import { writeFileSync } from "node:fs";
import * as s from "../../lib/sample.ts";

let n = 0;
const key = () => `k${(n++).toString(36).padStart(4, "0")}`;

type Img = { url: string; alt?: string | null } | null;
// Las fotos propias (carpeta public/, empiezan con "/") se descargan desde el repo público de GitHub.
const REPO_PUBLIC = "https://raw.githubusercontent.com/joacoaraneda/web-david-martinez/main/public";
const img = (i: Img) =>
  i?.url
    ? {
        _type: "image",
        _sanityAsset: i.url.startsWith("/") ? `image@${REPO_PUBLIC}${i.url}` : `image@${i.url}?w=2400&q=85&fm=jpg`,
        alt: i.alt ?? undefined,
      }
    : undefined;

const items = <T extends object>(arr: T[], _type: string, map: (x: T) => object = (x) => x) =>
  arr.map((x) => ({ _key: key(), _type, ...map(x) }));

const docs = [
  {
    _id: "configuracion",
    _type: "configuracion",
    ...s.sampleConfiguracion,
    matriculas: items(s.sampleConfiguracion.matriculas, "matricula"),
  },
  {
    _id: "inicio",
    _type: "inicio",
    ...s.sampleInicio,
    slides: items(s.sampleInicio.slides, "slide", (x) => ({ ...x, imagen: img(x.imagen) })),
    estadisticas: items(s.sampleInicio.estadisticas, "estadistica"),
  },
  {
    _id: "sobreMi",
    _type: "sobreMi",
    ...s.sampleSobreMi,
    foto: img(s.sampleSobreMi.foto),
    fotoTrayectoria: img(s.sampleSobreMi.fotoTrayectoria),
    formacion: items(s.sampleSobreMi.formacion, "item"),
    congresos: items(s.sampleSobreMi.congresos, "congreso"),
    certificados: items(s.sampleSobreMi.certificados, "certificado", (x) => ({ ...x, imagen: img(x.imagen) })),
    lugares: items(s.sampleSobreMi.lugares, "lugar", (x) => ({ ...x, logo: img(x.logo) })),
  },
  {
    _id: "especialidades",
    _type: "especialidades",
    intro: s.sampleEspecialidades.intro,
    items: items(s.sampleEspecialidades.items, "especialidad", (x) => ({ ...x, imagen: img(x.imagen) })),
  },
  {
    _id: "preguntas",
    _type: "preguntas",
    intro: s.samplePreguntas.intro,
    items: items(s.samplePreguntas.items, "pregunta"),
  },
  {
    _id: "contacto",
    _type: "contacto",
    intro: s.sampleContacto.intro,
    sedes: items(s.sampleContacto.sedes, "sede"),
  },
];

// Quitar null/undefined para no guardar campos vacíos
const limpio = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(limpio)
    : v && typeof v === "object"
      ? Object.fromEntries(Object.entries(v).filter(([, x]) => x != null).map(([k, x]) => [k, limpio(x)]))
      : v;

const salida = new URL("./contenido-ejemplo.ndjson", import.meta.url);
writeFileSync(salida, docs.map((d) => JSON.stringify(limpio(d))).join("\n") + "\n");
console.log(`Listo: ${docs.length} documentos →`, salida.pathname);
