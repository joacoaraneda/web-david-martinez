// Sanity llama a esta URL (webhook) cada vez que el doctor publica un cambio,
// así la web se actualiza en segundos sin tener que volver a desplegar.
// URL del webhook: https://<dominio>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>

import type { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { CONTENT_TAG } from "@/lib/content";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret || request.nextUrl.searchParams.get("secret") !== secret) {
    return Response.json({ revalidated: false, message: "Clave inválida" }, { status: 401 });
  }
  // expire: 0 → la próxima visita ya ve el cambio (el doctor no tiene que recargar dos veces)
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return Response.json({ revalidated: true, now: Date.now() });
}
