// Forma del contenido que llega desde Sanity (o del contenido de ejemplo).
// Cada tipo corresponde a un documento fijo del panel de edición (ver /studio/schemaTypes).

export type Imagen = { url: string; alt?: string | null } | null;

export type Matricula = { tipo: string; numero: string };

export type Configuracion = {
  nombre: string;
  especialidad: string;
  frase?: string | null;
  matriculas: Matricula[];
  whatsapp: string; // solo números, con código de país. Ej: 5491112345678
  telefono?: string | null;
  email?: string | null;
  instagram?: string | null;
  linkedin?: string | null;
  youtube?: string | null;
};

export type Slide = {
  imagen: Imagen;
  etiqueta?: string | null;
  titulo: string;
  texto?: string | null;
  botonTexto?: string | null;
  botonLink?: string | null;
  /** Pone el texto a la derecha, para fotos con la persona a la izquierda */
  textoDerecha?: boolean | null;
};

export type Estadistica = { numero: string; etiqueta: string };

/** Nota de prensa sobre el doctor */
export type Nota = {
  titulo: string;
  medio?: string | null;
  fecha?: string | null;
  resumen?: string | null;
  link?: string | null;
  imagen: Imagen;
};

export type Inicio = {
  slides: Slide[];
  introTitulo: string;
  introTexto: string;
  estadisticas: Estadistica[];
  /** Renglón grande debajo de los números. Ej: «17 años de experiencia» */
  destacado?: string | null;
  notas: Nota[];
  ctaTitulo: string;
  ctaTexto?: string | null;
};

export type Formacion = { periodo?: string | null; titulo: string; institucion?: string | null };
export type Certificado = { titulo: string; entidad?: string | null; anio?: string | null; imagen: Imagen };
export type LugarTrabajo = {
  nombre: string;
  cargo?: string | null;
  ciudad?: string | null;
  /** Dirección exacta; se usa para el mapa */
  direccion?: string | null;
  logo: Imagen;
};
/** Congreso o jornada en la que el doctor participó como disertante, orador o panelista */
export type Congreso = { anio?: string | null; evento: string; lugar?: string | null; detalle?: string | null };

export type SobreMi = {
  foto: Imagen;
  titulo: string;
  resumen: string;
  biografia: string;
  /** Foto que va debajo del texto de la trayectoria */
  fotoTrayectoria?: Imagen;
  video?: string | null; // link de YouTube
  formacion: Formacion[];
  congresos: Congreso[];
  certificados: Certificado[];
  lugares: LugarTrabajo[];
  sociedades: string[];
};

export type Especialidad = {
  nombre: string;
  descripcion: string;
  imagen: Imagen;
  patologias: string[];
};

export type Especialidades = { intro: string; items: Especialidad[] };

export type Pregunta = { pregunta: string; respuesta: string };
export type Preguntas = { intro: string; items: Pregunta[] };

export type Sede = {
  nombre: string;
  direccion: string;
  horarios?: string | null;
  telefono?: string | null;
  mapaUrl?: string | null;
};

export type Contacto = { intro: string; sedes: Sede[] };
