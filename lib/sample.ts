// CONTENIDO DE EJEMPLO
// Se muestra mientras Sanity no esté conectado (o si un documento todavía no fue cargado).
// Todo esto lo reemplaza el doctor desde el panel de edición.

import type {
  Configuracion,
  Contacto,
  Especialidades,
  Inicio,
  Preguntas,
  SobreMi,
} from "./types";

const u = (id: string, alt: string) => ({
  url: `https://images.unsplash.com/${id}`,
  alt,
});

export const sampleConfiguracion: Configuracion = {
  nombre: "Dr. David Martínez",
  especialidad: "Neurocirujano",
  frase: "Cirugía de cerebro y columna con la tecnología y el trato humano que cada paciente merece.",
  matriculas: [
    { tipo: "M.N.", numero: "000000" },
    { tipo: "M.P.", numero: "000000" },
  ],
  whatsapp: "5491100000000",
  telefono: "+54 9 11 0000-0000",
  email: "consultas@drdavidmartinez.com.ar",
  instagram: "https://instagram.com/",
  linkedin: null,
  youtube: null,
};

export const sampleInicio: Inicio = {
  slides: [
    {
      imagen: u("photo-1640876777002-badf6aee5bcc", "Equipo quirúrgico durante una cirugía"),
      etiqueta: "Neurocirugía",
      titulo: "Doctor David Martínez",
      texto: "Diagnóstico preciso y tratamiento personalizado para cada paciente.",
      botonTexto: "Conocer especialidades",
      botonLink: "/especialidades",
    },
    {
      imagen: u("photo-1631563019676-dade0dbdb8fc", "Imágenes de resonancia magnética de cerebro"),
      etiqueta: "Tecnología",
      titulo: "Técnicas mínimamente invasivas",
      texto: "Menos dolor, menos días de internación y una recuperación más rápida.",
      botonTexto: "Ver patologías",
      botonLink: "/especialidades",
    },
    {
      imagen: u("photo-1514416309827-bfb0cf433a2d", "Instrumental en el quirófano"),
      etiqueta: "Turnos",
      titulo: "Atención cercana y personalizada",
      texto: "Consultas en Buenos Aires. Pedí tu turno por WhatsApp.",
      botonTexto: "Pedir turno",
      botonLink: "/contacto",
    },
  ],
  introTitulo: "Más de 15 años dedicados a la neurocirugía",
  introTexto:
    "El Dr. David Martínez es médico neurocirujano especializado en patologías de cerebro, columna y nervios periféricos. Acompaña a cada paciente desde la primera consulta hasta su recuperación, con información clara y un plan de tratamiento pensado para su caso.",
  estadisticas: [
    { numero: "+15", etiqueta: "Años de experiencia" },
    { numero: "+2.000", etiqueta: "Cirugías realizadas" },
    { numero: "+30", etiqueta: "Publicaciones científicas" },
    { numero: "3", etiqueta: "Centros de atención" },
  ],
  ctaTitulo: "¿Necesitás una consulta?",
  ctaTexto: "Escribinos por WhatsApp y te respondemos a la brevedad para coordinar tu turno.",
};

