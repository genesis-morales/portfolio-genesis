# SEO técnico y GEO

## Configuración del origen público

El origen de producción verificado es `https://genesismorales.dev`. Astro 6.1.5 lee `PORTFOLIO_SITE_URL` del entorno del proceso al evaluar `astro.config.mjs`. Para Vercel Production, el valor debe coincidir con ese origen, con barra final opcional. El build falla si la variable falta o apunta a otro origen. El validador rechaza rutas, credenciales, puertos, consultas, fragmentos, IP y nombres locales o reservados. Astro no carga automáticamente `.env` dentro de su archivo de configuración. [Variables de entorno en Astro 6](https://v6.docs.astro.build/en/guides/environment-variables/#in-the-astro-config-file)

| Modo | Salida |
| --- | --- |
| Vercel Preview o Development y desarrollo local sin variable | Doce títulos y descripciones, OG textual, favicons, `noindex` y `robots.txt` sin sitemap. Un `VERCEL_ENV` distinto de `production` desactiva el origen aunque el proceso herede la variable. El rastreador puede acceder al HTML para leer `noindex`. |
| Vercel Production con el origen definitivo o compilación local de comprobación con ese origen | Las doce páginas añaden canonical, hreflang, Open Graph, Twitter Cards y JSON-LD. `@astrojs/sitemap@3.7.3` genera `sitemap-index.xml` y `sitemap-0.xml`. El `robots.txt` estático referencia el índice. La 404 conserva `noindex` en ambos modos. |

El grafo y los metadatos que dependen de URLs absolutas se generan con `Astro.site`. Las alternativas HTML se resuelven desde el mapa de rutas, que conoce los slugs traducidos. `x-default` apunta al contenido equivalente en español de cada par. El sitemap enumera las doce canónicas y excluye el endpoint `robots.txt`. [Integración oficial de Astro](https://v6.docs.astro.build/en/guides/integrations-guide/sitemap/) · [Alternativas localizadas de Google](https://developers.google.com/search/docs/specialty/international/localized-versions#xdefault) · [Directiva noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## Matriz de las doce rutas

El canonical de cada fila se forma anteponiendo `https://genesismorales.dev` a su ruta. La columna de alternativas indica los destinos de `es`, `en` y `x-default`. Las doce filas usan la misma tarjeta editorial PNG de 1200 × 630 con texto alternativo localizado, OG `website` y Twitter `summary_large_image`. [Protocolo Open Graph](https://ogp.me/)

| Idioma | Ruta canónica | `es` y `x-default` | `en` | Título | Metadescripción | JSON-LD de página |
| --- | --- | --- | --- | --- | --- | --- |
| es | `/` | `/` | `/en/` | Génesis Morales \| Desarrollo de software e IA aplicada | Portafolio de Génesis Morales, desarrolladora de software en Costa Rica con enfoque en automatización, IA aplicada y calidad del software. | `WebPage` |
| en | `/en/` | `/` | `/en/` | Génesis Morales \| Software Development & Applied AI | Portfolio of Génesis Morales, a software developer in Costa Rica focused on automation, applied AI, and software quality. | `WebPage` |
| es | `/sobre-mi/` | `/sobre-mi/` | `/en/about/` | Sobre mí y CV \| Génesis Morales | Conoce la trayectoria de Génesis Morales en software y automatización, su formación en Ingeniería Informática y su CV en español e inglés. | `ProfilePage` |
| en | `/en/about/` | `/sobre-mi/` | `/en/about/` | About & CV \| Génesis Morales | Explore Génesis Morales’s background in software and automation, her Computer Engineering studies, and her CV in English and Spanish. | `ProfilePage` |
| es | `/proyectos/` | `/proyectos/` | `/en/projects/` | Proyectos de software \| Génesis Morales | Explora siete proyectos de software, desde un sistema hotelero y una API de foros hasta automatización de pruebas y un prototipo de agentes de IA. | `WebPage` |
| en | `/en/projects/` | `/proyectos/` | `/en/projects/` | Software Projects \| Génesis Morales | Explore seven software projects, from a hotel management system and a forum API to automated testing and an AI agent prototype. | `WebPage` |
| es | `/lab/` | `/lab/` | `/en/lab/` | The Lab · Agentes de IA y calidad del software \| Génesis Morales | Explora experimentos con agentes de IA y calidad del software, además de Moodle Guardian, un backend que detecta cambios en cursos de Moodle. | `WebPage` |
| en | `/en/lab/` | `/lab/` | `/en/lab/` | The Lab · AI Agents & Software Quality \| Génesis Morales | Explore AI agent and software quality experiments, plus Moodle Guardian, a backend that detects changes in Moodle courses. | `WebPage` |
| es | `/servicios/` | `/servicios/` | `/en/services/` | Servicios de software freelance \| Génesis Morales | Desarrollo web, automatización de procesos, IA aplicada y pruebas de software para profesionales, emprendedores y pequeñas empresas. | `WebPage` |
| en | `/en/services/` | `/servicios/` | `/en/services/` | Freelance Software Services \| Génesis Morales | Web development, process automation, applied AI, and software testing for professionals, entrepreneurs, and small businesses. | `WebPage` |
| es | `/contacto/` | `/contacto/` | `/en/contact/` | Contacto \| Génesis Morales | Contacta a Génesis Morales para conversar sobre oportunidades profesionales, proyectos freelance o colaboraciones. Encuentra su correo, GitHub y LinkedIn. | `WebPage` |
| en | `/en/contact/` | `/contacto/` | `/en/contact/` | Contact \| Génesis Morales | Contact Génesis Morales about job opportunities, freelance projects, or collaborations. Find her email, GitHub, and LinkedIn. | `WebPage` |

## Identidad, contenido y datos estructurados

- `Person` y `WebSite` tienen identificadores compartidos entre las traducciones. `sameAs` contiene el perfil GitHub y el LinkedIn confirmados en fase 2. El grafo mantiene el nombre y la profesión sin añadir datos privados ni credenciales.
- Sobre mí usa `ProfilePage` porque su tema principal es la persona titular del sitio. `mainEntity` apunta a `Person`. La etiqueta respalda la semántica de la página y su aparición con resultados enriquecidos depende de Google. [Definición en Schema.org](https://schema.org/ProfilePage) · [Directrices de Google](https://developers.google.com/search/docs/appearance/structured-data/profile-page#content-guidelines)
- Inicio referencia dos repositorios destacados, Proyectos seis y The Lab el repositorio de Moodle Guardian mediante `SoftwareSourceCode` y `codeRepository`. Los aportes verificados se representan con `contributor`. CAPCA se conserva como texto público autorizado, sin convertir las herramientas internas en un nodo de código público. Moodle Guardian mantiene su condición experimental. [SoftwareSourceCode](https://schema.org/SoftwareSourceCode)
- Servicios incluye cuatro nodos `Service` con Génesis Morales como proveedora. Sus nombres y descripciones proceden del texto visible. [Service](https://schema.org/Service)
- El HTML inicial conserva los encabezados, las explicaciones de problemas y soluciones, las tecnologías, las contribuciones y los enlaces públicos verificados. Se mantienen la identidad de Génesis Morales en Costa Rica, los servicios y la relación con los proyectos sin insertar texto artificial.

## Rastreadores y llms.txt

Se evaluó `llms.txt` y se pospuso. La propuesta sigue siendo experimental y Google documenta que sus funciones generativas de Search no usan esos archivos. La fase se apoya en contenido estático accesible, enlaces claros y datos estructurados coherentes. [Propuesta llms.txt](https://llmstxt.org/) · [Guía generativa de Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

La política de rastreo para entrenamiento queda pendiente de decisión. OpenAI documenta controles independientes para OAI-SearchBot y GPTBot. Google-Extended afecta determinados usos de entrenamiento y grounding fuera de Search. El sitio conserva la regla general de rastreo mientras se decide una política específica. [Rastreadores de OpenAI](https://developers.openai.com/api/docs/bots) · [Google-Extended](https://developers.google.com/crawling/docs/google-extended)

## Evidencia y condiciones para producción

- El build normal y la prueba configurada se compilaron por separado. La URL reservada del fixture quedó únicamente bajo `.astro/evidence/fase-3/site/`. La configuración normal rechazó esa entrada antes de crear una salida. Ambos builds sirvieron las doce páginas con HTTP 200.
- Se revisaron 12 canonical únicos, 36 alternativas de idioma, 12 grafos con el vocabulario Schema.org 30.1, Open Graph, Twitter Cards, favicons, tipos MIME y el XML con sus doce entradas. Se comprobó que el build sin variable carece de URLs ficticias y que los dos builds excluyen el retrato y las capturas legadas. [Vocabulario Schema.org 30.1](https://schema.org/version/30.1/)
- Astro Preview sirvió 35 variantes con y sin barra, con `index.html` o con parámetros. Todas emitieron el canonical correcto. En el alojamiento definitivo se deben verificar las redirecciones permanentes de las variantes de ruta y la respuesta 404. El canonical consolida la señal para los parámetros.
- Antes de publicar, establecer `PORTFOLIO_SITE_URL=https://genesismorales.dev` solo en el entorno de producción del alojamiento existente, cuando se autorice la modificación remota. Volver a comprobar las canónicas, la imagen social, sitemap, robots y las variantes HTTP sobre el dominio publicado. Revisar la política de rastreadores y solicitar autorización por separado para cambios en Search Console o Bing.
- La fase 4 conservó los metadatos, sitemap y robots. Astro Preview sirvió la nueva página bilingüe con HTTP 404 en rutas inexistentes de ambos idiomas. El [registro de fase 4](build-log.md#fase-4--calidad-accesibilidad-y-rendimiento--7-de-diciembre-de-2026) contiene las comprobaciones de tipos, los resultados de accesibilidad y Lighthouse, y el alcance de las pruebas. Los objetivos de Core Web Vitals siguen siendo LCP ≤2,5 s, INP ≤200 ms y CLS ≤0,1. Las métricas de campo requieren tráfico suficiente. La indexación, las citas y el posicionamiento no fueron probados.

## Revalidación del lanzamiento

- Se inspeccionaron los HTML de producción y Preview en 24 casos. El build de producción emite 12 canonical exactos, 36 alternativas recíprocas, 12 conjuntos Open Graph y Twitter Cards, 12 grafos JSON-LD y 12 URLs en el sitemap. El PNG social mide 1200 × 630. Las doce páginas indexables carecen de `noindex`, `localhost` y dominios de prueba. La 404 conserva `noindex` y está fuera del sitemap. [Matriz de comprobación local](../.astro/evidence/fase-5.1/seo/candidate-metadata.json)
- El build Preview se ejecutó con `VERCEL_ENV=preview` y el dominio real en la variable heredada. Las doce rutas conservan `noindex` y el HTML no incluye URL canónica absoluta del sitio. El build carece de sitemap y de grafos JSON-LD. En el alojamiento se debe verificar también `X-Robots-Tag`, las protecciones de acceso y la política de los recursos que se pueden indexar, como PDF. [Control de indexación en Vercel](https://vercel.com/docs/deployments/environments#are-vercel-preview-deployments-indexed-by-search-engines)
- Se comprobó que el HTML inicial mantiene nombre, profesión, secciones, proyectos, servicios y enlaces. Los 62 nodos de doce grafos pasan la comprobación de tipos y propiedades contra Schema.org 30.1. `Person` comparte identificador y perfiles verificados en ambos idiomas. `ProfilePage` enlaza a la persona, `SoftwareSourceCode` a los repositorios visibles y `Service` a la persona proveedora. El contenido aprobado permanece accesible sin JavaScript. [Vocabulario Schema.org 30.1](https://schema.org/version/30.1/)
- La revisión pública confirmó un sitio anterior de página única con URL duplicada `/index.html` y fragmentos de navegación. El mapa de continuidad, los estados HTTP y la actualización de las propiedades de búsqueda se encuentran en la [matriz de migración](url-migration.md).
