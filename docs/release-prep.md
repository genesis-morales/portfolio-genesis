# Preparación del lanzamiento V5.1

El dominio `genesismorales.dev` sirve el hotfix del portafolio anterior. El candidato V5 se reconstruyó en un clon nuevo del `master` saneado. La rama local de trabajo es `feat/portfolio-v5`. [Auditoría y plan operativo](deployment.md) · [Matriz de URLs](url-migration.md)

## Inventario y privacidad

| Material | Tratamiento previsto |
| --- | --- |
| Aplicación, lockfile y autoría | Incluir código, configuración, fuentes con licencia, iconos, imagen social y portada DevCoach. Conservar el historial de Git. |
| Retrato y ocho capturas retiradas | La base saneada ya excluye esos archivos. La revisión extraordinaria cerró tras confirmar la autoría de las capturas y el uso de correos ficticios de prueba. El control de Astro rechaza las rutas y huellas históricas. Se pueden incorporar nuevas capturas aprobadas tras revisar su contenido. |
| Mockup y materiales del kit | `docs/reference/`, `LEEME-PRIMERO.md` y `PROMPTS.md` son locales. El mockup contiene CV incrustados y una versión anterior del diseño. La documentación útil, `AGENTS.md` y las definiciones propuestas de agentes sí entran al conjunto revisable. |
| Credenciales y evidencias | Se excluyen variantes `.env`, `.vercel/`, `node_modules/`, `dist/`, `.astro/`, informes de navegador y `private/`. No copiar exportaciones de las consolas, transcripciones con datos privados ni archivos completos de auditoría en el PR público. |
| CV aprobados | Conservar ambos binarios. Confirmar el contenido público y reproducir la descarga antes de aprobar el lanzamiento. Un reemplazo corregido exige revisión de apariencia, estructura y procedencia. |

Revisar `git status --short --untracked-files=all`, `git diff --check`, `git diff --cached --name-status` y `git diff --cached --stat` cuando se autorice preparar el índice. Verificar explícitamente el contenido del conjunto a publicar y el inventario de `dist/`.

## Plan de commits y Pull Request

1. `feat: build the bilingual V5 editorial portfolio` incorpora las fases 1 a 4 con rutas, diseño, i18n, SEO/GEO, 404, CV y recursos públicos. Incluye `.gitignore`, el lockfile, el control de recursos históricos y la sustitución de la interfaz anterior. Verificar Astro Check, TypeScript y build de este punto.
2. `feat: configure production SEO and legacy URL migration` incorpora el guard de entorno, las reglas en `vercel.json` y el puente de fragmentos. Para `astro.config.mjs`, `src/pages/index.astro` y `src/components/sections/Hero.astro`, separar por fragmento la implementación anterior del cambio de fase 5.1. Validar Production y Preview en salidas separadas.
3. `docs: document QA and the V5 launch procedure` incorpora README, plan, metodología, guías de migración y despliegue, privacidad e instrucciones de agentes. Revisar el conjunto propuesto y sus exclusiones antes de añadir cada grupo al índice.

El PR futuro tendrá base `master`, origen `feat/portfolio-v5` y título **Portafolio V5.1 · Rediseño bilingüe y migración del dominio existente**. Registrar el SHA revisado del Preview antes de aprobar cualquier integración.

Texto preparado para el PR, pendiente de completar con el SHA y la validación de Vercel:

> Este rediseño conserva `genesismorales.dev` y la ruta `/`, incorpora doce páginas estáticas ES/EN y mantiene el acceso desde las anclas de navegación históricas. La configuración versionada normaliza las variantes de ruta. Production requiere el origen verificado y Preview conserva `noindex`.
>
> La revisión local cubrió tipos, compilación, compatibilidad de rutas, descargas de CV, metadatos, accesibilidad y rendimiento. Ambos CV conservan sus binarios aprobados. Siguen pendientes las comprobaciones en el Preview de Vercel y los recorridos manuales detallados en el checklist.
>
> Las equivalencias, la verificación de producción y el retorno al despliegue previo quedan descritos en las guías de migración y despliegue del repositorio.

## Checklist de decisión de lanzamiento

