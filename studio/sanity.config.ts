import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { esESLocale } from "@sanity/locale-es-es";
import { schemaTypes } from "./schemaTypes";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "sinconfigurar";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

// Cada sección de la web es un documento único con ID fijo (no se pueden crear ni borrar).
const SECCIONES = [
  { id: "inicio", titulo: "🏠  Inicio" },
  { id: "sobreMi", titulo: "👨‍⚕️  Sobre el Dr. Martínez" },
  { id: "especialidades", titulo: "🧠  Especialidades y patologías" },
  { id: "preguntas", titulo: "❓  Preguntas frecuentes" },
  { id: "contacto", titulo: "📍  Contacto y turnos" },
  { id: "configuracion", titulo: "⚙️  Datos generales (WhatsApp, matrículas, redes)" },
];
const IDS = new Set(SECCIONES.map((s) => s.id));

export default defineConfig({
  name: "default",
  title: "Web Dr. Martínez",
  projectId,
  dataset,
  plugins: [
    structureTool({
      title: "Editar la web",
      structure: (S) =>
        S.list()
          .title("Secciones de la web")
          .items(
            SECCIONES.map((s) =>
              S.listItem()
                .title(s.titulo)
                .id(s.id)
                .child(S.document().schemaType(s.id).documentId(s.id).title(s.titulo)),
            ),
          ),
    }),
    esESLocale(),
  ],
  schema: {
    types: schemaTypes,
    // No mostrar estos documentos en "crear nuevo"
    templates: (templates) => templates.filter(({ schemaType }) => !IDS.has(schemaType)),
  },
  document: {
    // Solo publicar / descartar cambios: sin borrar ni duplicar secciones
    actions: (prev, { schemaType }) =>
      IDS.has(schemaType) ? prev.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action)) : prev,
    newDocumentOptions: (prev) => prev.filter((item) => !IDS.has(item.templateId)),
  },
});
