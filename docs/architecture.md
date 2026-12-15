# Arquitectura del portafolio V5.1
Astro 6 genera HTML estático con TypeScript estricto, Tailwind 4 y Node.js 22.12 o posterior. `Layout.astro` comparte la navegación, el pie, la carga de fuentes y `SEOHead`. El layout de contenido selecciona la sección a partir del tipo de página y sus traducciones.

`src/lib/routes.ts` define las equivalencias de `/`, `/sobre-mi/`, `/proyectos/`, `/lab/`, `/servicios/`, `/contacto/` y `/en/`, `/en/about/`, `/en/projects/`, `/en/lab/`, `/en/services/`, `/en/contact/`. Las rutas por sección se generan con `getStaticPaths`. `src/data/` centraliza proyectos, servicios y laboratorio, y `src/i18n/` conserva los textos y metadatos por idioma. El selector de CV funciona con HTML nativo. Los scripts se limitan a los filtros de proyectos y la compatibilidad con los fragmentos históricos de la portada española.

`public/` se copia a `dist/` e incluye los CV aprobados, las fuentes licenciadas y los recursos editoriales. El mockup y las capturas legadas se guardan localmente. El artefacto incluye `404.html`, que el alojamiento debe servir con estado 404 para solicitudes inexistentes. [Migración de URLs](url-migration.md)

En el proyecto Vercel existente, Production usará `PORTFOLIO_SITE_URL=https://genesismorales.dev`. Preview conserva `noindex`. El proceso de build normaliza el origen y la configuración versionada define las redirecciones de rutas. El alojamiento controla los dominios y el paso a producción. [SEO y GEO](seo-geo.md) · [Despliegue y reversión](deployment.md)
