# Preparación de Preview y producción

## Estado al recuperar V5

El proyecto Vercel `portfolio-genesis` está vinculado a `genesis-morales/portfolio-genesis` y usa `master` como rama de producción con asignación automática. La última revisión autenticada confirmó que `genesismorales.dev` sirve el hotfix del `master` saneado, con portada HTTP 200 y las nueve rutas retiradas en 404. Antes de publicar V5, verificar el despliegue activo, la configuración de variables de V5 y la recuperación limpia.

## Estado comprobado el 10 de diciembre de 2026

El origen público de V5 es `https://genesismorales.dev`. El dominio funciona en Vercel y sirve la versión anterior del portafolio. La portada da HTTP 200, las once rutas nuevas dan 404 y tampoco están disponibles los dos CV, la tarjeta social, `robots.txt` ni el sitemap de V5. Las dos rutas inexistentes de prueba dan 404 con el cuerpo de error del alojamiento. El acceso por `/index.html` todavía da 200. [Sitio público](https://genesismorales.dev/) · [Mediciones HTTP y DNS](../.astro/evidence/fase-5.1/devops/host-publico.json)

| Comprobación | Resultado público |
| --- | --- |
| DNS del dominio raíz | A `76.76.21.21`. Servidores autoritativos `dns1.registrar-servers.com` y `dns2.registrar-servers.com`. El resolver empleado no devolvió AAAA ni CAA. |
| TLS del dominio raíz | TLS 1.3 con certificado de Let's Encrypt válido para `genesismorales.dev`. Vencimiento comprobado el 31 de enero de 2027 a las 18:44 de Costa Rica (1 de febrero a las 00:44 UTC). |
| HTTP del dominio raíz | 308 a HTTPS, con la ruta y los parámetros preservados. En HTTPS, `Server: Vercel` y HSTS `max-age=63072000`. |
| Subdominio `www` | A, AAAA y CNAME devolvieron un nombre sin resolver. Aún no se puede comprobar TLS ni un redirect para esa variante. |
| Alias `portfolio-genesis-delta.vercel.app` | TLS válido. HTTPS responde 307 al dominio raíz y conserva ruta y parámetros. HTTP pasa primero a HTTPS del alias con 308. |
| GitHub y Vercel | GitHub lista solo `master`, que es la rama predeterminada, con SHA `3f4f13d7be7e679d9bc50427454db298921c6d7e`. El historial muestra un despliegue exitoso de `vercel[bot]` en el entorno `Production` para ese SHA. |

La URL de ese despliegue histórico pide autenticación de Vercel. La evidencia pública verifica la integración histórica. La conexión y **Branch Tracking** actuales, el deploy marcado **Current**, los permisos, la retención, la protección de Preview y las variables requieren revisión autenticada del proyecto. El workflow remoto dinámico `pages-build-deployment` está listado, mientras que la URL pública de GitHub Pages comprobada devuelve 404. El origen de producción observado usa Vercel. [Repositorio público](https://github.com/genesis-morales/portfolio-genesis) · [Historial de despliegues observado](../.astro/evidence/fase-5.1/devops/github-deployments.json)

### Lighthouse de la portada pública anterior

Una medición por perfil, con Lighthouse 12.8.2, Chromium 151 y limitación de red y CPU simulada. Los resultados de laboratorio corresponden a la portada pública anterior a V5. Las incidencias de accesibilidad puntuadas fueron contraste y `meta viewport`. [Resultados e informes](../.astro/evidence/fase-5.1/devops/lighthouse-publico/summary.json)

| Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT | Transferencia |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Móvil | 96 | 88 | 100 | 100 | 2269 ms | 0 | 0 ms | 1 314 812 B |
| Escritorio | 99 | 88 | 100 | 100 | 660 ms | 0,043 | 0 ms | 1 512 126 B |

## Configuración prevista en el proyecto existente de Vercel

- Confirmar que el proyecto que sirve `genesismorales.dev` está vinculado a `genesis-morales/portfolio-genesis` y que **Settings → Environments → Production → Branch Tracking** indica `master`. Corroborar el SHA y el ID de **Current**, y la opción de asignación automática del dominio. La rama de trabajo `feat/portfolio-v5` debe generar Preview cuando se autorice subirla. [Integración Git de Vercel](https://vercel.com/docs/git)
- Usar el preset Astro, raíz del repositorio, Node 22.x compatible con el mínimo 22.12.0, instalación `npm ci`, build `npm run build` y salida estática `dist`. Ejecutar también `npm run check` y `npm run typecheck` en las comprobaciones de aceptación. [Configuración del proyecto](https://vercel.com/docs/project-configuration)
- Configurar `PORTFOLIO_SITE_URL=https://genesismorales.dev` solo en **Production**. Confirmar que Vercel expone su variable de sistema `VERCEL_ENV` al proceso de build. Con `VERCEL_ENV=production`, Astro exige el origen aprobado. En Preview, Development y otros entornos Vercel la aplicación ignora cualquier origen configurado, conserva `noindex` y omite URLs absolutas de producción y sitemap. Una variable de Vercel nueva se aplica al siguiente build de su ámbito. [Variables por entorno](https://vercel.com/docs/environment-variables) · [Variables del sistema](https://vercel.com/docs/environment-variables/system-environment-variables)
- Confirmar la protección aplicada a Preview y conservar el dominio de producción fuera de los aliases de Preview. Comprobar el `noindex` del HTML en una sesión autorizada. Vercel también puede añadir `X-Robots-Tag: noindex` a URLs de Preview y despliegues anteriores. [Protección de despliegues](https://vercel.com/docs/deployment-protection) · [Cabeceras de Vercel](https://vercel.com/docs/headers/response-headers)
- Mantener el dominio raíz como destino único. Si se autoriza servir `www`, agregarlo al proyecto, usar el CNAME exacto indicado por Vercel en el proveedor DNS, esperar un certificado válido y configurar el 308 al dominio raíz conservando ruta y parámetros. Valorar cambiar el 307 del alias `vercel.app` a 308 desde Domains, según las opciones del proyecto. Estas acciones corresponden al panel y al DNS. [Dominio personalizado](https://vercel.com/docs/domains/set-up-custom-domain) · [Redirecciones de dominio](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting)

## Criterios de aceptación

| Control | Preview | Producción |
| --- | --- | --- |
| Origen y alcance | URL de Preview del SHA aprobado, separada del dominio público. | `https://genesismorales.dev`, con certificado válido y SHA aprobado como Current. |
| Rutas y navegación | Doce HTTP 200, cambio de idioma y filtros. El cuerpo de las rutas inexistentes ES/EN corresponde a la 404 bilingüe con estado 404. | Repetir la matriz. Comprobar los aliases y los redirects de HTTP, barras y `index.html`. |
| SEO | `noindex` en cada HTML, `robots.txt` sin referencia al sitemap y XML ausente. Cuerpo y metadatos siguen localizados. | Doce canonical y 36 alternativas recíprocas con `x-default`, OG/Twitter y 12 grafos JSON-LD. `robots.txt` referencia `/sitemap-index.xml` y el XML enumera las 12 URLs públicas. La 404 conserva `noindex` y queda fuera del sitemap. |
| Recursos y privacidad | Los dos PDF devuelven `application/pdf`, se descargan con su nombre e idioma correctos y coinciden con los bytes aprobados. Fonts, iconos e imágenes tienen sus tipos esperados. Comprobar que el retrato, las capturas retiradas y los datos privados están fuera de la salida. | Repetir sobre el dominio público y comprobar que `/og/portfolio.png` da 200 con `image/png`. |
| Rendimiento | Repetir Lighthouse móvil y escritorio. La auditoría SEO refleja el `noindex` intencional del Preview. | Repetir Lighthouse y contrastar con los informes de laboratorio. Revisar las métricas de campo cuando haya muestra disponible. |

La configuración local de Vercel conserva las rutas con barra final. `trailingSlash: true` normaliza con 308 las rutas sin extensión y doce reglas explícitas redirigen los archivos `index.html` a su ruta canónica. El router aplica la normalización de barra antes de las reglas explícitas. Las URLs con extensión sin barra siguen hasta la regla correspondiente. Probar las redirecciones con los parámetros intactos y verificar que los PDF, WOFF2, SVG, PNG y XML se sirven directamente. El comportamiento de Vercel, incluidos los 404 estáticos, se confirma en el Preview autorizado. [Reglas de `vercel.json`](https://vercel.com/docs/project-configuration/vercel-json) · [Orden de normalización y redirects](https://github.com/vercel/vercel/blob/main/packages/routing-utils/src/index.ts#L340-L423) · [SEO/GEO del proyecto](seo-geo.md)

## Secuencia de publicación

1. Antes de iniciar la publicación, documentar el despliegue **Current**, su ID y SHA, dominios, el resultado HTTP de la portada y cuál despliegue puede seleccionarse como rollback. Confirmar si un merge en `master` activaría producción automáticamente.
2. Con autorización para Git y Preview, subir la rama de trabajo aprobada y comprobar en Vercel la asociación a la revisión esperada. Ejecutar la lista de aceptación y conservar la URL, resultados y capturas. No promover un candidato hasta que se apruebe producción. [Preview desde Git](https://vercel.com/docs/git)
3. Con autorización para producción, configurar el entorno de su build y, si el proyecto admite la asignación manual de dominios, compilar un candidato **Production** en staging antes de asociarlo al dominio. Si la asignación automática sigue activa, tratar el merge a la rama de producción como la acción de publicación. Promover un Preview ejecuta un build con las variables de Production. Un build Production ya preparado en staging se puede promover sin recompilar. [Promoción y staging de Vercel](https://vercel.com/docs/deployments/promoting-a-deployment)
4. Confirmar la revisión que sirve el dominio principal y repetir la aceptación pública. Si falla un control bloqueante de disponibilidad, CV, privacidad, canonical, sitemap o 404, conservar los datos del incidente y seguir el plan de reversión autorizado.

## Reversión

En Vercel, confirmar que el hotfix limpio previo a V5 es elegible para **Instant Rollback**. Revisar la lista de dominios del diálogo antes de confirmar. El rollback reasocia dominios a la compilación existente y conserva las variables con las que se construyó. En Hobby se limita al despliegue inmediatamente anterior. Confirmar después la portada, el ID activo, las redirecciones y HTTP 404 o 410 para las nueve rutas retiradas. Si se recupera la versión limpia de una sola página, las rutas nuevas de V5 volverán a 404 mientras esté activa. [Instant Rollback](https://vercel.com/docs/instant-rollback)

Documentar SHA, ID, hora y comprobaciones. Vercel desactiva la asignación automática tras un rollback. Para volver a publicar, preparar una revisión corregida, validar Preview y restaurar producción mediante una promoción autorizada. Si el hotfix limpio no fuera elegible, usar la recuperación limpia verificada mediante promoción expresa. Las versiones anteriores a la retirada quedan fuera de la lista de recuperación. [Restaurar la asignación de producción](https://vercel.com/docs/instant-rollback#undo-a-rollback)

## Google Search Console y Bing Webmaster Tools

1. Una vez aprobada y comprobada la producción de V5, revisar si ya existe una propiedad verificada. Para Google Search Console, reutilizarla si cubre el dominio o crear la propiedad de dominio `genesismorales.dev` con el TXT que indique Google. La propiedad de prefijo `https://genesismorales.dev/` es una alternativa si solo se autoriza verificar ese origen. La fase 5.1 deja pendiente cualquier cambio de DNS o de propiedad. [Propiedades de Search Console](https://support.google.com/webmasters/answer/34592)
2. Enviar `https://genesismorales.dev/sitemap-index.xml` en **Sitemaps** tras comprobar HTTP 200, XML y las doce URLs. Inspeccionar Inicio y un par ES/EN, revisar la canónica detectada cuando haya datos y registrar el estado y la fecha. [Informe Sitemaps de Google](https://support.google.com/webmasters/answer/7451001)
3. En Bing, usar una propiedad existente, verificar con uno de sus métodos o importar la propiedad autorizada de Search Console. Comprobar si el sitemap ya se importó antes de enviarlo manualmente y revisar su estado y los errores de procesamiento. Los envíos indican a los buscadores dónde rastrear. [Verificación en Bing](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b) · [Sitemaps en Bing](https://www.bing.com/webmasters/help/Sitemaps-3b5cf6ed)
