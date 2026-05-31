/**
 * data.js – Capa de datos / CMS simulado
 */

"use strict";

/* ------------------------------------------------------------------
   SERVICIOS
   Endpoint equivalente: GET /api/v1/servicios
   ------------------------------------------------------------------ */
const SERVICIOS_DATA = [
  {
    id: "acompanamiento-preventivo",
    title: "Acompañamiento Preventivo",
    description:
      "Asesorías periódicas para prolongar la vida útil de tu negocio y aumentar su productividad antes de que los problemas aparezcan.",
    icon: "bi-shield-check",
    image: ""
  },
  {
    id: "acompanamiento-correctivo",
    title: "Acompañamiento Correctivo",
    description:
      "Resolución de dificultades y desafíos que afectan la gestión o el desarrollo de tu empresa con un equipo de expertos.",
    icon: "bi-tools",
    image: ""
  },
  {
    id: "gestion-administrativa",
    title: "Gestión Administrativa",
    description:
      "Diagnósticos, planes de mejora y seguimiento continuo en áreas clave: administración, finanzas y procesos de innovación.",
    icon: "bi-clipboard2-data",
    image: ""
  },
  {
    id: "marketing-digital",
    title: "Marketing Digital",
    description:
      "Estrategias de marketing digital, posicionamiento y presencia en línea para que más clientes conozcan tu empresa.",
    icon: "bi-megaphone",
    image: ""
  },
  {
    id: "innovacion",
    title: "Innovación y Tecnología",
    description:
      "Incorporación de herramientas digitales y optimización de procesos para mejorar la eficiencia y competitividad.",
    icon: "bi-lightbulb",
    image: ""
  },
  {
    id: "financiamiento",
    title: "Acceso a Financiamiento",
    description:
      "Vinculación con programas de financiamiento y apoyo para que tu negocio acceda a los recursos que necesita crecer.",
    icon: "bi-cash-coin",
    image: ""
  },
  {
    id: "networking",
    title: "Networking Empresarial",
    description:
      "Espacios de networking y articulación con instituciones públicas y privadas para ampliar tu red de contactos.",
    icon: "bi-people",
    image: ""
  },
  {
    id: "capacitaciones",
    title: "Talleres y Capacitaciones",
    description:
      "Talleres especializados en gestión empresarial, finanzas y habilidades directivas para ti y tu equipo.",
    icon: "bi-mortarboard",
    image: ""
  }
];

/* ------------------------------------------------------------------
   TESTIMONIOS
   Endpoint equivalente: GET /api/v1/testimonios
   ------------------------------------------------------------------ */
const TESTIMONIOS_DATA = [
  {
    id: 1,
    texto:
      "Gracias al Centro de Negocios Santiago logramos reorganizar nuestra empresa y aumentar ventas en un 40% en solo seis meses. El equipo es cercano y muy profesional.",
    autor: "María González",
    empresa: "Artesanías MG",
    cargo: "Fundadora",
    estrellas: 5
  },
  {
    id: 2,
    texto:
      "El acompañamiento en marketing digital transformó por completo la manera en que llegamos a nuestros clientes. Altamente recomendado para pymes que quieren crecer.",
    autor: "Carlos Rojas",
    empresa: "Café Independencia",
    cargo: "Propietario",
    estrellas: 5
  },
  {
    id: 3,
    texto:
      "Accedimos a financiamiento que nunca hubiéramos encontrado solos. SERCOTEC fue clave para que pudiéramos expandir nuestro taller y contratar más personal.",
    autor: "Valentina Muñoz",
    empresa: "Taller Muñoz e Hijos",
    cargo: "Gerenta General",
    estrellas: 5
  },
  {
    id: 4,
    texto:
      "Los talleres de gestión administrativa nos dieron herramientas concretas para ordenar las finanzas y planificar mejor. El equipo siempre respondió rápido.",
    autor: "Roberto Paredes",
    empresa: "Distribuidora RP",
    cargo: "Director",
    estrellas: 4
  }
];

/* ------------------------------------------------------------------
   FAQ
   Endpoint equivalente: GET /api/v1/faq
   ------------------------------------------------------------------ */
const FAQ_DATA = [
  {
    id: "faq-1",
    pregunta: "¿Quiénes pueden acceder a los servicios del Centro de Negocios Santiago?",
    respuesta:
      "Los servicios están dirigidos a micro, pequeñas y medianas empresas (mipymes) que operen en la Región Metropolitana. No es necesario tener RUT de empresa; también pueden postular emprendedores que estén iniciando su negocio."
  },
  {
    id: "faq-2",
    pregunta: "¿Los servicios del Centro tienen algún costo?",
    respuesta:
      "La mayoría de nuestros servicios son gratuitos o tienen un costo subsidiado por SERCOTEC. Consulta con nuestro equipo para conocer el detalle de cada programa según tu perfil de empresa."
  },
  {
    id: "faq-3",
    pregunta: "¿Cómo puedo solicitar una asesoría?",
    respuesta:
      "Puedes solicitar una asesoría completando el formulario de contacto en esta página, enviando un correo a centro.santiago@centrossercotec.cl o visitando directamente nuestra oficina en Manuel Rodríguez Sur 749, Santiago (Metro Toesca)."
  },
  {
    id: "faq-4",
    pregunta: "¿En qué áreas me pueden apoyar?",
    respuesta:
      "Ofrecemos apoyo en administración, finanzas, marketing digital, innovación, tecnología, procesos de mejora, acceso a financiamiento y vinculación con redes empresariales e institucionales."
  },
  {
    id: "faq-5",
    pregunta: "¿Cuánto dura el acompañamiento empresarial?",
    respuesta:
      "La duración varía según el programa y las necesidades de tu empresa. Los acompañamientos van desde sesiones puntuales de diagnóstico hasta programas de varios meses con seguimiento continuo."
  },
  {
    id: "faq-6",
    pregunta: "¿Tienen programas para negocios que acaban de comenzar?",
    respuesta:
      "Sí. Contamos con programas específicos para emprendedores en etapas tempranas que necesitan orientación para formalizar su negocio, elaborar un plan de negocios y acceder a los primeros apoyos."
  }
];

/* ------------------------------------------------------------------
   FUNCIONES DE FETCH (simulan llamadas a API REST)
   ------------------------------------------------------------------ */

/**
 * Retorna la lista de servicios.
 * @returns {Promise<Array>}
 */
function fetchServicios() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(SERVICIOS_DATA), 400);
  });
}

/**
 * Retorna la lista de testimonios.
 * @returns {Promise<Array>}
 */
function fetchTestimonios() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(TESTIMONIOS_DATA), 300);
  });
}

/**
 * Retorna las preguntas frecuentes.
 * @returns {Promise<Array>}
 */
function fetchFaq() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(FAQ_DATA), 350);
  });
}
