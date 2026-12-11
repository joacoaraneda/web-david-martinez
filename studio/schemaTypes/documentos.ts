// Cada documento corresponde a una parte fija de la web.
// El doctor solo puede editar estos campos: no puede agregar páginas ni secciones nuevas.

import { defineArrayMember, defineField, defineType } from "sanity";
import { imagen } from "./comunes";

export const configuracion = defineType({
  name: "configuracion",
  title: "Datos generales",
  type: "document",
  fields: [
    defineField({ name: "nombre", title: "Nombre", type: "string", validation: (r) => r.required().error("Este campo es obligatorio") }),
    defineField({
      name: "especialidad",
      title: "Especialidad",
      description: "Aparece debajo del nombre. Ej: «Neurocirujano».",
      type: "string",
      validation: (r) => r.required().error("Este campo es obligatorio"),
    }),
    defineField({
      name: "frase",
      title: "Frase de presentación",
      description: "Una o dos líneas. Se usa en Google cuando alguien busca la web.",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "matriculas",
      title: "Matrículas",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "matricula",
          fields: [
            defineField({ name: "tipo", title: "Tipo", description: "Ej: M.N. o M.P.", type: "string" }),
            defineField({ name: "numero", title: "Número", type: "string" }),
          ],
          preview: { select: { title: "tipo", subtitle: "numero" } },
        }),
      ],
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp para turnos",
      description: "Solo números, con 549 adelante. Ej: 5491123456789",
      type: "string",
      validation: (r) =>
        r
          .required()
          .regex(/^\d{10,15}$/, { name: "solo números" })
          .error("Escribí solo números, sin espacios ni guiones. Ej: 5491123456789"),
    }),
    defineField({ name: "telefono", title: "Teléfono (como se muestra)", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "instagram", title: "Link de Instagram", type: "url" }),
    defineField({ name: "linkedin", title: "Link de LinkedIn", type: "url" }),
    defineField({ name: "youtube", title: "Link de YouTube", type: "url" }),
  ],
  preview: { prepare: () => ({ title: "Datos generales" }) },
});

export const inicio = defineType({
  name: "inicio",
  title: "Inicio",
  type: "document",
  groups: [
    { name: "slider", title: "Fotos principales", default: true },
    { name: "textos", title: "Textos" },
    { name: "prensa", title: "En los medios" },
  ],
  fields: [
    defineField({
      name: "slides",
      title: "Fotos principales (slider)",
      description: "Las fotos grandes que van pasando arriba de todo. Arrastrá para cambiar el orden.",
      type: "array",
      group: "slider",
      of: [
        defineArrayMember({
          type: "object",
          name: "slide",
          title: "Foto",
          fields: [
            imagen("imagen", "Foto", "Ideal horizontal y de buena calidad.", true),
            defineField({ name: "etiqueta", title: "Texto chico (arriba del título)", type: "string" }),
            defineField({ name: "titulo", title: "Título", type: "string", validation: (r) => r.required().error("Este campo es obligatorio") }),
            defineField({ name: "texto", title: "Texto", type: "text", rows: 2 }),
            defineField({ name: "botonTexto", title: "Texto del botón", type: "string" }),
            defineField({
              name: "textoDerecha",
              title: "Poner el texto a la derecha",
              description: "Actívelo si la persona de la foto está a la izquierda, para que el texto no la tape.",
              type: "boolean",
              initialValue: false,
            }),
            defineField({
              name: "botonLink",
              title: "A dónde lleva el botón",
              type: "string",
              options: {
                list: [
                  { title: "Sobre el Dr. Martínez", value: "/sobre-el-dr-martinez" },
                  { title: "Especialidades", value: "/especialidades" },
                  { title: "Preguntas frecuentes", value: "/preguntas-frecuentes" },
                  { title: "Contacto y turnos", value: "/contacto" },
                ],
              },
            }),
          ],
          preview: { select: { title: "titulo", subtitle: "etiqueta", media: "imagen" } },
        }),
      ],
    }),
    defineField({ name: "introTitulo", title: "Título de presentación", type: "string", group: "textos" }),
    defineField({ name: "introTexto", title: "Texto de presentación", type: "text", rows: 5, group: "textos" }),
    defineField({
      name: "estadisticas",
      title: "Números destacados",
      description: "Ej: «+15» / «Años de experiencia». Se ven mejor de a 4.",
      type: "array",
      group: "textos",
      of: [
        defineArrayMember({
          type: "object",
          name: "estadistica",
          fields: [
            defineField({ name: "numero", title: "Número", type: "string" }),
            defineField({ name: "etiqueta", title: "Descripción", type: "string" }),
          ],
          preview: { select: { title: "numero", subtitle: "etiqueta" } },
        }),
      ],
    }),
    defineField({
      name: "destacado",
      title: "Frase destacada debajo de los números",
      description: "Un renglón en letra grande. Ej: «17 años de experiencia». Si lo deja vacío, no se muestra.",
      type: "string",
      group: "textos",
    }),
    defineField({
      name: "notas",
      title: "Notas en los medios",
      description: "Noticias o entrevistas sobre el doctor. Aparecen en el inicio, debajo de la frase destacada. Arrastrá para cambiar el orden.",
      type: "array",
      group: "prensa",
      of: [
        defineArrayMember({
          type: "object",
          name: "nota",
          fields: [
            defineField({
              name: "titulo",
              title: "Título de la nota",
              type: "string",
              validation: (r) => r.required().error("Este campo es obligatorio"),
            }),
            defineField({ name: "medio", title: "Diario o medio", description: "Ej: «LM Neuquén».", type: "string" }),
            defineField({ name: "fecha", title: "Fecha", description: "Ej: «Mayo 2020».", type: "string" }),
            defineField({ name: "resumen", title: "Resumen corto", type: "text", rows: 3 }),
            defineField({
              name: "link",
              title: "Link a la nota",
              type: "url",
              validation: (r) => r.uri({ scheme: ["http", "https"] }),
            }),
            imagen("imagen", "Foto (opcional)"),
          ],
          preview: { select: { title: "titulo", subtitle: "medio", media: "imagen" } },
        }),
      ],
    }),
    defineField({ name: "ctaTitulo", title: "Título del recuadro azul final", type: "string", group: "textos" }),
    defineField({ name: "ctaTexto", title: "Texto del recuadro azul final", type: "text", rows: 2, group: "textos" }),
  ],
  preview: { prepare: () => ({ title: "Inicio" }) },
});