export const sampleSobreMi: SobreMi = {
  foto: u("photo-1612349317150-e413f6a5b16d", "Retrato del Dr. David Martínez"),
  titulo: "Sobre el Dr. Martínez",
  resumen:
    "Soy médico neurocirujano, egresado de la Universidad Nacional de Rosario. Me formé en el Hospital de Emergencias Clemente Álvarez de Rosario y completé fellowships en España y Brasil. Actualmente atiendo en la Clínica San Agustín de Neuquén.",
  biografia: `Soy médico egresado de la Universidad Nacional de Rosario (UNR). Hice la residencia en Neurocirugía en el Hospital de Emergencias Clemente Álvarez de Rosario, donde también fui jefe e instructor de residentes.

Completé fellowships en el Hospital Príncipe de España (actual Hospital Universitario de Bellvitge) y en el Hospital Universitario Vall d'Hebron, en Barcelona, y en el Hospital SARAH de Brasilia. Además, hice cursos de perfeccionamiento en Estados Unidos (Las Vegas y Clínica Mayo de Jacksonville), España, Dinamarca y Portugal.

Mi experiencia profesional incluye el cargo de neurocirujano de planta a cargo del Servicio de Neurocirugía del Hospital Castro Rendón de Neuquén, y el trabajo en el Policlínico Neuquén, CEMIC, Clínica Pasteur, Clínica San Lucas, Policlínico Modelo, ADOS y Clínica Juan XXIII.

Fui disertante en congresos y jornadas en Argentina, Chile y Estambul (Turquía). Actualmente atiendo en la Clínica San Agustín de Neuquén.`,
  video: null,
  formacion: [
    { periodo: null, titulo: "Médico", institucion: "Universidad Nacional de Rosario (UNR)" },
    { periodo: null, titulo: "Residencia en Neurocirugía", institucion: "Hospital Clemente Álvarez, Rosario" },
    { periodo: null, titulo: "Jefe de Residentes", institucion: "Hospital Clemente Álvarez, Rosario" },
    { periodo: null, titulo: "Instructor de Residentes", institucion: "Hospital Clemente Álvarez, Rosario" },
    {
      periodo: "Fellowship",
      titulo: "Hospital Príncipe de España (actual Hospital Universitario de Bellvitge)",
      institucion: "Barcelona, España",
    },
    { periodo: "Fellowship", titulo: "Hospital Universitario Vall d'Hebron", institucion: "Barcelona, España" },
    { periodo: "Fellowship", titulo: "Hospital SARAH", institucion: "Brasilia, Brasil" },
    { periodo: "Curso de perfeccionamiento", titulo: "Cursos en laboratorio", institucion: "Las Vegas, EE. UU." },
    { periodo: "Curso de perfeccionamiento", titulo: "Clínica Mayo", institucion: "Jacksonville, EE. UU." },
    { periodo: "Curso de perfeccionamiento", titulo: "Universidad de Madrid", institucion: "España" },
    { periodo: "Curso de perfeccionamiento", titulo: "Universidad de Copenhague", institucion: "Dinamarca" },
    { periodo: "Curso de perfeccionamiento", titulo: "Universidad de Lisboa", institucion: "Portugal" },
  ],
  certificados: [],
  lugares: [{ nombre: "Clínica San Agustín", cargo: null, ciudad: "Neuquén", logo: null }],
  sociedades: [],
};

export const sampleEspecialidades: Especialidades = {
  intro:
    "Tratamiento integral de las enfermedades del sistema nervioso que requieren evaluación o tratamiento quirúrgico.",
  items: [
    {
      nombre: "Tumores cerebrales",
      descripcion:
        "Diagnóstico y cirugía de tumores benignos y malignos del cerebro, utilizando neuronavegación y técnicas microquirúrgicas.",
      imagen: u("photo-1711409645921-ef3db0501f96", "Modelo de cerebro humano"),
      patologias: ["Meningiomas", "Gliomas", "Tumores de hipófisis", "Metástasis cerebrales"],
    },
    {
      nombre: "Columna vertebral",
      descripcion:
        "Tratamiento de hernias de disco, estenosis y lesiones de la columna, priorizando técnicas mínimamente invasivas.",
      imagen: u("photo-1631563019676-dade0dbdb8fc", "Resonancia magnética"),
      patologias: ["Hernia de disco lumbar y cervical", "Estenosis de canal", "Espondilolistesis", "Fracturas vertebrales"],
    },
    {
      nombre: "Patología vascular",
      descripcion:
        "Evaluación y tratamiento de enfermedades vasculares del cerebro, en conjunto con un equipo multidisciplinario.",
      imagen: u("photo-1559757148-5c350d0d3c56", "Representación del cerebro"),
      patologias: ["Aneurismas cerebrales", "Malformaciones arteriovenosas", "Cavernomas"],
    },
    {
      nombre: "Dolor y cirugía funcional",
      descripcion:
        "Opciones quirúrgicas para el dolor crónico y trastornos funcionales que no responden al tratamiento médico.",
      imagen: u("photo-1644648479153-2a3dbee76212", "Cerebro sobre fondo blanco"),
      patologias: ["Neuralgia del trigémino", "Dolor lumbar crónico", "Espasticidad"],
    },
    {
      nombre: "Hidrocefalia",
      descripcion:
        "Diagnóstico y tratamiento de la acumulación de líquido cefalorraquídeo en niños y adultos.",
      imagen: u("photo-1725399633864-ae5493e9f1bb", "Dibujo anatómico del cerebro"),
      patologias: ["Hidrocefalia normotensiva del adulto", "Válvulas de derivación", "Endoscopía cerebral"],
    },
    {
      nombre: "Nervios periféricos",
      descripcion:
        "Cirugía de compresiones y lesiones de los nervios de brazos y piernas.",
      imagen: u("photo-1550831107-1553da8c8464", "Médico con bata"),
      patologias: ["Síndrome del túnel carpiano", "Compresión del nervio cubital", "Lesiones de plexo braquial"],
    },
  ],
};

