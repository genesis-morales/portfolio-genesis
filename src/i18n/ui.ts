import type { ProjectFilter, ProjectStatus } from "../data/projects";
import type { Locale, PageKey } from "../lib/routes";

export const profile = {
  name: "Génesis Morales",
  country: "Costa Rica",
  email: "genesismoralesc1@gmail.com",
  github: "https://github.com/genesis-morales",
  linkedin: "https://www.linkedin.com/in/g%C3%A9nesismorales",
};

interface PageCopy {
  label: string;
  heading: string;
  accent: string;
  description: string;
}

interface LocaleCopy {
  navigationLabel: string;
  skipLink: string;
  languageName: string;
  languageSwitchLabel: string;
  specialty: string;
  exploreProjects: string;
  workTogether: string;
  aboutGoal: string;
  sendEmail: string;
  coverLabel: string;
  labHeading: string;
  home: {
    featuredLabel: string;
    featuredHeading: string;
    allProjects: string;
    labHeading: string;
    labDescription: string;
    visitLab: string;
  };
  about: {
    experience: string;
    heading: string;
    entries: readonly { title: string; description: string }[];
  };
  services: {
    ctaHeading: string;
    ctaDescription: string;
    requestQuote: string;
  };
  projects: {
    filters: Record<ProjectFilter, string>;
    filterLabel: string;
    resultSingular: string;
    resultPlural: string;
    problem: string;
    contribution: string;
    status: string;
    statuses: Record<ProjectStatus, string>;
    viewRepository: string;
  };
  cv: { download: string; chooseLanguage: string };
  pages: Record<PageKey, PageCopy>;
}

