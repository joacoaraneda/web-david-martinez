# Web Dr. David Martínez

Web en **Next.js 16** (hosting en Vercel). El contenido lo edita el doctor desde un **panel de Sanity** (`/studio`).

- Sin Sanity configurado, la web muestra el **contenido de ejemplo** de `lib/sample.ts`.
- Cuando el doctor publica un cambio, Sanity avisa a la web por webhook (`/api/revalidate`) y el cambio se ve en segundos.
- El doctor **solo edita campos** (textos, fotos, listas). No puede crear páginas ni secciones: eso se hace en el código.

```
app/                 páginas (inicio, sobre, especialidades, preguntas, contacto) + api/revalidate
components/          header, footer, slider, formulario, credenciales
lib/content.ts       consultas a Sanity (con caché) y fallback al contenido de ejemplo
lib/sample.ts        contenido de ejemplo
studio/              panel de edición (Sanity Studio) — proyecto aparte con su propio package.json
studio/schemaTypes/  qué campos puede editar el doctor
studio/seed/         contenido de ejemplo listo para importar en Sanity
```

## Desarrollo

```bash
npm install
npm run dev          # web en http://localhost:3000

cd studio
npm install
npm run dev          # panel en http://localhost:3333 (necesita SANITY_STUDIO_PROJECT_ID en studio/.env)
```

## Puesta en marcha (una sola vez)

### 1. Sanity
1. Crear cuenta gratis en https://www.sanity.io (con el Google de la agencia).
2. En https://www.sanity.io/manage → **Create project** → nombre "Web Dr Martinez", dataset `production` (público).
3. Copiar el **Project ID**.
4. Crear `studio/.env` con:
   ```
   SANITY_STUDIO_PROJECT_ID=xxxxxxxx
   SANITY_STUDIO_DATASET=production
   ```
5. Desde `studio/`:
   ```bash
   npx sanity login
   npm run importar-ejemplo   # carga el contenido de ejemplo (con fotos)
   npm run deploy             # publica el panel en https://drmartinez.sanity.studio
   ```
6. En sanity.io/manage → **API → CORS origins**: agregar `http://localhost:3000` y el dominio final.
7. En sanity.io/manage → **Members** → invitar al doctor con rol **Editor**.

### 2. Vercel
1. Subir el repo a GitHub e importarlo en Vercel.
2. Variables de entorno (ver `.env.example`):
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = el Project ID
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
   - `SANITY_REVALIDATE_SECRET` = una clave larga cualquiera
   - `NEXT_PUBLIC_WEB3FORMS_KEY` = clave de https://web3forms.com (gratis, se pide con el mail donde llegan las consultas). Sin esta clave, el formulario abre WhatsApp con el mensaje escrito.
   - `NEXT_PUBLIC_SITE_URL` = dominio final
3. Conectar el dominio.

### 3. Webhook (para que los cambios se vean al instante)
sanity.io/manage → **API → Webhooks → Create**:
- URL: `https://DOMINIO/api/revalidate?secret=LA_MISMA_CLAVE`
- Dataset: `production` · Trigger on: Create, Update, Delete · HTTP method: POST

Sin el webhook igual se actualiza sola, pero tarda hasta 1 hora.

## Regenerar el contenido de ejemplo
Si se cambia `lib/sample.ts`: `node studio/seed/generar.ts`.
