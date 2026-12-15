import type { Locale } from "../lib/routes";

interface Service {
  id: string;
  copy: Record<Locale, { title: string; description: string }>;
}

export const services: readonly Service[] = [
  {
    id: "software-development",
    copy: {
      es: {
        title: "Desarrollo web y software",
        description: "Sitios web, aplicaciones, APIs y herramientas internas.",
      },
      en: {
        title: "Web and software development",
        description: "Websites, applications, APIs, and internal tools.",
      },
    },
  },
  {
    id: "process-automation",
    copy: {
      es: {
        title: "Automatización de procesos",
        description: "Integraciones y flujos para reducir tareas manuales.",
      },
      en: {
        title: "Process automation",
        description: "Integrations and workflows to reduce manual tasks.",
      },
    },
  },
  {
    id: "applied-ai",
    copy: {
      es: {
        title: "IA aplicada",
        description: "Integración de modelos de lenguaje y asistentes inteligentes.",
      },
      en: {
        title: "Applied AI",
        description: "Integration of language models and intelligent assistants.",
      },
    },
  },
  {
    id: "software-quality",
    copy: {
      es: {
        title: "Calidad del software",
        description: "Pruebas funcionales y automatización de pruebas.",
      },
      en: {
        title: "Software quality",
        description: "Functional testing and test automation.",
      },
    },
  },
];
