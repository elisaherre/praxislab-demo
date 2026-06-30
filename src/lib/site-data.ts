import type {
  AcademicItem,
  ContactDetail,
  Differentiator,
  FaqItem,
  NavLink,
  QuickStat,
  ServiceItem,
  TimelineEntry,
} from "@/types/site";

export const doctor = {
  name: "Dra. Sofía Martínez",
  specialty: "Anestesióloga certificada",
  tagline:
    "Atención anestésica personalizada para procedimientos quirúrgicos, priorizando la seguridad, el bienestar y una experiencia tranquila para cada paciente.",
  bio: "Soy la Dra. Sofía Martínez, médica especialista en Anestesiología con experiencia en hospitales públicos y privados. Mi práctica se enfoca en brindar una atención segura, humana y basada en evidencia durante todo el proceso perioperatorio.\n\nHe participado en procedimientos de distintas especialidades quirúrgicas, trabajando de manera coordinada con equipos multidisciplinarios para ofrecer la mejor atención posible.\n\nCreo que una comunicación clara y cercana con los pacientes es fundamental para generar confianza y resolver cualquier duda antes de una cirugía.",
  imageAlt:
    "Fotografía profesional de la Dra. Sofía Martínez, anestesióloga certificada.",
};

export const navigation: NavLink[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Servicios", href: "#servicios" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Preguntas frecuentes", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const quickStats: QuickStat[] = [
  { label: "Experiencia médica", value: "+8 años" },
  {
    label: "Certificación",
    value: "Especialista certificada en Anestesiología",
  },
  { label: "Atención", value: "Adultos y pacientes pediátricos" },
  {
    label: "Especialidad",
    value: "Anestesia general y regional",
  },
];

export const credentials = [
  "Médico Cirujano (Universidad Nacional)",
  "Especialidad en Anestesiología",
  "Cédula profesional: 12345678",
  "Cédula de especialidad: 87654321",
  "Certificación vigente",
];

export const services: ServiceItem[] = [
  {
    title: "Anestesia general",
    description:
      "Valoración y manejo anestésico para procedimientos quirúrgicos de distintas especialidades.",
    icon: "shield",
  },
  {
    title: "Anestesia regional",
    description:
      "Aplicación de bloqueos regionales para optimizar el control del dolor y favorecer una recuperación más cómoda.",
    icon: "activity",
  },
  {
    title: "Cirugía ambulatoria",
    description:
      "Atención anestésica para procedimientos de corta estancia con recuperación segura.",
    icon: "scale",
  },
  {
    title: "Paciente pediátrico",
    description:
      "Manejo anestésico especializado para niños y adolescentes.",
    icon: "baby",
  },
  {
    title: "Accesos vasculares guiados por ultrasonido",
    description:
      "Colocación precisa y segura de accesos vasculares utilizando ultrasonido.",
    icon: "hand-heart",
  },
  {
    title: "Pacientes de alto riesgo",
    description:
      "Evaluación y manejo anestésico en pacientes con condiciones médicas complejas.",
    icon: "briefcase-medical",
  },
];

export const experience: TimelineEntry[] = [
  {
    year: "2022 - Actualidad",
    institution: "Hospital Regional",
    description:
      "Atención anestésica en cirugía general, traumatología, ginecología y urología.",
  },
  {
    year: "2020 - 2022",
    institution: "Centro Médico Integral",
    description:
      "Participación en procedimientos de cirugía laparoscópica y cirugía ambulatoria.",
  },
  {
    year: "2018 - 2020",
    institution: "Hospital General",
    description:
      "Cobertura anestésica para diversas especialidades quirúrgicas.",
  },
  {
    year: "2015 - 2018",
    institution: "Residencia en Anestesiología",
    description:
      "Formación en anestesia general, regional y manejo perioperatorio.",
  },
];

export const differentiators: Differentiator[] = [
  {
    title: "Actualización médica continua",
    description:
      "Capacitación constante para ofrecer una atención basada en evidencia.",
    icon: "user-round",
  },
  {
    title: "Comunicación cercana",
    description:
      "Explicación clara de cada etapa del proceso anestésico.",
    icon: "shield-check",
  },
  {
    title: "Trabajo multidisciplinario",
    description:
      "Coordinación con cirujanos y personal de salud durante todo el procedimiento.",
    icon: "messages-square",
  },
  {
    title: "Experiencia hospitalaria",
    description:
      "Participación en procedimientos de diferentes niveles de complejidad.",
    icon: "monitor-up",
  },
  {
    title: "Atención para todas las edades",
    description:
      "Experiencia en pacientes adultos y pediátricos.",
    icon: "users-round",
  },
  {
    title: "Técnicas anestésicas modernas",
    description:
      "Uso de herramientas y procedimientos actuales para mejorar la recuperación.",
    icon: "graduation-cap",
  },
];

export const academic: AcademicItem[] = [
  {
    title: "Diplomado en Anestesia Regional",
    provider: "Instituto de Educación Médica",
    year: "2025",
  },
  {
    title: "Curso de Ultrasonido para Anestesia",
    provider: "Centro de Capacitación Médica",
    year: "2024",
  },
  {
    title: "Actualización en Manejo del Dolor",
    provider: "Colegio de Anestesiología",
    year: "2023",
  },
  {
    title: "Congreso Nacional de Anestesiología",
    provider: "Federación Médica",
    year: "2022",
  },
  {
    title: "Curso de Seguridad del Paciente",
    provider: "Hospital Regional",
    year: "2021",
  },
];

export const faq: FaqItem[] = [
  {
    question: "¿Es normal sentir nervios antes de una cirugía?",
    answer:
      "Sí. Durante la valoración preanestésica se resuelven todas las dudas y se explica el procedimiento para brindar mayor tranquilidad.",
  },
  {
    question: "¿Cuándo se realiza la valoración preanestésica?",
    answer:
      "Generalmente antes del procedimiento quirúrgico para conocer el estado de salud del paciente y planificar la anestesia adecuada.",
  },
  {
    question: "¿Qué tipos de anestesia existen?",
    answer:
      "Dependiendo de la cirugía, pueden utilizarse anestesia general, regional o sedación, siempre buscando la opción más segura para cada caso.",
  },
  {
    question: "¿Qué debo hacer antes de mi cirugía?",
    answer:
      "Se proporcionarán indicaciones específicas sobre ayuno, medicamentos y preparación previa de acuerdo con cada procedimiento.",
  },
];

export const contactDetails: ContactDetail[] = [
  {
    label: "Consultorio",
    value: "Mérida, Yucatán, México",
    href: "https://maps.google.com",
  },
  {
    label: "Teléfono",
    value: "55 1234 5678",
    href: "tel:+525512345678",
  },
  {
    label: "Correo",
    value: "contacto@dramartinez.com",
    href: "mailto:contacto@dramartinez.com",
  },
];

export const whatsappUrl =
  "https://wa.me/525512345678?text=Hola%20Dra.%20Sof%C3%ADa%20Mart%C3%ADnez,%20quisiera%20agendar%20una%20valoraci%C3%B3n.";
