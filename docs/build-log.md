# Registro de implementación

## Fase 1 — Fundación · 5 de diciembre de 2026

### Línea base anterior a la implementación

- Rama `feat/portfolio-v5` creada desde `master` en `3f4f13d`. Los archivos del kit ya estaban en el directorio de trabajo sin seguimiento en Git.
- Entorno: Windows, Node 22.18.0, npm 11.8.0, Astro 6.1.5, Tailwind 4.2.2. Se usaron las dependencias instaladas.
- El primer `npm.cmd run build` falló en el sandbox: esbuild recibió `Access is denied` al leer un directorio superior y reportó errores secundarios de resolución. Los archivos de los módulos reportados estaban presentes.
- El mismo comando, con permiso para esa ejecución y el código original intacto, terminó con código 0. Astro generó una página estática (`/index.html`) en `dist`.

### Implementación y revisión

- Architect validó un único mapa de rutas tipado, dos entradas de Inicio y otras diez páginas generadas con `getStaticPaths`, además de un layout común.
- SEO/GEO revisó antes de la implementación las equivalencias, la semántica y el HTML en cada idioma. Los datos de idioma y página quedan disponibles para los futuros canonical, hreflang de cabecera, sitemap y JSON-LD. El dominio de producción sigue pendiente.
- Frontend implementó el sistema editorial V5.1, las doce rutas, los enlaces recíprocos de idioma y el lema aprobado. Retiró el retrato, la columna reservada, el archivo `public/foto.jpeg`, Formspree y el campo de teléfono. Contacto usa correo y GitHub.
- QA revisó de forma independiente y en solo lectura el código y `dist`. Comprobó estructura, títulos, descripciones, enlaces, recursos y ausencia de los elementos retirados. No reportó bloqueantes.
- Se copiaron los WOFF2 latinos de Google Fonts sin conversión. Poppins v24 cubre 400, 500 y 600. Playfair Display v40 cubre 500. Ambos avisos originales OFL 1.1 están en `public/fonts/`. [Poppins 400](https://fonts.gstatic.com/s/poppins/v24/pxiEyp8kv8JHgFVrJJfecg.woff2), [Poppins 500](https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLGT9Z1xlFQ.woff2), [Poppins 600](https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2), [Playfair Display 500](https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vXDXbtM.woff2), [OFL Poppins](https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/OFL.txt), [OFL Playfair Display](https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/OFL.txt)

### Evidencia

| Comprobación | Resultado |
| --- | --- |
| `npm.cmd run build` final en sandbox | Código 0. Astro generó 12 páginas estáticas. |
| HTML y Astro Preview local | Las 12 rutas devuelven HTTP 200. Cada página tiene un H1, un `main`, título y descripción propios, `lang` y enlaces reales. El cambio de idioma conserva la sección en las 12 páginas. |
| Responsive en Chromium 151 | 48 combinaciones de ruta y ancho a 1440, 768, 390 y 320 px, con JavaScript deshabilitado, navegación visible y sin desbordamiento horizontal. Las fuentes locales cargaron. |
| Teclado y zoom | Tab y foco visible, salto a `main` y cambio ES/EN en ambos sentidos con Enter a 320 px. Chrome comprobó zoom de página al 200 % en las 12 rutas sin desbordamiento horizontal. |
| Privacidad | `dist` no contiene la foto, el placeholder, la columna reservada, formularios ni referencias a Formspree. Astro Preview devuelve HTTP 404 para `/foto.jpeg`. |
| CV ES/EN | Ambos PDF 1.7 conservan el contenido exacto del mockup en `public/cv/` y `dist/cv/`. Astro Preview los sirvió con HTTP 200 y `application/pdf` y la respuesta coincide byte a byte. |
| Capturas | La [galería local](../.astro/evidence/fase-1/index.html) compara el encabezado y el hero de Inicio con V5.1 en los cuatro anchos. Se observan diferencias pequeñas en la altura del encabezado y la separación de CTA en móvil. Incluye capturas de Sobre mí, foco y zoom, guardadas en `.astro/`, ruta de trabajo ignorada por Git. |
| Git y alcance | `git diff --check HEAD` y la revisión de espacios en el código nuevo y este registro terminaron sin errores. Las licencias conservan su formato original. Git avisó sobre la conversión LF/CRLF y el acceso al archivo ignore global. Se verificaron los SHA-256 de los 20 archivos preexistentes del kit. El índice está vacío y `master` conserva `3f4f13d`. |

### Archivos de fase 1

- Creados: `src/lib/routes.ts`, `src/i18n/ui.ts`, `src/components/layout/PortfolioPage.astro`, `src/pages/[section].astro`, `src/pages/en/[section].astro`, `src/pages/en/index.astro`, cuatro WOFF2 y dos licencias en `public/fonts/`, y este registro.
- Modificados: `src/layouts/Layout.astro`, `src/components/layout/{Nav,Footer}.astro`, `src/components/sections/{Hero,About,Contact}.astro`, `src/pages/index.astro` y `src/styles/global.css`.
- Eliminado: `public/foto.jpeg`.

### Pendientes por fase

- Fase 2, previa aprobación. Completar los textos ES/EN y la trayectoria, modelar los siete proyectos y sus filtros accesibles, extraer el banner original de DevCoach, desarrollar The Lab y Servicios, e integrar la descarga de CV por idioma. Verificar enlaces externos, LinkedIn, estado académico y recursos de CAPCA antes de una publicación.
- Fase 3. Completar y validar SEO/GEO con el dominio confirmado. La revisión actual cubre HTML rastreable local.
- Fase 4. Ejecutar la matriz integral de accesibilidad, tipos y rendimiento. `astro check` queda pendiente porque `@astrojs/check` y TypeScript no están instalados como herramientas locales. Esta fase no incluyó Lighthouse ni validación remota.

## Fase 2 — Contenido y funcionalidades · 7 de diciembre de 2026

### Alcance y resultados de los agentes

- Architect validó conservar las doce rutas y usar un modelo bilingüe compartido, una cuadrícula reutilizable, filtros progresivos y un selector CV nativo. Su intervención fue de solo lectura.
- Content e i18n centralizó los siete proyectos, tres entradas de laboratorio y cuatro servicios. Verificó contribuciones con el mockup, los CV aprobados y los repositorios públicos. Diferenció implementación disponible, experimentación y desarrollo en curso. El estado de producción de CAPCA queda sin declarar.
- Frontend completó las seis vistas en ambos idiomas y corrigió altura de encabezado y separación vertical de CTA móviles. Los siete proyectos vienen visibles en el HTML y los filtros se habilitan tras inicializar su script. Inicio reutiliza tres destacados. Inicio y Sobre mí descargan el CV activo y ofrecen ambos PDF mediante `details`.
- SEO/GEO revisó el HTML en solo lectura. Confirmó idioma, H1, jerarquía, títulos y descripciones propios, enlaces internos y relaciones explícitas entre proyectos, tecnologías y contribuciones. Moodle Guardian se presenta como experimental sin afirmar IA ni despliegue. CAPCA se limita a la pasantía, las herramientas internas y la automatización autorizadas.
- QA revisó de forma independiente el código, el HTML de `dist`, recursos y Git. Confirmó los pares de idiomas, siete y tres tarjetas, filtros progresivos, marcado de CV, integridad y privacidad. No encontró bloqueantes en la revisión estática.

### Recursos, enlaces y diferencias frente a V5.1

- El WebP original de DevCoach se extrajo sin conversión. Mide 1200 × 627, pesa 28 530 bytes y su SHA-256 es `c9d9017afe4d568af26ed457eac0fab2ef843dfae58ce4f08034d51c33bb4498`. Los CV ES y EN conservan el contenido binario exacto de V5.1.
- Se verificaron siete repositorios y el perfil GitHub con HTTP anónimo 200 y se confirmó la visibilidad pública de los repositorios. El slug `hmap-managment` redirige al destino canónico comprobado y actualizado. [HMAP](https://github.com/genesis-morales/hmap-management)
- LinkedIn devuelve HTTP 999 a la consulta anónima. La búsqueda conectada devolvió el mismo slug para el perfil de Costa Rica y el perfil GitHub público y ambos CV apuntan a la URL de V5.1. Se conservó esa URL. El `mailto` coincide con el mockup. [Perfil público de GitHub](https://github.com/genesis-morales)
- Se movieron las ocho capturas previas de `public/projects/` a `src/assets/legacy-projects/`. Algunas contienen nombres y correos cuyo origen no se pudo confirmar. Se comprobó que las ocho conservan los blobs originales de `master` y que quedan fuera de `dist`. En `dist/projects/` solo está DevCoach.
- Las tarjetas incorporan problema, aporte y estado verificables, por lo que son más extensas que en el mockup. Se localizaron etiquetas editoriales y se añadieron subrayados para distinguir enlaces. Sobre mí ocupa una sola columna por la excepción aprobada. CAPCA conserva únicamente tecnologías autorizadas y carece de enlace e imagen.

### Pruebas

| Comprobación | Resultado |
| --- | --- |
| Build final | `npm.cmd run build` terminó con código 0 y generó las 12 rutas estáticas. |
| Astro Preview | Las 12 rutas devuelven 200. El WebP y ambos PDF devuelven 200 con sus tipos MIME y bytes originales. La foto, las ocho capturas previas y el mockup dan 404. |
| Chromium 151, 1440/768/390/320 px | Pasaron 48 combinaciones de ruta y ancho con JavaScript deshabilitado, contenido visible, enlaces reales y sin desbordamiento horizontal. |
| Filtros y teclado | Pasaron 20 combinaciones de categoría, idioma y ancho en escritorio y móvil. Incluye foco visible, `aria-pressed`, recuento, tarjetas visibles y bordes de la última fila. También se ejercitaron el enlace de salto, el cambio de idioma y el historial atrás/adelante. |
| CV | Se descargaron 12 archivos con el teclado y JavaScript deshabilitado en Inicio y Sobre mí de ambos idiomas. Cuatro descargas del idioma activo y ocho alternativas coincidieron byte a byte con el original correspondiente. |
| Zoom | Probadas 12 rutas con zoom de página real al 200 % y sin desbordamiento horizontal. |
| Comparación visual | [Galería local](../.astro/evidence/fase-2/index.html) con 24 capturas de página completa. Incluye las seis páginas ES, V5.1 e implementación, en viewports de 1440 y 390 px. La galería permanece en la carpeta ignorada `.astro/`. |
| Git | Rama `feat/portfolio-v5`, `master` y `HEAD` en `3f4f13d` e índice vacío. `git diff --check HEAD` sin errores, con avisos de CRLF y de lectura del ignore global. |

### Archivos de fase 2

- Creados: `src/data/{projects,services,lab}.ts`, `src/components/CVDownload.astro`, `src/components/projects/{ProjectCard,ProjectGrid}.astro`, `src/components/sections/{Home,Lab}.astro` y `public/projects/devcoach-ai.webp`.
- Modificados: `src/i18n/ui.ts`, `src/components/layout/{PortfolioPage,Footer}.astro`, `src/components/sections/{Hero,About,Projects,Services,Contact}.astro`, `src/styles/global.css` y este registro.
- Movidos: `clients.jpg`, `dashboard.jpg`, `foro-hub.png`, `item.jpg`, `orders.jpg`, `products.jpg`, `profesor-musica.png` y `store.jpg` a `src/assets/legacy-projects/`.

### Pendientes

- La fase 3 requiere aprobación y confirmación del dominio. El mapa de rutas y el contenido compilado quedan como base para canonical, hreflang de cabecera, sitemap, robots.txt, Open Graph y JSON-LD.
- Siguen pendientes `astro check`, Lighthouse y la auditoría integral de accesibilidad. No se verificó indexación ni un entorno publicado. CAPCA conserva un alcance descriptivo y su estado de adopción queda pendiente de evidencia.

## Fase 3 — SEO técnico y GEO

### Implementación y revisión

- Architect validó el uso de `Astro.site`, el origen HTTPS validado en `PORTFOLIO_SITE_URL`, el sitemap condicional y el endpoint estático de robots. Se preservó el comportamiento de rutas de las fases anteriores.
- SEO/GEO especificó canonical y hreflang desde el mapa de rutas, un `x-default` por sección, perfiles verificados y tipos de esquema respaldados. Su auditoría del HTML y los sitemaps no encontró bloqueantes. Se documentó la decisión de posponer `llms.txt` y separar búsqueda de entrenamiento.
- Content e i18n preparó y contrastó doce títulos y doce descripciones únicos con el contenido aprobado en ambos idiomas. Frontend implementó `SEOHead` y el serializador del grafo, manteniendo el cuerpo HTML.
- QA revisó independientemente los dos builds en solo lectura. Verificó 25 entradas de origen inválidas o reservadas, 62 nodos y 324 valores estructurados contra los dominios y rangos de Schema.org 30.1, las URLs y los recursos. No encontró bloqueantes.
- La coordinación instaló la integración oficial `@astrojs/sitemap@3.7.3` para Astro 6.1.5. El diff del lockfile contiene solo adiciones de esa dependencia y su árbol. La tarjeta social original se generó a 1200 × 630 con Poppins, Playfair Display y la paleta V5.1. El monograma sustituye el favicon inicial en SVG e ICO de 16, 32 y 64 px.

### Comprobaciones

| Comprobación | Resultado |
| --- | --- |
| Build sin dominio | Falló en el sandbox durante la reoptimización de esbuild tras el cambio del lockfile, por lectura denegada de un directorio superior. El mismo comando con permiso temporal pasó y generó 12 páginas y `robots.txt`. |
| Build configurado aislado | Pasó con origen reservado exclusivo del fixture y salida en `.astro/evidence/fase-3/site/`, ignorada por Git. La configuración normal rechazó ese mismo valor sin generar salida. |
| SEO y GEO | 24 HTML revisados entre ambos builds. En el normal hay 12 metadatos únicos y `noindex`, sin sitemap, enlaces absolutos del sitio ni grafo. En el fixture hay 12 canonical autorreferenciales, 36 alternativas recíprocas, 12 juegos completos OG/Twitter, 12 grafos válidos y 12 entradas XML. |
| HTTP | Astro Preview devolvió 200 para las doce rutas de ambos builds y para los recursos comprobados con el MIME esperado. Las rutas de la foto, capturas legadas y una página inexistente devolvieron 404. El fixture sirvió el índice y el XML con HTTP 200. Las 35 variantes de ruta o consulta devolvieron 200 con el canonical correcto. |
| Regresión de fases 1 y 2 | Los 24 cuerpos HTML coinciden con los hashes de la fase 2. Las doce capturas de implementación en escritorio y móvil coinciden byte a byte con las anteriores. Se repitieron 48 combinaciones sin JS, 20 casos de filtro con teclado, navegación, historial y las 12 descargas nativas de CV con igualdad de bytes. |
| Privacidad y Git | `dist` no contiene la URL reservada, la foto, las ocho capturas legadas, Formspree ni un teléfono. `git diff --check HEAD` pasó con los avisos habituales de CRLF e ignore global. `master` y `HEAD` permanecen en `3f4f13d` con el índice vacío y rama activa `feat/portfolio-v5`. |

### Archivos y pendientes

- Creados: `src/components/SEOHead.astro`, `src/lib/seo.ts`, `src/i18n/seo.ts`, `src/pages/robots.txt.ts` y `public/og/portfolio.png`.
- Modificados: `astro.config.mjs`, `package.json`, `package-lock.json`, `src/layouts/Layout.astro`, `public/favicon.svg`, `public/favicon.ico`, `docs/seo-geo.md` y este registro.
- La [matriz de las doce rutas](seo-geo.md#matriz-de-las-doce-rutas) y las condiciones de producción están en la guía SEO/GEO. Pendientes el origen HTTPS autorizado, DNS, certificado y verificación de redirecciones y MIME en el alojamiento definitivo. El registro en motores de búsqueda y las reglas de entrenamiento requieren decisión posterior.
- Fase 4 propuesta tras aprobación. Revisar tipos, accesibilidad integral, navegadores, Lighthouse, rendimiento y respuesta 404. La fase 3 no verificó el dominio final, indexación, resultados enriquecidos ni un entorno público.

## Fase 4 — Calidad, accesibilidad y rendimiento · 7 de diciembre de 2026

### Línea base y correcciones

- Se guardaron ambos builds de fase 3 antes de editar la aplicación. Architect identificó 14 dependencias de plantilla sin consumidores y un artefacto React de 193 715 bytes que ninguna ruta solicitaba. Se retiraron la integración, las dependencias, los ajustes JSX y el código no utilizado. Se conservaron Astro 6.1.5, Tailwind 4.2.2 y el sitemap oficial 3.7.3.
- QA inicial detectó nombres accesibles que omitían los textos visibles `gm.` y `EN`/`ES`. Axe lo reprodujo en 24 de 24 combinaciones de ruta y ancho. Se incorporaron los textos visibles a sus nombres sin cambiar el destino de cada enlace.
- El selector nativo de CV podía ocultar por completo el foco de un enlace social en cuatro casos de Inicio ES/EN. El menú abierto pasa al flujo del documento y los controles siguen funcionando con JavaScript deshabilitado.
- Lighthouse atribuyó el CLS de 0,206 en Proyectos móvil a la carga de las fuentes. Se precargan los cuatro mismos WOFF2 de V5.1 con `font-display: swap`. Las 24 capturas comparadas en estado cerrado, doce rutas a 1440 y 390 px, son idénticas byte a byte.
- Frontend implementó esas correcciones y una 404 bilingüe con el layout común, enlaces a ambos inicios y navegación sin JavaScript. Astro Preview sirvió la 404 con el código HTTP correcto para rutas inexistentes ES y EN en los dos builds. La página de error tiene `noindex` y queda fuera del sitemap.
- El comprobador inicial se detuvo porque la versión reciente del transformador no exportaba funciones utilizables en este entorno. TypeScript 6 también quedaba fuera del rango de `tsconfck` de Astro 6.1.5. Se validó la combinación de Astro Check 0.9.10, servidor de lenguaje 2.16.14 y TypeScript 5.9.3. `npm run check` final pasó en 30 archivos con cero errores, advertencias y sugerencias. `npm run typecheck` y los dos builds de producción pasaron. La primera reoptimización de dependencias en Windows necesitó permiso de lectura para esbuild.

### Lighthouse móvil y escritorio

Lighthouse 12.8.2 con Chromium 151, en loopback sobre archivos compilados, con el perfil móvil predeterminado y el perfil de escritorio, ambos con throttling simulado. Se ejecutó una medición por combinación en Inicio y Proyectos para cada build y cada etapa. Accesibilidad y buenas prácticas puntuaron 100 en las 16 mediciones. SEO puntuó 63 sin dominio por `noindex` intencional y 100 en el fixture con origen aislado.

| Build | Ruta | Perfil | Rendimiento | LCP ms | CLS | TBT ms | Bytes transferidos |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sin dominio | Inicio | Móvil | 99 → 99 | 1513 → 1505 | 0,0450 → 0 | 0 → 110 | 70390 → 70957 |
| Sin dominio | Inicio | Escritorio | 100 → 100 | 352 → 346 | 0,0262 → 0 | 0 → 0 | 99090 → 99657 |
| Sin dominio | Proyectos | Móvil | 90 → 100 | 1434 → 1504 | 0,2060 → 0 | 0 → 86 | 103401 → 103968 |
| Sin dominio | Proyectos | Escritorio | 100 → 100 | 351 → 345 | 0,0592 → 0 | 0 → 0 | 103401 → 103968 |
| Fixture | Inicio | Móvil | 100 → 100 | 1355 → 1500 | 0,0457 → 0 | 0 → 13 | 73687 → 74254 |
| Fixture | Inicio | Escritorio | 100 → 100 | 352 → 346 | 0,0262 → 0 | 0 → 0 | 102387 → 102954 |
| Fixture | Proyectos | Móvil | 89 → 100 | 1581 → 1654 | 0,2060 → 0 | 0 → 0 | 108562 → 109129 |
| Fixture | Proyectos | Escritorio | 100 → 100 | 390 → 385 | 0,0592 → 0 | 0 → 0 | 108562 → 109129 |

Los cuatro WOFF2 suman 46 680 bytes, el banner WebP pesa 28 530 bytes y la tarjeta OG ocupa 33 515 bytes. La tarjeta social aparece como metadato y queda fuera de las peticiones del render normal. El aumento observado de TBT en algunas corridas móviles se registra tal como se midió. Las mediciones locales no representan INP ni métricas de campo. Se guardaron los [resúmenes antes](../.astro/evidence/fase-4/before/lighthouse/summary.json) y [después](../.astro/evidence/fase-4/after/lighthouse/summary.json).

### Accesibilidad, HTTP y regresión

- Axe 4.14.1 evaluó las doce rutas a 1440 y 320 px con reglas WCAG A/AA disponibles. Resultado de 24 incidencias antes a cero después. En Chromium se comprobó el orden completo del foco en las doce rutas, el salto a contenido y el foco visible. Los casos de CV muestreados pasaron de cuatro ocultamientos completos a cero.
- Se revisaron la jerarquía, el idioma, el árbol de accesibilidad, los nombres, el contraste de texto y controles (6,89:1 a 15,33:1), la preferencia de movimiento reducido y el reflujo a 320 px. El zoom real al 200 % en Chromium no produjo desbordamiento en las doce rutas ni la 404.
- Chromium 151 y WebKit 26.5 pasaron 48 combinaciones de ruta y ancho cada uno a 1440, 768, 390 y 320 px, diez casos de filtro cada uno, navegación bilingüe, historial y doce descargas exactas de CV por navegador. En las pruebas con JavaScript deshabilitado, las tarjetas siguieron visibles.
- Firefox 161.0.1 pasó las mismas 48 combinaciones, los diez filtros, la navegación e historial y las doce descargas antes y después. El controlador Juggler de Playwright falló antes de abrir una pestaña. La prueba se completó con el Firefox instalado mediante WebDriver BiDi. Una política temporal del servidor de pruebas bloqueó los scripts para verificar la mejora progresiva. Sus dos mensajes CSP eran esperados. El selector de CV se comprobó con teclado y puntero. El cierre del proceso emitió un aviso de permiso de Windows después de guardar la evidencia, con salida de prueba 0.
- Astro Preview sirvió las doce páginas de ambos builds con HTTP 200, recursos con sus tipos MIME y las rutas inexistentes con la nueva 404 bilingüe. Los ocho destinos GitHub respondieron HTTP 200. LinkedIn devolvió HTTP 999 a la consulta anónima y se conserva el perfil confirmado en la fase anterior.
- La comparación de las 24 cabeceras SEO/GEO, los enlaces y los recursos pasó. Se verificó que canonical, hreflang, JSON-LD, sitemap y robots conservan sus valores. La URL de prueba quedó en la salida aislada. Los dos builds carecen del retrato, teléfono, Formspree y capturas retiradas.
- Architect revisó de nuevo el diff, la conservación de la arquitectura y la exclusión de la 404 del sitemap. QA final cotejó ambos builds en solo lectura y verificó metadatos, recursos, accesibilidad estática y las 24 capturas idénticas. La matriz de teclado se repitió después de corregir el recuento de elementos de un `details` cerrado en el arnés.

### Archivos y límites

- Nuevo `src/pages/404.astro`. Modificados `src/layouts/Layout.astro`, `src/components/SEOHead.astro`, `src/components/layout/Nav.astro`, `src/i18n/ui.ts`, `src/styles/global.css`, `astro.config.mjs`, `tsconfig.json`, `package.json`, `package-lock.json`, `README.md`, `docs/seo-geo.md` y este registro.
- Retirados por falta de consumidores `components.json`, `src/lib/utils.ts` y `src/components/iconos/SocialIcons.astro`. El único script de interfaz sigue siendo la mejora progresiva de filtros.
- Evidencia local [404 en escritorio](../.astro/evidence/fase-4/after/browser/404-1440.png) y [404 en móvil](../.astro/evidence/fase-4/after/browser/404-390.png). La fase no incluyó sesiones con lectores de pantalla nativos ni comprobación del orden de lectura de los PDF. Los resultados de axe, teclado y árbol de accesibilidad aportan cobertura parcial de WCAG 2.2 AA.
- Para producción quedan el dominio HTTPS, DNS, las redirecciones y el estado HTTP 404 en el alojamiento definitivo, pruebas con lectores de pantalla nativos y métricas en condiciones reales. La publicación y la fase 5 requieren autorización expresa.
- Git conservó `feat/portfolio-v5`, `HEAD` y `master` en `3f4f13d` e índice vacío. `git diff --check HEAD` pasó con los avisos esperados de CRLF e ignore global. La evidencia y las herramientas de auditoría quedaron en `.astro/`, ignorada por Git.

### Revalidación del 10 de diciembre de 2026

- La rama `feat/portfolio-v5` ya contenía la implementación local y las evidencias del 7 de diciembre. Se compiló esa línea base en dos directorios aislados antes de ajustar `src/components/SEOHead.astro`. El título de la 404 ahora identifica el error en ambos idiomas. Astro Preview devuelve HTTP 404 para rutas inexistentes ES y EN y conserva `noindex`, ambos enlaces de regreso y el acceso al bloque inglés sin JavaScript. Frontend revisó la 404 contra V5.1.
- Astro Check pasó en 30 archivos con cero errores, avisos y sugerencias. TypeScript y ambos builds de producción pasaron. Architect verificó por build las 12 rutas HTTP 200, 11 recursos con MIME correcto y 11 casos HTTP 404. Los metadatos de las 24 páginas, las 36 alternativas de idioma, los 12 grafos JSON-LD y los 12 destinos del sitemap conservaron sus valores. Los ocho destinos GitHub respondieron HTTP 200. LinkedIn respondió HTTP 999 a la consulta anónima y la búsqueda conectada devolvió el perfil previamente confirmado.
- Chromium 151, Firefox 161.0.1 y WebKit 26.5 completaron 48 combinaciones de ruta y ancho, 10 filtros y 12 descargas de CV idénticas por motor. Las pruebas usaron 320, 390, 768 y 1440 px. No se detectaron avisos ni errores de consola de la aplicación. Firefox completó por separado ocho activaciones del selector con tabulación, Enter y Espacio. Los dos mensajes CSP de Firefox procedieron del bloqueo deliberado de scripts en el arnés.
- QA final independiente obtuvo cero violaciones automáticas en 24 pasadas de axe y revisó manualmente sus casos inconclusos. Comprobó 484 tabulaciones, 14 árboles de accesibilidad, 42 casos táctiles emulados, 74 estados de geometría y espaciado y 28 casos de zoom real al 200 % entre ambas etapas. Las 24 comparaciones de las rutas en la galería y las 26 capturas respecto al cierre del 7 de diciembre coinciden byte a byte.
- Los PDF conservan el contenido aprobado. El CV español declara `en-US` en sus catálogos, lo que puede activar la voz equivocada. Quedan pendientes corregir ese metadato con un PDF aprobado y probar el orden de lectura de los PDF y la navegación con lectores de pantalla nativos. A 320 px con espaciado personalizado se observó un recorte menor en algunas portadas tipográficas decorativas. Los títulos y tecnologías se pueden leer íntegros en el texto de las tarjetas.
- Las 16 mediciones finales de Lighthouse obtuvieron 99–100 en rendimiento, 100 en accesibilidad y buenas prácticas, y 100 en SEO para el fixture. El build sin dominio obtuvo 63 en SEO por el `noindex` intencional. LCP de 325 a 1581 ms y CLS 0 en el pase final. Un caso inicial de Proyectos móvil marcó 87 y CLS 0,206. En tres repeticiones registró 100 y CLS 0. Un diagnóstico separado con 450 ms de retardo artificial en las fuentes reprodujo CLS 0,118 a 412 px. [Comparativo Lighthouse](../.astro/evidence/fase-4/revalidacion-lighthouse/comparacion.md)
- Se compararon variantes adaptables de la portada DevCoach. Reducían la transferencia, con suavizado visible en letras pequeñas, por lo que se conservó el WebP aprobado. [Informe comparativo](../.astro/evidence/fase-4/revalidacion/informe.md) · [Galería visual](../.astro/evidence/fase-4/revalidacion/galeria.html)
- `master` y `HEAD` permanecen en `3f4f13d` con el índice vacío. El dominio definitivo, las métricas de campo y la validación sobre el alojamiento de producción quedan pendientes. La fase 5 espera aprobación expresa.

## Fase 5.1 — Preparación del lanzamiento y migración · 10 de diciembre de 2026

### Línea base del sitio publicado

- `https://genesismorales.dev/` sirve la versión anterior en Vercel. El dominio raíz tiene un certificado TLS válido de Let's Encrypt y redirige HTTP a HTTPS con 308. El alias público `portfolio-genesis-delta.vercel.app` da 307 al origen principal. `www` no resuelve. GitHub registra un despliegue Production exitoso de `vercel[bot]` en `3f4f13d`, el SHA actual de `master`. La rama Production, el despliegue Current, los permisos y las variables requieren confirmación en el panel autenticado. [Auditoría de dominio y alojamiento](deployment.md)
- `/` y `/index.html` devuelven HTTP 200 con el mismo HTML. La portada publica cinco fragmentos históricos. Tiene título y descripción y carece de canonical, hreflang, Open Graph, Twitter Cards y JSON-LD. `robots.txt`, los sitemaps y las once rutas nuevas responden 404 en el sitio vigente. La revisión pública encontró enlaces entrantes al dominio raíz. La recopilación de backlinks y métricas de búsqueda de las propiedades autenticadas queda pendiente. [Línea base y matriz de migración](url-migration.md)
- Lighthouse 12.8.2 con Chromium 151 obtuvo 96/88/100/100 en móvil y 99/88/100/100 en escritorio, en el orden rendimiento, accesibilidad, buenas prácticas y SEO. LCP de 2269/660 ms, CLS de 0/0,043 y transferencia de 1 314 812/1 512 126 B respectivamente. Se trata de una medición de laboratorio por perfil en el sitio público anterior. [Informe de Lighthouse público](../.astro/evidence/fase-5.1/devops/lighthouse-publico/summary.json)

### Preparación local y comprobaciones

- `astro.config.mjs` exige `PORTFOLIO_SITE_URL=https://genesismorales.dev` para Vercel Production. La compilación se detiene si el origen falta o es distinto. Preview y Development conservan `noindex`, incluso con la variable heredada. `vercel.json` define 308 para doce variantes `index.html` y normaliza las rutas con barra. La portada española conserva `#home` de forma nativa y traduce los otros cuatro fragmentos públicos a sus rutas preservando consultas. Las demás URLs inexistentes mantienen el documento 404 como destino final.
- Pasaron Astro Check con cero diagnósticos en 30 archivos, TypeScript y el build local. También se compilaron Production con el dominio real y Preview con la variable heredada en salidas separadas. QA confirmó cuatro rechazos antes de generar HTML para Production sin origen, con host reservado, con `www` y con HTTP. [Pruebas negativas](../.astro/evidence/fase-5.1/qa/production-negative-builds.json)
- SEO/GEO verificó 24 HTML en ambos builds, 12 canonical, 36 alternativas, 12 grafos con 62 nodos y 12 entradas canónicas de sitemap. Validó Open Graph, Twitter Cards, robots, las relaciones de identidad y servicios y la correspondencia con el contenido disponible sin JavaScript. Los ocho enlaces GitHub devolvieron HTTP 200. El perfil público GitHub y una búsqueda conectada corroboraron el slug LinkedIn de V5. [Guía SEO/GEO](seo-geo.md) · [Evidencia local de metadatos](../.astro/evidence/fase-5.1/seo/candidate-metadata.json)
- Architect revisó la arquitectura, el contenido de los CV y su estructura. Ambos PDF carecen de teléfono y de adjuntos ajenos a Content Credentials. El orden de las etiquetas coincide con el orden geométrico de los 39 bloques en español y los 37 en inglés. El CV ES declara `en-US`. Cambiar el catálogo invalidó el hash de contenido C2PA en una prueba en memoria. Se conservan los binarios y se deja pendiente una reexportación etiquetada con credenciales verificables, además de la lectura con tecnología de asistencia. [Evidencia local de CV](../.astro/evidence/fase-5.1/architect/cv-structure.json)
- El diseño y el banner DevCoach se conservaron. La prueba de Proyectos móvil de fase 4 con 450 ms de retardo artificial en fuentes reprodujo CLS de 0,118. El checklist incluye repetir el ensayo en Preview. [Evidencia local de CLS](../.astro/evidence/fase-4/revalidacion-lighthouse/diagnose-cls.json)
- QA independiente comprobó ambos builds en Chromium y WebKit. Pasaron 48 casos de fragmentos históricos y otras 48 secuencias de historial, 16 accesos desde el menú sin JavaScript, 24 descargas exactas de CV y ocho casos de filtros, con cero errores inesperados de consola. La 404, las fuentes y el banner coinciden con fase 4. En el WebKit de pruebas, Tab empezó en el selector de CV tanto en fase 4 como en 5.1. Al enfocar el enlace de salto y pulsar Enter, el navegador movió el foco a `main` en ambos builds. La secuencia táctil y de teclado de Safari se comprobará en el dispositivo físico. [Regresión de candidato](../.astro/evidence/fase-5.1/qa/candidate-regression.json) · [Comparación de foco de WebKit](../.astro/evidence/fase-5.1/qa/webkit-focus-comparison.json)

### Archivos y decisiones de lanzamiento

- Código y configuración preparados en `astro.config.mjs`, `vercel.json`, `src/pages/index.astro`, `src/components/sections/Hero.astro` y `.gitignore`. Se actualizaron el README, arquitectura, estrategia SEO/GEO y plan de fases. Las guías nuevas incluyen despliegue y reversión, migración de URLs y preparación del PR.
- Las exclusiones de Git protegen las copias de capturas históricas, el mockup con CV incrustados, las evidencias y las variables locales. El plan prevé incluir las eliminaciones de archivos rastreados del sitio anterior. Los objetos anteriores siguen en el historial público. [Privacidad, commits, PR y checklist](release-prep.md)
- DevOps, SEO/GEO, Architect y QA revisaron la preparación por turnos, con un máximo de tres especialistas activos. La verificación del enrutamiento de Vercel, el Preview real, los dispositivos físicos, los lectores de pantalla y las consolas de búsqueda queda para los pasos autorizados correspondientes. La sesión se mantiene en `feat/portfolio-v5`, con el índice vacío, y el sitio anterior sigue atendiendo el dominio público. [Procedimiento operativo y rollback](deployment.md)

## Fase 5.2 — Revisión previa al push · 14 de diciembre de 2026

### Pausa de privacidad

- La revisión local de ocho capturas históricas detectó posibles correos de terceros en cuatro y un patrón telefónico sin confirmar. Las coincidencias en dos idiomas y el contexto de pantallas de clientes y pedidos impiden dar por supuesto que todos los datos son ficticios. Se guardaron solo resultados agregados. [Auditoría local de capturas](../.astro/evidence/fase-5.2/architect/ocr-aggregate.json)
- Las ocho copias coinciden con archivos en `master`. El candidato contiene las eliminaciones rastreadas del retrato y las capturas, y excluye las copias locales. El 14 de diciembre los nueve recursos aún devolvían HTTP 200 en el sitio vigente al consultar solo las cabeceras. Las eliminaciones preparadas afectan al nuevo árbol. Las copias anteriores siguen accesibles en el historial público y el despliegue vigente. La fase se pausó antes de crear commits, subir la rama, abrir un PR o generar una Preview. [Línea base pública revalidada](../.astro/evidence/fase-5.2/devops/revalidacion-2026-12-14.json)
- Se inventariaron 69 archivos presentes en la propuesta, incluidos nueve binarios previstos, y 12 eliminaciones. El escaneo de los 60 archivos de texto no detectó coincidencias con los patrones de claves, tokens y credenciales revisados. Mockup, capturas locales, evidencias, variables y configuración local de Vercel están fuera de la propuesta. La descripción de CAPCA se limita al texto profesional aprobado. [Inventario local](../.astro/evidence/fase-5.2/privacy-index.json)

### Control de producción y verificación local

- La portada pública devolvió HTTP 200 con el mismo SHA-256 que la línea base de fase 5.1. `origin/master` y `HEAD` permanecen en `3f4f13d7be7e679d9bc50427454db298921c6d7e`. La rama `feat/portfolio-v5` solo existe localmente y el índice está vacío. GitHub registra el despliegue histórico `4530240811` de Vercel para ese SHA. La consulta pública no confirmó qué despliegue está activo o es elegible para rollback dentro de Vercel. [Evidencia HTTP y Git](../.astro/evidence/fase-5.2/devops/revalidacion-2026-12-14.json)
- Astro Check pasó en 30 archivos con cero diagnósticos. TypeScript y los builds locales de Production y Preview pasaron y generaron las doce rutas y la 404. La configuración remota de `PORTFOLIO_SITE_URL`, la rama Production, el despliegue Current y la protección de Preview requieren acceso autenticado al proyecto existente.
- QA independiente pasó 192 combinaciones de ruta, ancho, build y navegador en Chromium y WebKit. También pasó 48 casos de fragmentos históricos, 48 secuencias de historial, 24 descargas idénticas de CV y ocho casos de filtro. Los once recursos retirados o excluidos dieron HTTP 404 en la emulación local. La consola quedó sin errores inesperados. Las dos compilaciones conservan byte a byte los 56 archivos de la fase 5.1. [Evidencia local de QA](../.astro/evidence/fase-5.2/qa/candidate-regression.json)
- SEO/GEO validó 12 canónicas, 36 alternativas hreflang, 62 nodos JSON-LD y el sitemap en Production, con ausencia de URLs de prueba. Preview generó doce `noindex` y omitió el sitemap y los metadatos absolutos. En Vercel queda por comprobar también la protección aplicable a los PDF. [Evidencia local de SEO/GEO](../.astro/evidence/fase-5.2/seo/candidate-summary.json)
- Lighthouse 12.8.2 sobre la portada del build Preview local obtuvo 93/100/100/63 en móvil y 100/100/100/63 en escritorio, en el orden rendimiento, accesibilidad, buenas prácticas y SEO. LCP de 1354/351 ms y CLS 0 en ambos perfiles. El 63 corresponde al `noindex` intencional. [Mediciones locales de Lighthouse](../.astro/evidence/fase-5.2/lighthouse-local-preview/summary.json)
- La verificación remota de 308, navegación, SEO y Lighthouse requiere una Preview autorizada. El plan de tres commits, el borrador del PR y las pruebas físicas quedan preparados para reanudar después de resolver el alcance de privacidad. [Plan, checklist y pruebas manuales](release-prep.md)

## 15 de diciembre de 2026 · Recuperación local de V5 sobre master saneado

- La titular confirmó que las capturas históricas eran de desarrollos propios y que los correos visibles eran ficticios de prueba. Cerró la remediación extraordinaria y canceló el borrador de soporte antes del envío. Los antecedentes se conservan como registro cronológico.
- Se restauraron 69 archivos desde una copia cifrada verificada sobre un clon nuevo de `master` en `7800afa7d760789a1b091796112ef6070a09359e`. Se aplicó el control de rutas y huellas históricas, que permite recursos nuevos aprobados tras revisión. Se conservaron las doce rutas ES/EN, siete proyectos, The Lab, los dos CV y el banner DevCoach.
- Astro Check y TypeScript pasaron. Production y Preview coinciden byte a byte con 29 y 27 archivos validados anteriormente. SEO/GEO verificó 12 canónicas, 36 alternancias, 12 URL de sitemap y 62 nodos de datos estructurados en Production. Preview conserva 12 directivas `noindex`.
- Chromium y WebKit pasaron 192 combinaciones de ruta, ancho, build y navegador, con cero errores inesperados. Firefox pasó otras 48 combinaciones en Preview. Se verificaron filtros, fragmentos históricos, cambio de idioma, 404 y descarga de los CV. Chromium pasó 24 análisis de axe y el recorrido de foco por teclado en las doce rutas. Los ocho enlaces de GitHub devolvieron 200. LinkedIn restringió la comprobación automatizada.
- Se preparó la rama local para el PR hacia `master`. El Preview de Vercel, las pruebas en dispositivos físicos y la validación con lectores de pantalla quedan pendientes de la siguiente etapa.