export const sobreMi = defineType({
  name: "sobreMi",
  title: "Sobre el Dr. Martínez",
  type: "document",
  groups: [
    { name: "presentacion", title: "Presentación", default: true },
    { name: "formacion", title: "Formación" },
    { name: "congresos", title: "Congresos" },
    { name: "credenciales", title: "Certificados" },
    { name: "lugares", title: "Lugares de trabajo" },
  ],
  fields: [
    { ...imagen("foto", "Foto del doctor", "Foto vertical, ideal con fondo claro."), group: "presentacion" },
    defineField({ name: "titulo", title: "Título", type: "string", group: "presentacion" }),
    defineField({
      name: "resumen",
      title: "Resumen corto",
      description: "2 o 3 líneas. También se muestra en la página de inicio.",
      type: "text",
      rows: 3,
      group: "presentacion",
    }),
    defineField({
      name: "biografia",
      title: "Trayectoria (texto completo)",
      description: "Para empezar un párrafo nuevo, dejá una línea en blanco.",
      type: "text",
      rows: 14,
      group: "presentacion",
    }),
    { ...imagen("fotoTrayectoria", "Foto debajo de la trayectoria", "Foto vertical del doctor que aparece después del texto de la trayectoria."), group: "presentacion" },
    defineField({
      name: "video",
      title: "Video de YouTube (opcional)",
      description: "Subí el video a YouTube y pegá acá el link.",
      type: "url",
      group: "presentacion",
    }),
    defineField({
      name: "formacion",
      title: "Formación",
      type: "array",
      group: "formacion",
      of: [
        defineArrayMember({
          type: "object",
          name: "item",
          fields: [
            defineField({ name: "periodo", title: "Año o período", description: "Ej: 2009 – 2014", type: "string" }),
            defineField({ name: "titulo", title: "Título / cargo", type: "string" }),
            defineField({ name: "institucion", title: "Institución", type: "string" }),
          ],
          preview: { select: { title: "titulo", subtitle: "periodo" } },
        }),
      ],
    }),
    defineField({
      name: "congresos",
      title: "Congresos como disertante",
      description: "Congresos o jornadas donde usted dio una charla, fue orador o panelista. Arrastrá para cambiar el orden.",
      type: "array",
      group: "congresos",
      of: [
        defineArrayMember({
          type: "object",
          name: "congreso",
          fields: [
            defineField({ name: "anio", title: "Año", description: "Ej: 2024", type: "string" }),
            defineField({
              name: "evento",
              title: "Nombre del congreso",
              type: "string",
              validation: (r) => r.required().error("Este campo es obligatorio"),
            }),
            defineField({ name: "lugar", title: "Ciudad y país", description: "Ej: Estambul, Turquía", type: "string" }),
            defineField({
              name: "detalle",
              title: "Participación",
              description: "Ej: Orador invitado, o el tema de la charla.",
              type: "text",
              rows: 3,
            }),
          ],
          preview: { select: { title: "evento", subtitle: "anio" } },
        }),
      ],
    }),
    defineField({
      name: "certificados",
      title: "Certificados y títulos",
      type: "array",
      group: "credenciales",
      of: [
        defineArrayMember({
          type: "object",
          name: "certificado",
          fields: [
            defineField({ name: "titulo", title: "Nombre del certificado", type: "string" }),
            defineField({ name: "entidad", title: "Otorgado por", type: "string" }),
            defineField({ name: "anio", title: "Año", type: "string" }),
            imagen("imagen", "Foto o escaneo del certificado (opcional)"),
          ],
          preview: { select: { title: "titulo", subtitle: "entidad", media: "imagen" } },
        }),
      ],
    }),
    defineField({
      name: "lugares",
      title: "Lugares de trabajo",
      type: "array",
      group: "lugares",
      of: [
        defineArrayMember({
          type: "object",
          name: "lugar",
          fields: [
            defineField({ name: "nombre", title: "Nombre del lugar", type: "string" }),
            defineField({ name: "cargo", title: "Cargo / función", type: "string" }),
            defineField({ name: "ciudad", title: "Zona o ciudad", type: "string" }),
            defineField({
              name: "direccion",
              title: "Dirección",
              description: "Calle y número, ciudad. Se usa para mostrar el mapa.",
              type: "string",
            }),
            imagen("logo", "Logo (opcional)"),
          ],
          preview: { select: { title: "nombre", subtitle: "cargo", media: "logo" } },
        }),
      ],
    }),
    defineField({
      name: "sociedades",
      title: "Sociedades científicas",
      type: "array",
      group: "credenciales",
      of: [defineArrayMember({ type: "string" })],
    }),
  ],
  preview: { prepare: () => ({ title: "Sobre el Dr. Martínez" }) },
});

