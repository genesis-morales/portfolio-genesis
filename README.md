# Portafolio de Génesis Morales

Portafolio editorial bilingüe de desarrollo de software, automatización, IA aplicada y calidad del software. El rediseño V5.1 se prepara para el [dominio existente](https://genesismorales.dev/).

## Desarrollo local

Requiere Node.js 22.12 o posterior y npm. Instala con el lockfile y ejecuta el servidor de desarrollo.

```sh
npm ci
npm run dev
```

| Comando | Uso |
| --- | --- |
| `npm run check` | Comprueba componentes y archivos con Astro Check. |
| `npm run typecheck` | Valida TypeScript sin emitir archivos. |
| `npm run build` | Genera el sitio estático en `dist/`. |
| `npm run preview` | Sirve el build compilado para comprobar rutas, MIME y recursos. |

## Arquitectura y contenido

Astro genera doce páginas HTML con TypeScript estricto y estilos Tailwind CSS 4. El layout comparte navegación, pie y metadatos. Los filtros de proyectos y la compatibilidad con los fragmentos históricos son mejoras progresivas. El contenido, la navegación y las descargas de CV están disponibles sin JavaScript.

| Ubicación | Responsabilidad |
| --- | --- |
| `src/lib/routes.ts` y `src/pages/` | Equivalencias entre las seis secciones por idioma y generación de rutas estáticas. Español en `/` e inglés en `/en/`. |
| `src/i18n/` y `src/data/` | Textos ES/EN y metadatos, proyectos, laboratorio y servicios. |
| `src/components/` y `src/layouts/` | Interfaz, tarjetas, descargas y metadatos compartidos. |
| `src/styles/global.css` | Paleta de V5.1, estilos adaptables y fuentes locales. |
| `public/` | CV aprobados, licencias de fuentes, iconos, tarjeta social y portada original de DevCoach. |

Mantén sincronizados el mapa de rutas, sus traducciones y el sitemap al cambiar una sección. Actualiza los datos de proyectos en su fuente compartida y conserva los hechos, enlaces y recursos autorizados. Los mockups de referencia y los recursos históricos se guardan localmente.

## SEO, GEO y alojamiento

El origen de producción es `https://genesismorales.dev`. `PORTFOLIO_SITE_URL` se asigna al entorno **Production** del proyecto Vercel existente cuando se autorice la configuración. El build de producción valida el origen y genera canonical, hreflang, sitemap, robots, Open Graph y JSON-LD. Las compilaciones locales sin esa variable y las de **Preview** emiten `noindex`. [Guía SEO/GEO](docs/seo-geo.md) · [Procedimiento de despliegue](docs/deployment.md)

El marcado relaciona el perfil profesional con el sitio, los proyectos públicos y los servicios descritos. Las tecnologías, aportes y enlaces están disponibles en HTML para personas y rastreadores. [Migración de URLs](docs/url-migration.md)

`vercel.json` contiene las redirecciones de las variantes de ruta. El alojamiento debe servir `dist/404.html` con HTTP 404 en rutas inexistentes. Esa página ofrece recuperación en ambos idiomas.

## Accesibilidad y pruebas

La revisión toma WCAG 2.2 AA como objetivo. La interfaz incluye enlace de salto, foco visible, navegación por teclado, semántica de idioma, filtros con estado anunciado y descargas nativas. La matriz cubre doce rutas en Chromium, Firefox y WebKit, varios anchos, axe, zoom, contraste y Lighthouse. [Estrategia de pruebas](docs/testing-strategy.md) · [Resultados y límites](docs/build-log.md)

## Colaboración y lanzamiento

La persona que coordina reúne la revisión de arquitectura, contenido e internacionalización, frontend, SEO/GEO, DevOps y QA. Cada edición tiene un archivo responsable y QA revisa de forma independiente. El registro separa las pruebas ejecutadas de las que requieren un entorno publicado o un dispositivo real. [Plan de trabajo](docs/implementation-plan.md) · [Preparación del PR y checklist](docs/release-prep.md)
