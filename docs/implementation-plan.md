# Plan por fases
0. Preflight de solo lectura: Architect + QA inspeccionan repo, git, instrucciones, scripts, recursos, configuración Codex. Entregar diagnóstico, archivos y plan; detenerse.
1. Fundación: Architect propone rama y estructura, rutas, layout, tokens, fuentes. Frontend implementa tras aprobación. Build y revisión visual básica.
2. Contenido y UI: Content-i18n prepara datos y traducciones; Frontend implementa páginas, filtros, CV y navegación. Sin editar mismos archivos en paralelo. QA verifica funcionalidad y fidelidad.
3. SEO/GEO: especialista implementa metadatos, sitemap, robots, JSON-LD, canonical/hreflang, contenido extraíble. Dominio pendiente: bloquear configuración final hasta confirmación. QA revisa HTML generado.
4. Calidad: QA ejecuta matriz de pruebas y Lighthouse, Frontend corrige defectos aprobados; Architect revisa diff. Documentar README y resultados.
5. Lanzamiento en el proyecto Vercel existente.
   - 5.1 Preparación: auditar el sitio público en solo lectura, verificar el origen, preparar la migración de URLs, validar ambos builds localmente y documentar el plan de Git, QA, publicación y rollback.
   - Publicación posterior: autorizar por separado Git, Preview, integración y producción. Verificar el candidato en Vercel y luego el dominio público. Actualizar las herramientas de búsqueda con autorización expresa. [Checklist](release-prep.md) · [Procedimiento de despliegue](deployment.md)
Cada fase: preflight, propuesta, aprobación, ejecución, evidencia, revisión, stop. Agentes no escriben en paralelo sobre mismos archivos. Registrar decisiones y pendientes en docs/build-log.md durante ejecución.
