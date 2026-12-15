export const routes = {
  home: { es: "/", en: "/en/" },
  about: { es: "/sobre-mi/", en: "/en/about/" },
  projects: { es: "/proyectos/", en: "/en/projects/" },
  lab: { es: "/lab/", en: "/en/lab/" },
  services: { es: "/servicios/", en: "/en/services/" },
  contact: { es: "/contacto/", en: "/en/contact/" },
} as const;

export type PageKey = keyof typeof routes;
export type Locale = keyof (typeof routes)["home"];

export const pages = Object.keys(routes) as PageKey[];

export function sectionPaths(locale: Locale) {
  return pages
    .filter((page) => page !== "home")
    .map((page) => ({
      params: { section: routes[page][locale].split("/").at(-2)! },
      props: { page },
    }));
}
