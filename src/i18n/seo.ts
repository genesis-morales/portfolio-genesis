import type { Locale, PageKey } from "../lib/routes";
import { profile } from "./ui";

interface SeoPageCopy {
  title: string;
  description: string;
}

interface SeoLocaleCopy {
  siteName: string;
  siteDescription: string;
  profession: string;
  socialImageAlt: string;
  pages: Record<PageKey, SeoPageCopy>;
}

const siteName = profile.name;
const siteDescription = {
  es: "Portafolio de Génesis Morales, desarrolladora de software en Costa Rica con enfoque en automatización, IA aplicada y calidad del software.",
  en: "Portfolio of Génesis Morales, a software developer in Costa Rica focused on automation, applied AI, and software quality.",
};

export const seoCopy = {
  es: {
    siteName,
    siteDescription: siteDescription.es,
    profession: "Desarrolladora de software",
    socialImageAlt: "Tarjeta editorial con el nombre Génesis Morales y el monograma gm.",
    pages: {
      home: {
        title: `${siteName} | Desarrollo de software e IA aplicada`,
        description: siteDescription.es,
      },
      about: {
        title: `Sobre mí y CV | ${siteName}`,
        description: "Conoce la trayectoria de Génesis Morales en software y automatización, su formación en Ingeniería Informática y su CV en español e inglés.",
      },
      projects: {
        title: `Proyectos de software | ${siteName}`,
        description: "Explora siete proyectos de software, desde un sistema hotelero y una API de foros hasta automatización de pruebas y un prototipo de agentes de IA.",
      },
      lab: {
        title: `The Lab · Agentes de IA y calidad del software | ${siteName}`,
        description: "Explora experimentos con agentes de IA y calidad del software, además de Moodle Guardian, un backend que detecta cambios en cursos de Moodle.",
      },
      services: {
        title: `Servicios de software freelance | ${siteName}`,
        description: "Desarrollo web, automatización de procesos, IA aplicada y pruebas de software para profesionales, emprendedores y pequeñas empresas.",
      },
      contact: {
        title: `Contacto | ${siteName}`,
        description: "Contacta a Génesis Morales para conversar sobre oportunidades profesionales, proyectos freelance o colaboraciones. Encuentra su correo, GitHub y LinkedIn.",
      },
    },
  },
  en: {
    siteName,
    siteDescription: siteDescription.en,
    profession: "Software Developer",
    socialImageAlt: "Editorial card featuring the name Génesis Morales and the gm. monogram.",
    pages: {
      home: {
        title: `${siteName} | Software Development & Applied AI`,
        description: siteDescription.en,
      },
      about: {
        title: `About & CV | ${siteName}`,
        description: "Explore Génesis Morales’s background in software and automation, her Computer Engineering studies, and her CV in English and Spanish.",
      },
      projects: {
        title: `Software Projects | ${siteName}`,
        description: "Explore seven software projects, from a hotel management system and a forum API to automated testing and an AI agent prototype.",
      },
      lab: {
        title: `The Lab · AI Agents & Software Quality | ${siteName}`,
        description: "Explore AI agent and software quality experiments, plus Moodle Guardian, a backend that detects changes in Moodle courses.",
      },
      services: {
        title: `Freelance Software Services | ${siteName}`,
        description: "Web development, process automation, applied AI, and software testing for professionals, entrepreneurs, and small businesses.",
      },
      contact: {
        title: `Contact | ${siteName}`,
        description: "Contact Génesis Morales about job opportunities, freelance projects, or collaborations. Find her email, GitHub, and LinkedIn.",
      },
    },
  },
} satisfies Record<Locale, SeoLocaleCopy>;
