@AGENTS.md

# Web Dr. David Martínez — contexto del proyecto

Web para el neurocirujano Dr. David Martínez, hecha por la agencia Oliva Digital. Ver `README.md` para la puesta en marcha.

## La idea central
- **El doctor edita él mismo textos, fotos y videos** desde el panel de Sanity (`studio/`), sin pasar por nosotros. El panel tiene que ser lo más simple posible.
- **Los cambios estructurales los hacemos nosotros en el código:** páginas nuevas, secciones nuevas o cambios de diseño. Por eso el panel tiene solo documentos fijos (singletons con ID fijo), y el doctor no puede crear ni borrar secciones.
- Si se agrega un campo editable: sumarlo al schema (`studio/schemaTypes/documentos.ts`), a la consulta GROQ (`lib/content.ts`), al tipo (`lib/types.ts`) y al contenido de ejemplo (`lib/sample.ts`). Después regenerar el seed (`node studio/seed/generar.ts`) y volver a desplegar el panel (`cd studio && npm run deploy`).
- Los textos del panel van en español simple y con ayudas (`description`) pensadas para alguien no técnico.

## Stack
- Next.js 16 (App Router, `cacheComponents`), Tailwind v4 y TypeScript. Hosting en Vercel (plan Hobby: el usuario lo eligió así, no volver a discutirlo).
- El contenido se lee de Sanity por la API HTTP con `fetch` (sin `next-sanity`), dentro de funciones con `"use cache"` + `cacheTag("sanity")`. El webhook de Sanity llama a `/api/revalidate?secret=…`, que hace `revalidateTag("sanity", { expire: 0 })`.
- Sin `NEXT_PUBLIC_SANITY_PROJECT_ID`, o si un documento no existe, la web muestra el contenido de `lib/sample.ts`.
- Videos: links de YouTube, no archivos subidos (para no gastar el ancho de banda gratis de Sanity).
- Formulario de contacto: web3forms (`NEXT_PUBLIC_WEB3FORMS_KEY`). Si no hay clave, abre WhatsApp con el mensaje armado.
- Imágenes: `next/image` con remotePatterns para `cdn.sanity.io` y `images.unsplash.com` (solo para las fotos de ejemplo).

## Diseño
- Referencia principal: hospitalaleman.org.ar. Blanco y azul (`--color-azul #1b4b9b`), tipografía Quicksand, títulos finos en mayúscula, etiqueta chica con una línea debajo, línea en degradé azul debajo del header, botones de contorno redondeados, listas con flecha y fondos gris claro.
- Slider principal con tarjeta abajo a la izquierda: referencia alvarocampero.com.ar.
- Certificados, matrículas y lugares de trabajo: referencia matiasbaldoncini.com y dralfonsovega.com.
- Los componentes reutilizables (Etiqueta, Titulo, BotonContorno, FilaLink, CabeceraPagina) están en `components/ui.tsx`.

## Problemas conocidos
- `studio/package.json` fija `overrides: {"@sanity/cli": "8.34.0"}`: desde la 8.35, `@sanity/cli` depende de `@sanity/cli-setup@^0.1.1`, que no existe en npm. Sacarlo cuando lo arreglen.
- `sanity build` falla si `react` y `react-dom` no tienen exactamente la misma versión.
- Las constantes que comparten componentes de servidor y de cliente van en `lib/` (ej. `lib/nav.ts`). Si se exportan desde un archivo `"use client"`, el servidor las recibe como referencias y se rompen.
- En Next 16 la API cambió respecto de versiones anteriores: leer `node_modules/next/dist/docs/` antes de usar APIs de caché o de rutas.

## Comandos
- Web: `npm run dev` · `npm run build` · `npm run lint`
- Panel: `cd studio && npm run dev` (puerto 3333) · `npm run deploy` · `npm run importar-ejemplo`