export const especialidades = defineType({
  name: "especialidades",
  title: "Especialidades y patologías",
  type: "document",
  fields: [
    defineField({ name: "intro", title: "Texto de introducción", type: "text", rows: 3 }),
    defineField({
      name: "items",
      title: "Especialidades",
      description: "Arrastrá para cambiar el orden.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "especialidad",
          fields: [
            defineField({ name: "nombre", title: "Nombre", type: "string", validation: (r) => r.required().error("Este campo es obligatorio") }),
            defineField({ name: "descripcion", title: "Descripción", type: "text", rows: 4 }),
            imagen("imagen", "Imagen"),
            defineField({
              name: "patologias",
              title: "Patologías que trata",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
          ],
          preview: { select: { title: "nombre", media: "imagen" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Especialidades y patologías" }) },
});

export const preguntas = defineType({
  name: "preguntas",
  title: "Preguntas frecuentes",
  type: "document",
  fields: [
    defineField({ name: "intro", title: "Texto de introducción", type: "text", rows: 2 }),
    defineField({
      name: "items",
      title: "Preguntas",
      description: "Arrastrá para cambiar el orden.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "pregunta",
          fields: [
            defineField({ name: "pregunta", title: "Pregunta", type: "string", validation: (r) => r.required().error("Este campo es obligatorio") }),
            defineField({ name: "respuesta", title: "Respuesta", type: "text", rows: 4, validation: (r) => r.required().error("Este campo es obligatorio") }),
          ],
          preview: { select: { title: "pregunta", subtitle: "respuesta" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Preguntas frecuentes" }) },
});

export const contacto = defineType({
  name: "contacto",
  title: "Contacto y turnos",
  type: "document",
  fields: [
    defineField({ name: "intro", title: "Texto de introducción", type: "text", rows: 3 }),
    defineField({
      name: "sedes",
      title: "Lugares de atención",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "sede",
          fields: [
            defineField({ name: "nombre", title: "Nombre", type: "string", validation: (r) => r.required().error("Este campo es obligatorio") }),
            defineField({ name: "direccion", title: "Dirección", type: "string", validation: (r) => r.required().error("Este campo es obligatorio") }),
            defineField({ name: "horarios", title: "Días y horarios", type: "string" }),
            defineField({ name: "telefono", title: "Teléfono (opcional)", type: "string" }),
            defineField({
              name: "mapaUrl",
              title: "Link de Google Maps",
              description: "Buscá la dirección en Google Maps, tocá «Compartir» y pegá el link acá.",
              type: "url",
            }),
          ],
          preview: { select: { title: "nombre", subtitle: "direccion" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Contacto y turnos" }) },
});
