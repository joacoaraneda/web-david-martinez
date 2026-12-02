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
      titulo: "Cirugía de cerebro y columna",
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
    "Neurocirujano formado en la Universidad de Buenos Aires, con especialización en cirugía de base de cráneo y columna mínimamente invasiva.",
  biografia: `El Dr. David Martínez es médico egresado de la Universidad de Buenos Aires y especialista en Neurocirugía. Realizó su residencia y jefatura de residentes en un hospital de alta complejidad de la Ciudad de Buenos Aires.

Continuó su formación con un fellowship en cirugía de base de cráneo y una estadía de perfeccionamiento en cirugía de columna mínimamente invasiva en el exterior.

Actualmente se desempeña como neurocirujano de planta en distintos centros de Buenos Aires y atiende en su consultorio particular. Participa activamente en congresos nacionales e internacionales y es autor de publicaciones científicas.

Su principal área de interés es la cirugía de tumores cerebrales, la patología de columna y el tratamiento del dolor, siempre con un enfoque cercano y humano hacia cada paciente y su familia.`,
  video: null,
  formacion: [
    { periodo: "2002 – 2008", titulo: "Médico", institucion: "Universidad de Buenos Aires" },
    { periodo: "2009 – 2014", titulo: "Residencia en Neurocirugía", institucion: "Hospital de alta complejidad, CABA" },
    { periodo: "2014 – 2015", titulo: "Jefe de Residentes de Neurocirugía", institucion: "Hospital de alta complejidad, CABA" },
    { periodo: "2016", titulo: "Fellowship en Cirugía de Base de Cráneo", institucion: "Centro de referencia internacional" },
    { periodo: "2018", titulo: "Perfeccionamiento en Cirugía de Columna Mínimamente Invasiva", institucion: "Centro de referencia internacional" },
  ],
  certificados: [
    { titulo: "Especialista en Neurocirugía", entidad: "Ministerio de Salud de la Nación", anio: "2014", imagen: null },
    { titulo: "Certificación en Neurocirugía", entidad: "Asociación Argentina de Neurocirugía", anio: "2015", imagen: null },
    { titulo: "Fellowship en Base de Cráneo", entidad: "Centro de referencia internacional", anio: "2016", imagen: null },
  ],
  lugares: [
    { nombre: "Consultorio particular", cargo: "Consultas y seguimiento", ciudad: "Recoleta, CABA", logo: null },
    { nombre: "Sanatorio de ejemplo", cargo: "Neurocirujano de planta", ciudad: "CABA", logo: null },
    { nombre: "Clínica de ejemplo", cargo: "Equipo de Neurocirugía", ciudad: "Zona Norte, GBA", logo: null },
  ],
  sociedades: [
    "Asociación Argentina de Neurocirugía",
    "Federación Latinoamericana de Sociedades de Neurocirugía",
    "World Federation of Neurosurgical Societies",
  ],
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