- [x] Confirmar la procedencia de las capturas históricas y registrar el cierre de la remediación extraordinaria. Conservar la base saneada y el control de compilación de V5.
- [ ] Confirmar en el proyecto Vercel existente repositorio, rama Production, alias, settings de build y despliegue identificado para rollback. Comprobar que se expone `VERCEL_ENV` y que `PORTFOLIO_SITE_URL` existe solo en Production.
- [ ] Verificar el índice propuesto, las eliminaciones rastreadas, la revisión de privacidad y el contenido de ambos CV.
- [ ] Ejecutar Astro Check, TypeScript y ambos builds en el SHA del PR. Confirmar `noindex` en Preview y ausencia de esa directiva en las doce páginas indexables de Production.
- [ ] Probar las doce rutas en Preview, 308 de alias de ruta sin cadena en el host canónico, fragmentos históricos, consultas, 404 desconocida, activos y descargas.
- [ ] Completar revisión manual de lectores de pantalla, dispositivos físicos y CV, o registrar el alcance de calidad que autorice la persona responsable.
- [ ] Autorizar por separado el conjunto Git, Preview, integración y publicación según el [procedimiento operativo](deployment.md).
- [ ] Reconfirmar una recuperación limpia, verificar el sitio después de publicar y solicitar autorización antes de enviar el sitemap a Google y Bing.

## Pruebas manuales pendientes

| Entorno | Recorrido | Resultado esperado |
| --- | --- | --- |
| NVDA con Firefox o Chromium en Windows | Inicio ES/EN, navegación por encabezados y regiones, salto a contenido, cambio equivalente de idioma, filtros en Proyectos, descarga y 404. | Se anuncian idioma, orden, estados y recuento. El foco queda en un punto utilizable y la 404 permite volver a ambos inicios. |
| VoiceOver con Safari en macOS y en un iPhone físico | Rotor de encabezados y enlaces, navegación táctil, filtros, selector CV y 404. | Objetivos alcanzables y etiquetas pronunciadas en el idioma esperado. |
| TalkBack con Chrome en Android y Safari en un iPad físico | Recorrer navegación ES/EN, filtros, toque, zoom/reflujo y descargar el CV correspondiente. | El contenido refluye, los controles se alcanzan y los archivos se abren o guardan correctamente. |
| Visor PDF con lector de pantalla | Leer ambos CV de principio a fin y recorrer títulos y enlaces. Verificar el idioma declarado y comparar con la lectura visual. | Orden coherente y pronunciación adecuada. Cotejar cualquier PDF corregido con el original y volver a validar sus credenciales. |
| Red lenta con caché vacía | Medir Proyectos móvil, observar los filtros al cargar la fuente y registrar LCP/CLS. | Repetir la medición y conservar la traza, incluido el caso observado con retardo de fuentes. |

Por prueba guardar fecha, versiones de navegador y lector, dispositivo, ruta, pasos exactos y resultado. Registrar avisos e incidencias con la mínima evidencia necesaria. Las capturas y transcripciones de test permanecen en la carpeta local ignorada.

### Comprobaciones rápidas con la URL de Preview

1. En Windows, activar NVDA y abrir la portada en Firefox o Chrome. Usar `H` para recorrer encabezados y `Tab` y `Enter` para probar el salto a contenido, el cambio ES/EN y los filtros. Confirmar que el lector anuncia la selección y el recuento.
2. En Chrome para Android, abrir Inicio, Proyectos y Sobre mí en vertical y horizontal. Ir a la sección equivalente con el selector de idioma, aplicar un filtro y volver atrás. Comprobar que cada control responde al toque y que el contenido se puede leer sin desplazamiento lateral.
3. Descargar el CV del idioma activo y abrir los dos archivos desde el selector. Confirmar idioma, nombre del archivo y carga en el visor. Recorrer encabezados y enlaces con un lector de pantalla y anotar cualquier cambio de pronunciación.
4. Comparar Inicio, Proyectos y Sobre mí en móvil y escritorio con la referencia V5.1 local. Revisar la tipografía, los espacios, el cambio de idioma y la portada original de DevCoach.
