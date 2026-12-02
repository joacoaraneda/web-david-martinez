// Lectura de contenido desde Sanity usando su API HTTP (sin dependencias extra).

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = "2025-02-19";

export const sanityConfigured = Boolean(projectId);

export async function sanityFetch<T>(query: string): Promise<T | null> {
  if (!projectId) return null;
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(
    query,
  )}&perspective=published`;
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`Sanity respondió ${res.status} para la consulta`, query);
      return null;
    }
    const json = (await res.json()) as { result: T | null };
    return json.result ?? null;
  } catch (err) {
    console.error("No se pudo leer Sanity", err);
    return null;
  }
}

/**
 * Devuelve la URL de la imagen con el ancho pedido (Sanity y Unsplash aceptan los mismos parámetros).
 * Las fotos propias de la carpeta public/ (empiezan con "/") se devuelven tal cual: las optimiza next/image.
 */
export function imgUrl(url: string, width: number) {
  if (url.startsWith("/")) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}w=${width}&auto=format&fit=max&q=80`;
}

/** Convierte un link de YouTube (watch, youtu.be o shorts) en un link para embeber. */
export function youtubeEmbed(link?: string | null) {
  if (!link) return null;
  const m = link.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}
