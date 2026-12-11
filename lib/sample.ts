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
    { tipo: "M.P.", numero: "5589" },
    { tipo: "M.E.", numero: "1414" },
  ],
  whatsapp: "5492996087915",
  telefono: null,
  email: null,
  instagram: null,
  linkedin: null,
  youtube: null,
};

export const sampleInicio: Inicio = {
  slides: [
    {
      imagen: { url: "/fotos/banner-1-quirofano-hd.jpg", alt: "El Dr. David Martínez operando con microscopio en el quirófano" },
      etiqueta: "Neurocirugía",
      titulo: "Dr. David Martínez",
      texto: "Diagnóstico preciso y tratamiento personalizado para cada paciente.",
      botonTexto: "Conocer especialidades",
      botonLink: "/especialidades",
    },
    {
      imagen: {
        url: "/fotos/banner-2-conferencia-hd.jpg",
        alt: "El Dr. David Martínez disertando en el 1st Congress of Yaşargil Microneurosurgery Academy, Estambul",
      },
      etiqueta: "Docencia",
      titulo: "Disertante internacional",
      texto: "Orador invitado en el congreso de la Yaşargil Microneurosurgery Academy, Estambul 2024.",
      botonTexto: "Conocer su trayectoria",
      botonLink: "/sobre-el-dr-martinez",
    },
    {
      imagen: { url: "/fotos/banner-3-microscopio-v3.jpg", alt: "El Dr. David Martínez operando con microscopio quirúrgico" },
      etiqueta: "Turnos",
      titulo: "Microcirugía de cerebro y columna",
      texto: "Consultas en Neuquén. Pedí tu turno por WhatsApp.",
      botonTexto: "Pedir turno",
      botonLink: "/contacto",
      textoDerecha: true,
    },
  ],
  introTitulo: "Neurocirugía de cerebro y columna en Neuquén",
  introTexto:
    "El Dr. David Martínez es médico neurocirujano egresado de la Universidad Nacional de Rosario, con fellowships en España y Brasil y formación continua en cirugía de columna y de base de cráneo. Atiende en la Clínica San Agustín de Neuquén.",
  estadisticas: [
    { numero: "+500", etiqueta: "Procedimientos en los últimos 3 años" },
    { numero: "3", etiqueta: "Fellowships internacionales" },
    { numero: "6", etiqueta: "Países de formación en el exterior" },
    { numero: "+4", etiqueta: "Congresos como disertante" },
  ],
  destacado: "30 años de experiencia",
  notas: [
    {
      titulo: "Neuquén realizó la primera cirugía de cerebro con una paciente despierta de la Patagonia",
      medio: "LM Neuquén",
      fecha: "Mayo 2020",
      resumen:
        "En la Clínica San Agustín se extirpó un tumor cerebral mientras la paciente permanecía despierta, una técnica que permite cuidar en tiempo real las zonas del habla y el movimiento. El Dr. David Martínez formó parte del equipo de neurocirugía.",
      link: "https://www.lmneuquen.com/video-neuquen-realizo-la-primera-cirugia-cerebro-una-paciente-despierta-la-patagonia-n706441",
      imagen: { url: "/fotos/dr-martinez-operando.jpg", alt: "El Dr. Martínez durante una cirugía" },
    },
  ],
  ctaTitulo: "¿Necesitás una consulta?",
  ctaTexto: "Escribinos por WhatsApp y te respondemos a la brevedad para coordinar tu turno.",
};

