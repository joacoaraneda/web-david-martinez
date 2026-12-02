import { defineField } from "sanity";

/** Campo de imagen con recorte y texto alternativo (para accesibilidad y Google) */
export function imagen(name: string, title: string, description?: string, required = false) {
  return defineField({
    name,
    title,
    description,
    type: "image",
    options: { hotspot: true },
    validation: required ? (r) => r.required().error("Subí una imagen") : undefined,
    fields: [
      defineField({
        name: "alt",
        title: "Descripción de la imagen",
        description: "Una frase corta que describa la foto. Ej: «El doctor en su consultorio».",
        type: "string",
      }),
    ],
  });
}
