import type { Locale } from "../lib/routes";

export const projectFilters = ["all", "engineering", "professional", "freelance", "product"] as const;

export type ProjectFilter = (typeof projectFilters)[number];
export type ProjectStatus = "experimental" | "inDevelopment" | "implemented";

interface ProjectCopy {
  title: string;
  problem: string;
  summary: string;
  contribution?: string;
}

export interface Project {
  id: string;
  category: Exclude<ProjectFilter, "all">;
  technologies: readonly string[];
  coverImage?: { src: string; width: number; height: number };
  repository?: string;
  status?: ProjectStatus;
  copy: Record<Locale, ProjectCopy>;
}

export const projects: readonly Project[] = [
  {
    id: "hmap",
    category: "engineering",
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL"],
    repository: "https://github.com/genesis-morales/hmap-management",
    status: "implemented",
    copy: {
      es: {
        title: "HMAP — Sistema de gestión hotelera",
        problem: "Coordinar la disponibilidad de habitaciones y las reservas entre huéspedes y recepción.",
        summary: "Aplicación de gestión hotelera con reservas en línea, control de ocupación y herramientas para recepción. Controla las reservas simultáneas para evitar solapamientos.",
        contribution: "Desarrollé la aplicación como proyecto final de Ingeniería Informática en la UNED.",
      },
      en: {
        title: "HMAP — Hotel Management System",
        problem: "Keep room availability and reservations coordinated between guests and front-desk staff.",
        summary: "Hotel management application with online reservations, occupancy tracking, and front-desk tools. It handles concurrent bookings to prevent overlapping reservations.",
        contribution: "I developed the application as my final Computer Engineering project at UNED.",
      },
    },
  },
  {
    id: "capca",
    category: "professional",
    technologies: ["Google Apps Script", "Google Workspace"],
    copy: {
      es: {
        title: "Centro de Operaciones CAPCA",
        problem: "Agilizar tareas manuales de los procesos operativos internos.",
        summary: "Herramientas internas y automatización de procesos para CAPCA con Google Apps Script y Google Workspace.",
        contribution: "Desarrollé herramientas y automatizaciones durante mi pasantía en CAPCA.",
      },
      en: {
        title: "CAPCA Operations Center",
        problem: "Streamline manual tasks in internal operations.",
        summary: "Internal tools and process automation for CAPCA built with Google Apps Script and Google Workspace.",
        contribution: "I developed tools and automations during my internship at CAPCA.",
      },
    },
  },
  {
    id: "devcoach",
    category: "engineering",
    technologies: ["Python", "FastAPI", "Gemini", "React"],
    coverImage: { src: "/projects/devcoach-ai.webp", width: 1200, height: 627 },
    repository: "https://github.com/Lunisa202/DevCoach-AI",
    status: "experimental",
    copy: {
      es: {
        title: "DevCoach AI",
        problem: "Dar retroalimentación técnica que parta del código real de quien está aprendiendo.",
        summary: "Proyecto colaborativo de hackathon que usa agentes de IA para analizar código de un repositorio y generar ejercicios y preguntas técnicas.",
        contribution: "Colaboré en el backend de IA.",
      },
      en: {
        title: "DevCoach AI",
        problem: "Give learners technical feedback based on the code they actually write.",
        summary: "A collaborative hackathon project that uses AI agents to analyze repository code and generate exercises and technical questions.",
        contribution: "I contributed to the AI backend.",
      },
    },
  },
  {
    id: "foro-hub",
    category: "engineering",
    technologies: ["Java", "Spring Boot", "JWT", "PostgreSQL"],
    repository: "https://github.com/genesis-morales/foro-hub",
    status: "implemented",
    copy: {
      es: {
        title: "Foro Hub API",
        problem: "Gestionar temas y respuestas en un foro con acceso autenticado.",
        summary: "API REST con autenticación JWT y almacenamiento de usuarios, temas y respuestas en PostgreSQL.",
        contribution: "Implementé componentes de servicio y persistencia para las respuestas del foro.",
      },
      en: {
        title: "Foro Hub API",
        problem: "Manage discussion topics and replies in a forum with authenticated access.",
        summary: "REST API with JWT authentication that stores users, topics, and replies in PostgreSQL.",
        contribution: "I implemented service and data storage components for forum replies.",
      },
    },
  },
  {
    id: "qa-automation",
    category: "engineering",
    technologies: ["Java", "Selenium WebDriver", "JUnit"],
    repository: "https://github.com/genesis-morales/qa-automation-project",
    status: "implemented",
    copy: {
      es: {
        title: "Automatización de pruebas QA",
        problem: "Verificar de forma repetible el registro y el inicio de sesión de una aplicación web.",
        summary: "Suite de pruebas funcionales de interfaz que aplica el patrón Page Object Model para separar las interacciones con las páginas de la lógica de prueba.",
        contribution: "Desarrollé la suite de pruebas automatizadas.",
      },
      en: {
        title: "QA Automation Project",
        problem: "Test a web application's registration and sign-in flows consistently.",
        summary: "Functional UI test suite using the Page Object Model to separate page interactions from test logic.",
        contribution: "I developed the automated test suite.",
      },
    },
  },
  {
    id: "robhs",
    category: "freelance",
    technologies: ["Astro", "React", "Tailwind CSS", "TypeScript"],
    repository: "https://github.com/genesis-morales/robhs-web",
    status: "implemented",
    copy: {
      es: {
        title: "ROBHS Web",
        problem: "Presentar los servicios de un profesor de música y facilitar el acceso a su agenda.",
        summary: "Sitio web para clases de música con información de servicios, agenda y preguntas frecuentes.",
        contribution: "Desarrollé el sitio web como proyecto freelance.",
      },
      en: {
        title: "ROBHS Web",
        problem: "Present a music teacher's services and make the schedule easy to find.",
        summary: "Music lessons website with service information, a scheduling section, and frequently asked questions.",
        contribution: "I developed the website as a freelance project.",
      },
    },
  },
  {
    id: "charly-tech-lab",
    category: "product",
    technologies: ["React", "Fastify", "PostgreSQL", "Prisma"],
    repository: "https://github.com/genesis-morales/charlytechlab-managment",
    status: "inDevelopment",
    copy: {
      es: {
        title: "Charly Tech Lab — Plataforma de gestión",
        problem: "Centralizar el seguimiento de clientes, órdenes e inventario de un negocio de servicios técnicos.",
        summary: "Plataforma que reúne clientes, órdenes de trabajo, inventario, finanzas, garantías y un sitio web público.",
        contribution: "Desarrollo la plataforma para Charly Tech Lab, el emprendimiento que fundé.",
      },
      en: {
        title: "Charly Tech Lab — Management Platform",
        problem: "Bring customer, work order, and inventory tracking into one place for a technical services business.",
        summary: "Platform that brings together customers, work orders, inventory, finances, warranties, and a public website.",
        contribution: "I develop the platform for Charly Tech Lab, the business I founded.",
      },
    },
  },
];

export const featuredProjects = projects.slice(0, 3);