export const sampleSobreMi: SobreMi = {
  foto: { url: "/fotos/dr-martinez-operando.jpg", alt: "El Dr. David Martínez durante una cirugía" },
  fotoTrayectoria: { url: "/fotos/dr-martinez-retrato-v2.jpg", alt: "Retrato del Dr. David Martínez con ambo quirúrgico" },
  titulo: "Sobre el Dr. Martínez",
  resumen:
    "Soy médico neurocirujano, egresado de la Universidad Nacional de Rosario. Me formé en el Hospital de Emergencias Clemente Álvarez de Rosario y completé fellowships en España y Brasil. Actualmente atiendo en la Clínica San Agustín de Neuquén.",
  biografia: `Soy médico egresado de la Universidad Nacional de Rosario (UNR). Hice la residencia en Neurocirugía en el Hospital de Emergencias Clemente Álvarez de Rosario, donde también fui jefe e instructor de residentes.

Completé fellowships en el Hospital Príncipe de España (actual Hospital Universitario de Bellvitge) y en el Hospital Universitario Vall d'Hebron, en Barcelona, y en el Hospital SARAH de Brasilia. Además, hice cursos de perfeccionamiento en Estados Unidos (Las Vegas y Clínica Mayo de Jacksonville), España, Dinamarca, Portugal, Brasil y Chile, con foco en la cirugía de columna y de base de cráneo.

Mi experiencia profesional incluye el cargo de neurocirujano de planta a cargo del Servicio de Neurocirugía del Hospital Castro Rendón de Neuquén, y el trabajo en el Policlínico Neuquén, CEMIC, Clínica Pasteur, Clínica San Lucas, Policlínico Modelo, ADOS y Clínica Juan XXIII.

Fui disertante en congresos y jornadas en Argentina, Chile y Estambul (Turquía), entre ellos el 1st Congress of Yaşargil Microneurosurgery Academy (2024) y el Congreso Argentino de Neurocirugía (2024). Soy especialista en Neurocirugía con la certificación revalidada por el Ministerio de Salud de la Provincia del Neuquén y actualmente atiendo en la Clínica San Agustín de Neuquén.`,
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
    {
      periodo: "2019 · Curso de perfeccionamiento",
      titulo: "Skull Base and Aneurysms Rhoton Course: abordajes endoscópicos y microquirúrgicos",
      institucion: "Clínica Mayo, Jacksonville, EE. UU.",
    },
    {
      periodo: "2022 · Curso de perfeccionamiento",
      titulo: "Copenhagen Skull Base Course",
      institucion: "Universidad de Copenhague, Dinamarca",
    },
    {
      periodo: "2023 · Curso de perfeccionamiento",
      titulo: "AO Spine Masters: cirugía compleja de columna",
      institucion: "Madrid, España",
    },
    { periodo: "2025 · Congreso internacional", titulo: "Global Spine Congress", institucion: "Río de Janeiro, Brasil" },
    {
      periodo: "2025 · Curso de perfeccionamiento",
      titulo: "AO Spine Masters: columna cervical, controversias y complicaciones",
      institucion: "Buenos Aires, Argentina",
    },
    {
      periodo: "2026 · Curso de perfeccionamiento",
      titulo: "AO Spine Masters: trauma de columna",
      institucion: "Santiago de Chile, Chile",
    },
    { periodo: "Curso de perfeccionamiento", titulo: "Cursos en laboratorio", institucion: "Las Vegas, EE. UU." },
    { periodo: "Curso de perfeccionamiento", titulo: "Universidad de Madrid", institucion: "España" },
    { periodo: "Curso de perfeccionamiento", titulo: "Universidad de Lisboa", institucion: "Portugal" },
  ],
  congresos: [
    {
      anio: "2026",
      evento: "IFNE + GLEN International Congress of Endoscopic and Minimally Invasive Neurosurgery",
      lugar: "Buenos Aires, Argentina",
      detalle: "Orador.",
    },
    {
      anio: "2024",
      evento: "1st Congress of Yaşargil Microneurosurgery Academy",
      lugar: "Estambul, Turquía",
      detalle: "Orador invitado en el congreso inaugural de la academia.",
    },
    {
      anio: "2024",
      evento: "49° Congreso Argentino de Neurocirugía",
      lugar: "Buenos Aires, Argentina",
      detalle:
        "Disertante en las mesas de columna sobre «Chiari 1 e inestabilidad C1-C2» y «Tumores extramedulares espinales: abordajes quirúrgicos», y en el Seminario Avanzado AO Spine sobre patología occípito-cervical.",
    },
    {
      anio: "2022",
      evento: "IX Congreso Latinoamericano de Neurocirugía Pediátrica (CLANPED)",
      lugar: null,
      detalle: "Panelista.",
    },
  ],
  certificados: [
    {
      titulo: "Disertante en el Congreso Internacional de Neuroendoscopía y Neurocirugía Mínimamente Invasiva",
      entidad: "IFNE + GLEN · Buenos Aires",
      anio: "2026",
      imagen: { url: "/fotos/certificado-ifne-glen-2026.jpg", alt: "Certificado de participación como disertante en el congreso IFNE + GLEN 2026" },
    },
    {
      titulo: "AO Spine Masters Course: Fixing the unfixable, expert challenges in spinal trauma",
      entidad: "AO Spine · Santiago de Chile",
      anio: "2026",
      imagen: { url: "/fotos/certificado-ao-spine-chile-2026.jpg", alt: "Certificado del AO Spine Masters Course en Santiago de Chile, 2026" },
    },
    {
      titulo: "Miembro del Grupo Latinoamericano de Estudios en Neuroendoscopía",
      entidad: "GLEN · Buenos Aires",
      anio: "2026",
      imagen: { url: "/fotos/certificado-glen-membresia-2026.jpg", alt: "Certificado de membresía del GLEN, 2026" },
    },
    {
      titulo: "1st Congress of Yaşargil Microneurosurgery Academy",
      entidad: "Yaşargil Microneurosurgery Academy · Estambul, Turquía",
      anio: "2024",
      imagen: { url: "/fotos/certificado-yasargil-estambul-2024.jpg", alt: "Certificado del 1st Congress of Yaşargil Microneurosurgery Academy, Estambul 2024" },
    },
    {
      titulo: "Disertante en el 49° Congreso Argentino de Neurocirugía: tumores extramedulares espinales",
      entidad: "Asociación Argentina de Neurocirugía · Buenos Aires",
      anio: "2024",
      imagen: { url: "/fotos/certificado-congreso-argentino-neurocirugia-2024.jpg", alt: "Certificado de disertante en el 49° Congreso Argentino de Neurocirugía, 2024" },
    },
    {
      titulo: "AO Spine Pan Iberian Masters Level Specimen Course: Complex Spine Surgery",
      entidad: "AO Spine · Madrid, España",
      anio: "2023",
      imagen: { url: "/fotos/certificado-ao-spine-madrid-2023.jpg", alt: "Certificado del AO Spine Pan Iberian Masters Level Specimen Course, Madrid 2023" },
    },
    {
      titulo: "Copenhagen Skull Base Course",
      entidad: "Copenhagen NeuroSurgery · Copenhague, Dinamarca",
      anio: "2022",
      imagen: { url: "/fotos/certificado-copenhagen-skull-base-2022.jpg", alt: "Certificado de asistencia al Copenhagen Skull Base Course 2022" },
    },
    {
      titulo: "XXIII Congreso de la Sociedad Argentina de Patología de Columna Vertebral",
      entidad: "SAPCV · Buenos Aires",
      anio: "2022",
      imagen: { url: "/fotos/certificado-sapcv-columna-2022.jpg", alt: "Certificado del XXIII Congreso de la Sociedad Argentina de Patología de Columna Vertebral, 2022" },
    },
    {
      titulo: "Skull Base and Aneurysms Rhoton Course: Microsurgical Approaches",
      entidad: "Mayo Clinic · Jacksonville, Estados Unidos",
      anio: "2019",
      imagen: { url: "/fotos/certificado-mayo-clinic-rhoton-2019.jpg", alt: "Constancia de asistencia al Rhoton Course de Mayo Clinic, 2019" },
    },
  ],
  lugares: [
    { nombre: "Clínica San Agustín", cargo: null, ciudad: "Neuquén", direccion: "Tte. Candelaria 45, Neuquén", logo: null },
  ],
  sociedades: ["Grupo Latinoamericano de Estudios en Neuroendoscopía (GLEN)"],
};