export const samplePreguntas: Preguntas = {
  intro: "Respondemos las consultas más comunes antes de la primera visita.",
  items: [
    {
      pregunta: "¿Cómo pido un turno?",
      respuesta:
        "Podés pedir tu turno escribiendo por WhatsApp o completando el formulario de contacto. Te respondemos a la brevedad con los días y horarios disponibles.",
    },
    {
      pregunta: "¿Qué tengo que llevar a la primera consulta?",
      respuesta:
        "Traé tu DNI, la credencial de tu obra social o prepaga, y todos los estudios que tengas (resonancias, tomografías, radiografías), idealmente con las imágenes y los informes.",
    },
    {
      pregunta: "¿Atiende por obra social o prepaga?",
      respuesta:
        "Se atiende por las principales prepagas y también de forma particular. Consultanos por WhatsApp para confirmar tu cobertura.",
    },
    {
      pregunta: "¿Toda hernia de disco necesita cirugía?",
      respuesta:
        "No. La gran mayoría de las hernias de disco mejoran con tratamiento médico y kinesiología. La cirugía se indica solo en casos puntuales, que se evalúan en la consulta.",
    },
    {
      pregunta: "¿Cuánto dura la recuperación después de una cirugía?",
      respuesta:
        "Depende del tipo de cirugía. Con técnicas mínimamente invasivas, muchos pacientes reciben el alta en 24 a 48 horas. En la consulta te explicamos los tiempos para tu caso.",
    },
    {
      pregunta: "¿Hace consultas de segunda opinión?",
      respuesta:
        "Sí. Si ya tenés un diagnóstico o una indicación quirúrgica, podés consultar para conocer otra mirada y todas las alternativas de tratamiento.",
    },
  ],
};

export const sampleContacto: Contacto = {
  intro:
    "Elegí el lugar de atención que te quede más cómodo. Para turnos, escribinos por WhatsApp o dejanos tu consulta en el formulario.",
  sedes: [
    {
      nombre: "Consultorio Recoleta",
      direccion: "Av. Ejemplo 1234, Recoleta, CABA",
      horarios: "Lunes y miércoles de 14 a 19 h",
      telefono: "+54 9 11 0000-0000",
      mapaUrl: "https://maps.google.com/?q=Recoleta,+Buenos+Aires",
    },
    {
      nombre: "Sanatorio de ejemplo",
      direccion: "Calle Ejemplo 567, CABA",
      horarios: "Martes y jueves de 9 a 13 h",
      telefono: null,
      mapaUrl: "https://maps.google.com/?q=Buenos+Aires",
    },
    {
      nombre: "Clínica de ejemplo",
      direccion: "Av. Ejemplo 890, Zona Norte, GBA",
      horarios: "Viernes de 10 a 15 h",
      telefono: null,
      mapaUrl: "https://maps.google.com/?q=Vicente+Lopez,+Buenos+Aires",
    },
  ],
};
