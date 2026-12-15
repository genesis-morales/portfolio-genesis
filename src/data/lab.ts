import type { Locale } from "../lib/routes";
import type { ProjectStatus } from "./projects";

interface LabEntry {
  id: string;
  technologies?: readonly string[];
  repository?: string;
  status?: ProjectStatus;
  copy: Record<Locale, { title: string; description: string }>;
}

export const labEntries: readonly LabEntry[] = [
  {
    id: "ai-agents",
    technologies: ["Python", "LangGraph"],
    copy: {
      es: {
        title: "Agentes de IA",
        description: "Exploración de modelos de lenguaje y flujos de trabajo con agentes de IA.",
      },
      en: {
        title: "AI agents",
        description: "Exploring language models and workflows built around AI agents.",
      },
    },
  },
  {
    id: "moodle-guardian",
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Telegram", "Pytest"],
    repository: "https://github.com/genesis-morales/moodle-guardian-backend",
    status: "experimental",
    copy: {
      es: {
        title: "Moodle Guardian — Backend",
        description: "Backend en Python y FastAPI para detectar cambios en tareas y eventos de cursos de Moodle. Compara capturas de los datos del curso mediante revisiones programadas y gestiona avisos por Telegram. Usa arquitectura limpia y PostgreSQL.",
      },
      en: {
        title: "Moodle Guardian — Backend",
        description: "Python and FastAPI backend that detects changes to assignments and events in Moodle courses. It runs scheduled checks, compares snapshots of course data, and handles Telegram notifications. It uses clean architecture and PostgreSQL.",
      },
    },
  },
  {
    id: "software-quality",
    copy: {
      es: {
        title: "Calidad del software",
        description: "Pruebas y evaluación de sistemas inteligentes.",
      },
      en: {
        title: "Software quality",
        description: "Testing and evaluation of intelligent systems.",
      },
    },
  },
];
