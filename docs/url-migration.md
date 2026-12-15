# Migración de URLs del portafolio

El rediseño conserva el origen `https://genesismorales.dev` y la portada `/`. El sitio vigente es una página en español que usa fragmentos para navegar entre secciones. V5 añade once documentos estáticos a esa portada.

## Línea base pública del 10 de diciembre de 2026

| Señal | Evidencia pública |
| --- | --- |
| Documentos HTML | `/` e `/index.html` responden HTTP 200. Los dos cuerpos coinciden en SHA-256. Las once rutas nuevas probadas responden 404. |
| Metadatos | El HTML declara `lang="es"`, título y descripción. Se comprobó la ausencia de canonical, hreflang, Open Graph, Twitter Cards, JSON-LD y meta robots en la portada. La respuesta de portada carece de `X-Robots-Tag`. |
| Rastreadores | `/robots.txt`, `/sitemap.xml`, `/sitemap-index.xml` y `/sitemap-0.xml` responden 404. Una ruta desconocida responde 404 con texto plano. |
| Recursos legados | El retrato, las ocho capturas y ambos favicons responden 200. Los dos CV de V5 responden 404 en el despliegue vigente. |
| Enlaces entrantes | El perfil y el README de perfil en GitHub enlazan la portada. El rastreo público y la búsqueda por dominio no identificaron enlaces entrantes a fragmentos o rutas específicas. La cobertura de esas búsquedas depende de sus índices. |

[Portada publicada](https://genesismorales.dev/) · [Perfil y README de GitHub](https://github.com/genesis-morales) · [Evidencia local de rutas](../.astro/evidence/fase-5.1/seo/public-routes.txt) · [Evidencia local de recursos](../.astro/evidence/fase-5.1/seo/public-assets.txt)

## Correspondencia de navegación

| Antes | URL canónica de V5 | Comportamiento esperado |
| --- | --- | --- |
| `/` | `/` | HTTP 200 directo. Conserva el destino de los enlaces al portafolio. |
| `/#home` | `/` | HTTP 200. El fragmento sigue siendo navegable en la propia portada. |
| `/#sobre-mi` | `/sobre-mi/` | HTTP 200 para la portada. El navegador navega a Sobre mí al reconocer el fragmento. |
| `/#proyectos` | `/proyectos/` | HTTP 200 para la portada. El navegador navega a Proyectos al reconocer el fragmento. |
| `/#servicios` | `/servicios/` | HTTP 200 para la portada. El navegador navega a Servicios al reconocer el fragmento. |
| `/#contacto` | `/contacto/` | HTTP 200 para la portada. El navegador navega a Contacto al reconocer el fragmento. |
| Sin equivalente indexable | `/lab/` | HTTP 200. Página nueva en español. |
| Sin equivalente indexable | `/en/`, `/en/about/`, `/en/projects/`, `/en/lab/`, `/en/services/`, `/en/contact/` | HTTP 200. Traducciones nuevas con equivalencia bidireccional. |

Los fragmentos se resuelven en el navegador porque quedan fuera de la petición HTTP. El ajuste reconoce los cuatro fragmentos públicos de sección en la portada española y conserva la consulta de entrada. `#home` se resuelve de forma nativa. Con JavaScript desactivado, el menú HTML permite abrir las secciones. Los demás fragmentos, incluidos los controles del formulario anterior, conservan el comportamiento nativo del navegador. El contacto V5 ofrece el canal aprobado. [Referencia de fragmentos URI](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment)

## Correspondencia HTTP y recursos

| Origen de una solicitud | Respuesta prevista de V5 |
| --- | --- |
| `/index.html` | 308 directo a `/`. Un fragmento anterior puede heredarse al destino y resolverse allí. |
| `/en/index.html` | 308 directo a `/en/`. |
| `/sobre-mi/index.html`, `/proyectos/index.html`, `/lab/index.html`, `/servicios/index.html`, `/contacto/index.html` | 308 directo a la URL equivalente con barra final. |
| `/en/about/index.html`, `/en/projects/index.html`, `/en/lab/index.html`, `/en/services/index.html`, `/en/contact/index.html` | 308 directo a la URL equivalente con barra final. |
| Ruta de sección conocida sin barra final | 308 a la misma sección con barra final. Validar en Preview y producción. |
| Una ruta canónica con parámetros ajenos al contenido | HTTP 200 y canonical sin consulta. Comprobar que los parámetros útiles se conserven al normalizar alias. |
| HTTP del dominio existente | Conservar la resolución del proveedor a HTTPS. Verificar los saltos con las reglas de rutas activas. |
| `www.genesismorales.dev` | Sin resolución DNS en la auditoría. El lanzamiento usa el dominio raíz existente. |
| `https://portfolio-genesis-delta.vercel.app/` y sus rutas | Alias existente, con 307 hacia el dominio raíz y conservación de ruta y consulta. Conservarlo y verificar su comportamiento en Vercel antes de publicar. |
| `/favicon.ico`, `/favicon.svg` | Conservar los destinos con el recurso V5. |
| `/foto.jpeg`, `/projects/profesor-musica.png`, `/projects/dashboard.jpg`, `/projects/store.jpg`, `/projects/products.jpg`, `/projects/item.jpg`, `/projects/orders.jpg`, `/projects/clients.jpg`, `/projects/foro-hub.png` | Recursos retirados. Las rutas dan 404. |
| `/robots.txt`, `/sitemap-index.xml`, `/sitemap-0.xml` | HTTP 200 en producción. El `robots.txt` referencia el índice y el sitemap enumera las 12 canónicas. |
| `/sitemap.xml` o ruta desconocida | HTTP 404 con el documento de error bilingüe. Si el proveedor normaliza primero una ruta sin barra, verificar que el estado final sea 404 y el destino permanezca en la misma ruta. |

Las equivalencias HTTP usan redirecciones permanentes directas. La verificación debe recorrer `Location` hasta el destino y comprobar consultas, fragmentos heredados y ausencia de bucles. Las variantes combinadas de HTTP y ruta también se deben probar, pues el proveedor puede aplicar la actualización a HTTPS antes de evaluar la ruta. [Guía de migraciones de Google Search](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [Reglas de rutas de Vercel](https://vercel.com/docs/project-configuration/vercel-json)

## Enlaces externos y publicación

- Conservar el enlace raíz del perfil GitHub. El sitio publicado enlaza el slug antiguo de LinkedIn y V5 usa el slug que figura en el perfil público de GitHub y la búsqueda conectada de LinkedIn. Los dos destinos respondieron HTTP 999 a la consulta anónima. [Perfil público de GitHub](https://github.com/genesis-morales)
- Cuando haya acceso a las propiedades existentes de Google Search Console y Bing Webmaster Tools, exportar las páginas indexadas y los enlaces entrantes antes del cambio. Si se encuentran URLs históricas adicionales, mapear cada una a un destino equivalente verificado y reservar HTTP 404 para contenido retirado sin sustituto.
- Tras la publicación autorizada y la verificación HTTP, enviar el índice `https://genesismorales.dev/sitemap-index.xml` a las propiedades existentes. Revisar indexación, canónicas elegidas, errores, clics e impresiones. El cambio conserva dominio y protocolo, por lo que se mantienen las propiedades de las herramientas de búsqueda. [Guía de migraciones de Google Search](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