export const sampleEspecialidades: Especialidades = {
  intro:
    "Estas son las patologías que el Dr. Martínez trata con más frecuencia en su práctica quirúrgica, de cerebro y de columna.",
  items: [
    {
      nombre: "Columna vertebral",
      descripcion:
        "Cirugía de la columna cervical, dorsal y lumbar: hernias de disco, estrechez del canal, inestabilidad y fracturas, incluidas las artrodesis (fijaciones) y sus revisiones.",
      imagen: { url: "/fotos/especialidad-columna.jpg", alt: "Radiografía de perfil de la columna cervical" },
      patologias: [
        "Hernia de disco cervical y lumbar",
        "Canal lumbar estrecho",
        "Artrodesis y fijación de columna",
        "Fracturas de columna y de odontoides",
        "Infecciones de columna (discitis)",
        "Bloqueos facetarios para el dolor",
      ],
    },
    {
      nombre: "Tumores cerebrales",
      descripcion: "Cirugía de tumores del cerebro, de la fosa posterior y de la base del cráneo.",
      imagen: { url: "/fotos/especialidad-tumores-cerebrales-v3.jpg", alt: "Resonancias magnéticas de cerebro con tumores en distintas secuencias" },
      patologias: [
        "Tumores cerebrales y metástasis",
        "Tumores de fosa posterior y del ángulo pontocerebeloso",
        "Tumores intraventriculares",
        "Tumores de hipófisis",
        "Tumores de calota (hueso del cráneo)",
      ],
    },
    {
      nombre: "Tumores de la médula espinal",
      descripcion: "Cirugía de los tumores que crecen dentro o alrededor de la médula espinal y en la columna.",
      imagen: { url: "/fotos/especialidad-tumores-medula.jpg", alt: "Resonancia magnética de columna lumbar con un tumor de la médula espinal" },
      patologias: ["Tumores medulares", "Tumores extramedulares espinales", "Metástasis en la columna"],
    },
    {
      nombre: "Malformación de Chiari y unión cráneo-cervical",
      descripcion: "Tratamiento quirúrgico de la zona donde el cráneo se une con la columna cervical.",
      imagen: { url: "/fotos/especialidad-chiari.jpg", alt: "Resonancia magnética de la unión cráneo-cervical y la médula cervical" },
      patologias: [
        "Síndrome de Chiari (descompresión de fosa posterior)",
        "Inestabilidad C1-C2",
        "Invaginación basilar",
      ],
    },
    {
      nombre: "Base de cráneo y fístulas de líquido cefalorraquídeo",
      descripcion: "Reparación de pérdidas de líquido cefalorraquídeo y reconstrucción de la base del cráneo.",
      imagen: { url: "/fotos/especialidad-base-craneo.jpg", alt: "Tomografía coronal de la base de cráneo y los senos paranasales" },
      patologias: [
        "Fístulas de líquido cefalorraquídeo",
        "Reconstrucción de la base de cráneo anterior",
        "Tumores de base de cráneo",
      ],
    },
    {
      nombre: "Neuralgia del trigémino y hemiespasmo facial",
      descripcion: "Cirugía para el dolor facial intenso y los espasmos involuntarios de la cara.",
      imagen: { url: "/fotos/especialidad-trigemino.jpg", alt: "Ilustración anatómica del nervio trigémino y sus ramas en la cara" },
      patologias: ["Neuralgia del trigémino", "Hemiespasmo facial"],
    },
    {
      nombre: "Hidrocefalia y otras patologías cerebrales",
      descripcion: "Tratamiento de la acumulación de líquido en el cerebro y de otras lesiones que requieren cirugía.",
      imagen: { url: "/fotos/especialidad-hidrocefalia.jpg", alt: "Tomografía de cerebro con ventrículos dilatados por hidrocefalia" },
      patologias: [
        "Hidrocefalia (válvulas y drenajes)",
        "Cavernomas",
        "Quistes aracnoideos",
        "Hematomas subdurales",
        "Craneoplastia",
      ],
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
        "Depende del tipo de cirugía. Con técnicas mínimamente invasivas en cirugías de columna, recibís el alta en 48 horas.",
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
    "Para turnos, escribinos por WhatsApp o dejanos tu consulta en el formulario.",
  sedes: [
    {
      nombre: "Clínica San Agustín",
      direccion: "Tte. Candelaria 45, Neuquén",
      horarios: null,
      telefono: null,
      mapaUrl: "https://maps.google.com/?q=Teniente+Candelaria+45,+Neuquén",
    },
  ],
};
