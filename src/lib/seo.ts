import { labEntries } from "../data/lab";
import { featuredProjects, projects } from "../data/projects";
import { services } from "../data/services";
import { seoCopy } from "../i18n/seo";
import { profile } from "../i18n/ui";
import { routes, type Locale, type PageKey } from "./routes";

export function serializeStructuredData(site: URL, locale: Locale, page: PageKey): string {
  const copy = seoCopy[locale];
  const { title, description } = copy.pages[page];
  const canonical = new URL(routes[page][locale], site).href;
  const home = new URL(routes.home.es, site).href;
  const about = new URL(routes.about.es, site).href;
  const projectPage = new URL(routes.projects.es, site).href;
  const labPage = new URL(routes.lab.es, site).href;
  const servicePage = new URL(routes.services.es, site).href;
  const personId = `${home}#person`;
  const websiteId = `${home}#website`;
  const personReference = { "@id": personId };

  const person = {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    jobTitle: copy.profession,
    url: about,
    sameAs: [...new Set([profile.github, profile.linkedin])],
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    name: copy.siteName,
    description: copy.siteDescription,
    url: home,
    inLanguage: ["es", "en"],
    publisher: personReference,
  };

  const visibleProjects = page === "projects" ? projects : page === "home" ? featuredProjects : [];
  const projectNodes = visibleProjects.flatMap((project) => {
    if (!project.repository) return [];
    const projectCopy = project.copy[locale];
    return [{
      "@type": "SoftwareSourceCode",
      "@id": `${projectPage}#project-${project.id}`,
      name: projectCopy.title,
      description: projectCopy.summary,
      codeRepository: project.repository,
      ...(projectCopy.contribution && { contributor: personReference }),
    }];
  });

  const labNodes = page === "lab" ? labEntries.flatMap((entry) => {
    if (!entry.repository) return [];
    return [{
      "@type": "SoftwareSourceCode",
      "@id": `${labPage}#source-${entry.id}`,
      name: entry.copy[locale].title,
      description: entry.copy[locale].description,
      codeRepository: entry.repository,
    }];
  }) : [];
  const softwareNodes = [...projectNodes, ...labNodes];

  const serviceNodes = page === "services" ? services.map((service) => ({
    "@type": "Service",
    "@id": `${servicePage}#service-${service.id}`,
    name: service.copy[locale].title,
    description: service.copy[locale].description,
    provider: personReference,
  })) : [];

  const webPage = {
    "@type": page === "about" ? "ProfilePage" : "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": websiteId },
    ...(page === "about" ? { mainEntity: personReference } : { about: personReference }),
    ...(softwareNodes.length && { mentions: softwareNodes.map((node) => ({ "@id": node["@id"] })) }),
    ...(serviceNodes.length && { mainEntity: serviceNodes.map((node) => ({ "@id": node["@id"] })) }),
  };

  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [person, website, webPage, ...softwareNodes, ...serviceNodes],
  }).replaceAll("<", "\\u003c");
}