export const ui = {
  es: {
    navigationLabel: "Navegación principal",
    skipLink: "Saltar al contenido",
    languageName: "Español",
    languageSwitchLabel: "Cambiar a inglés",
    specialty: "Ingeniería de software · IA aplicada",
    exploreProjects: "Explorar proyectos",
    workTogether: "Trabajemos juntos",
    aboutGoal: "Mi objetivo es crecer en ingeniería de IA aplicada y construir productos tecnológicos propios.",
    sendEmail: "Enviar correo",
    coverLabel: "INGENIERÍA DE SOFTWARE · IA APLICADA",
    labHeading: "Áreas de exploración",
    home: {
      featuredLabel: "Proyectos destacados",
      featuredHeading: "De las ideas a la práctica.",
      allProjects: "Ver todos los proyectos",
      labHeading: "Siempre explorando.",
      labDescription: "Agentes de IA, automatización inteligente y calidad del software.",
      visitLab: "Visitar laboratorio",
    },
    about: {
      experience: "Durante mi pasantía en CAPCA desarrollé herramientas internas y automatizaciones para mejorar procesos operativos. También soy fundadora de Charly Tech Lab, un emprendimiento de reacondicionamiento y servicios técnicos informáticos. Complemento mi formación con estudios en Calidad del Software.",
      heading: "Trayectoria",
      entries: [
        { title: "CAPCA Investment", description: "Operaciones y tecnología · Agosto – diciembre de 2026" },
        { title: "Charly Tech Lab", description: "Fundadora · Emprendimiento tecnológico" },
        { title: "UNED", description: "Ingeniería Informática, graduación pendiente · Formación adicional en Calidad del Software" },
      ],
    },
    services: {
      ctaHeading: "Hablemos de tu proyecto.",
      ctaDescription: "Definimos necesidades, alcance y propuesta antes de comenzar.",
      requestQuote: "Solicitar cotización",
    },
    projects: {
      filters: {
        all: "Todos",
        engineering: "Ingeniería",
        professional: "Experiencia profesional",
        freelance: "Freelance",
        product: "Producto propio",
      },
      filterLabel: "Filtrar proyectos por categoría",
      resultSingular: "{count} proyecto visible",
      resultPlural: "{count} proyectos visibles",
      problem: "Problema",
      contribution: "Mi contribución",
      status: "Estado",
      statuses: {
        experimental: "Experimental",
        inDevelopment: "En desarrollo",
        implemented: "Implementación disponible",
      },
      viewRepository: "Ver repositorio",
    },
    cv: { download: "Descargar CV", chooseLanguage: "Elegir idioma del CV" },
    pages: {
      home: {
        label: "Inicio",
        heading: "Construyendo tecnología",
        accent: "con intención.",
        description: "Desarrollo soluciones de software y automatización para problemas reales, con un enfoque creciente en inteligencia artificial aplicada y calidad del software.",
      },
      about: {
        label: "Sobre mí",
        heading: "Más allá del",
        accent: "código.",
        description: "Soy desarrolladora de software con formación en Ingeniería Informática. Me gusta entender cómo funcionan las cosas y encontrar formas de mejorarlas.",
      },
      projects: {
        label: "Proyectos",
        heading: "Proyectos",
        accent: "destacados.",
        description: "Proyectos de ingeniería, experiencia profesional, freelance y producto propio.",
      },
      lab: {
        label: "Laboratorio",
        heading: "The",
        accent: "Lab.",
        description: "Un espacio para aprender, experimentar y documentar ideas. Exploro agentes de IA, automatización y la confiabilidad de los sistemas inteligentes.",
      },
      services: {
        label: "Servicios",
        heading: "Transformemos ideas",
        accent: "en soluciones.",
        description: "Colaboro con profesionales, emprendedores y pequeñas empresas para construir soluciones tecnológicas adaptadas a sus necesidades.",
      },
      contact: {
        label: "Contacto",
        heading: "Construyamos",
        accent: "algo.",
        description: "Abierta a oportunidades profesionales, proyectos freelance y colaboraciones.",
      },
    },
  },
  en: {
    navigationLabel: "Main navigation",
    skipLink: "Skip to content",
    languageName: "English",
    languageSwitchLabel: "Switch to Spanish",
    specialty: "Software Engineering · Applied AI",
    exploreProjects: "Explore my work",
    workTogether: "Work with me",
    aboutGoal: "My goal is to grow in applied AI engineering and build technology products of my own.",
    sendEmail: "Send email",
    coverLabel: "SOFTWARE ENGINEERING · APPLIED AI",
    labHeading: "Areas of exploration",
    home: {
      featuredLabel: "Selected work",
      featuredHeading: "From ideas to practice.",
      allProjects: "View all projects",
      labHeading: "Always exploring.",
      labDescription: "AI agents, intelligent automation, and software quality.",
      visitLab: "Visit the lab",
    },
    about: {
      experience: "During my internship at CAPCA, I developed internal tools and automations to improve operational processes. I also founded Charly Tech Lab, a computer refurbishment and technical services business. I complement my education with further studies in Software Quality.",
      heading: "Experience",
      entries: [
        { title: "CAPCA Investment", description: "Operations and technology · August–December 2026" },
        { title: "Charly Tech Lab", description: "Founder · Technology venture" },
        { title: "UNED", description: "Computer Engineering, graduation pending · Further studies in Software Quality" },
      ],
    },
    services: {
      ctaHeading: "Let’s discuss your project.",
      ctaDescription: "We define requirements, scope, and a proposal before starting.",
      requestQuote: "Request a quote",
    },
    projects: {
      filters: {
        all: "All",
        engineering: "Engineering",
        professional: "Professional experience",
        freelance: "Freelance",
        product: "Own product",
      },
      filterLabel: "Filter projects by category",
      resultSingular: "{count} project shown",
      resultPlural: "{count} projects shown",
      problem: "Problem",
      contribution: "My contribution",
      status: "Status",
      statuses: {
        experimental: "Experimental",
        inDevelopment: "In development",
        implemented: "Implementation available",
      },
      viewRepository: "View repository",
    },
    cv: { download: "Download CV", chooseLanguage: "Choose CV language" },
    pages: {
      home: {
        label: "Home",
        heading: "Building technology",
        accent: "with intention.",
        description: "I develop software and automation solutions for real-world problems, with a growing focus on applied AI and software quality.",
      },
      about: {
        label: "About",
        heading: "Beyond the",
        accent: "code.",
        description: "I am a software developer with a background in Computer Engineering. I enjoy understanding how things work and finding ways to improve them.",
      },
      projects: {
        label: "Work",
        heading: "Selected",
        accent: "work.",
        description: "Projects across engineering, professional experience, freelance work, and independent product development.",
      },
      lab: {
        label: "Lab",
        heading: "The",
        accent: "Lab.",
        description: "A space to learn, experiment, and document ideas. I explore AI agents, automation, and the reliability of intelligent systems.",
      },
      services: {
        label: "Services",
        heading: "Turning ideas into",
        accent: "solutions.",
        description: "I collaborate with professionals, entrepreneurs, and small businesses to build technology solutions tailored to their needs.",
      },
      contact: {
        label: "Contact",
        heading: "Let’s build",
        accent: "something.",
        description: "Open to professional opportunities, freelance projects, and collaborations.",
      },
    },
  },
} satisfies Record<Locale, LocaleCopy>;
