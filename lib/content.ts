// Funciones que usan las páginas para obtener el contenido.
// Si Sanity no está conectado, o el documento todavía no existe, se usa el contenido de ejemplo.
// El resultado queda en caché y se refresca cuando Sanity avisa por webhook (/api/revalidate).

import { cacheLife, cacheTag } from "next/cache";
import { sanityFetch } from "./sanity";
import * as sample from "./sample";
import type { Configuracion, Contacto, Especialidades, Inicio, Preguntas, SobreMi } from "./types";

export const CONTENT_TAG = "sanity";

const img = (field: string) => `"${field}": ${field}{"url": asset->url, alt}`;

/** Quita los null para que los valores por defecto se apliquen. */
function clean<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== null && v !== undefined)) as Partial<T>;
}

async function load<T extends object>(query: string, fallback: T, empty: T): Promise<T> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");
  const doc = await sanityFetch<T>(query);
  if (!doc) return fallback;
  return { ...empty, ...clean(doc) };
}

export function getConfiguracion(): Promise<Configuracion> {
  return load(
    `*[_id == "configuracion"][0]{nombre, especialidad, frase, matriculas[]{tipo, numero}, whatsapp, telefono, email, instagram, linkedin, youtube}`,
    sample.sampleConfiguracion,
    { ...sample.sampleConfiguracion, matriculas: [] },
  );
}

export function getInicio(): Promise<Inicio> {
  return load(
    `*[_id == "inicio"][0]{
      "slides": coalesce(slides[]{${img("imagen")}, etiqueta, titulo, texto, botonTexto, botonLink, textoDerecha}, []),
      introTitulo, introTexto,
      "estadisticas": coalesce(estadisticas[]{numero, etiqueta}, []),
      destacado,
      "notas": coalesce(notas[]{titulo, medio, fecha, resumen, link, ${img("imagen")}}, []),
      ctaTitulo, ctaTexto
    }`,
    sample.sampleInicio,
    { slides: [], introTitulo: "", introTexto: "", estadisticas: [], destacado: null, notas: [], ctaTitulo: "¿Necesitás una consulta?", ctaTexto: null },
  );
}

export function getSobreMi(): Promise<SobreMi> {
  return load(
    `*[_id == "sobreMi"][0]{
      ${img("foto")}, titulo, resumen, biografia, ${img("fotoTrayectoria")}, video,
      "formacion": coalesce(formacion[]{periodo, titulo, institucion}, []),
      "congresos": coalesce(congresos[]{anio, evento, lugar, detalle}, []),
      "certificados": coalesce(certificados[]{titulo, entidad, anio, ${img("imagen")}}, []),
      "lugares": coalesce(lugares[]{nombre, cargo, ciudad, direccion, ${img("logo")}}, []),
      "sociedades": coalesce(sociedades, [])
    }`,
    sample.sampleSobreMi,
    {
      foto: null,
      titulo: "Sobre el Dr. Martínez",
      resumen: "",
      biografia: "",
      video: null,
      formacion: [],
      congresos: [],
      certificados: [],
      lugares: [],
      sociedades: [],
    },
  );
}

export function getEspecialidades(): Promise<Especialidades> {
  return load(
    `*[_id == "especialidades"][0]{
      intro,
      "items": coalesce(items[]{nombre, descripcion, ${img("imagen")}, "patologias": coalesce(patologias, [])}, [])
    }`,
    sample.sampleEspecialidades,
    { intro: "", items: [] },
  );
}

export function getPreguntas(): Promise<Preguntas> {
  return load(
    `*[_id == "preguntas"][0]{intro, "items": coalesce(items[]{pregunta, respuesta}, [])}`,
    sample.samplePreguntas,
    { intro: "", items: [] },
  );
}

export function getContacto(): Promise<Contacto> {
  return load(
    `*[_id == "contacto"][0]{intro, "sedes": coalesce(sedes[]{nombre, direccion, horarios, telefono, mapaUrl}, [])}`,
    sample.sampleContacto,
    { intro: "", sedes: [] },
  );
}

export function whatsappLink(numero: string, mensaje = "Hola, quisiera solicitar un turno con el Dr. Martínez.") {
  const n = numero.replace(/\D/g, "");
  return `https://wa.me/${n}?text=${encodeURIComponent(mensaje)}`;
}
