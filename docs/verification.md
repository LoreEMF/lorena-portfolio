# Historial de verificaciones locales

Cada entrada describe la versión y la fecha indicadas. Para las incidencias abiertas y los materiales disponibles hoy, consulta [PROJECT_STATUS.md](../PROJECT_STATUS.md). Los resultados anteriores no acreditan una compilación posterior.

## Verificación local del 21 de octubre de 2026

Fecha: 21 de octubre de 2026. Entorno: Windows, Node.js 20.17.0, Chrome instalado localmente. La versión declarada del proyecto es Node 22.13+ para satisfacer los requisitos de todas las herramientas; la ejecución bajo esa versión y la CI remota deben verificarse en sus entornos respectivos.

Comprobaciones ejecutadas:

- ESLint, sin errores ni advertencias.
- TypeScript estricto y generación de tipos de rutas.
- Validación de contenido, enlaces y archivos configurados.
- Formato con Prettier.
- Build de producción de Next.js; páginas prerenderizadas, ficha VisionOps, favicon, PNG social, robots y sitemap.
- Quince pruebas Playwright, cinco por tamaño: escritorio 1440 × 1000, tablet 768 × 1024 y móvil 390 × 664.
- Navegación por anclas y rutas, menú móvil, teclado, Escape y enlace para saltar al contenido.
- Renderizado responsive sin desbordamiento horizontal y sin solapamiento de los botones de la portada.
- Canvas con cambios de imagen reales al animar y sin cambios cuando se pausa; preferencia de movimiento reducido respetada.
- Ausencia de errores de JavaScript en la navegación principal comprobada.
- Auditoría axe de Home y VisionOps en los tres tamaños, sin incidencias para WCAG 2 A/AA y 2.1 AA en las comprobaciones automáticas.
- Respuesta 404 real para un proyecto inexistente y funcionamiento de las rutas de metadatos.
- Revisión visual de capturas de escritorio, tablet y móvil. Los artefactos se guardan en `test-results/` y el informe en `playwright-report/`.

La primera revisión detectó contraste insuficiente en tres etiquetas del resumen de proyecto y poco espacio en la portada. Ambos problemas se corrigieron antes de repetir las pruebas.

No se han ejecutado Lighthouse, mediciones de Core Web Vitals en tráfico real, pruebas en Safari/Firefox, lector de pantalla ni el workflow de GitHub. La emulación móvil en Chrome no equivale a una prueba en un iPhone físico. No se ha publicado ni realizado push.

Sin `NEXT_PUBLIC_SITE_URL`, el sitemap se mantiene vacío y los metadatos sociales usan la base local. Configura una URL pública real y reconstruye antes de publicar. Los canales de contacto, CV y evidencia de VisionOps siguen pendientes de los datos de la propietaria.

La auditoría completa de npm identifica una cadena de lint con cinco avisos altos, documentada en [README](../README.md#estado-de-dependencias). La auditoría separada `npm audit --omit=dev` finalizó sin vulnerabilidades reportadas. No se aplican downgrades incompatibles ni parches locales de terceros.

## Fase 00

**25/12/2026 · Auditoría técnica inicial · PREPARADO CON OBSERVACIONES**

La fuente es el informe de la Fase 00 facilitado por la propietaria para el punto de recuperación `9947390`. Hay capturas, resultados y un informe de Playwright en `out/fase00-9947390-20261225-1446/`. Es una carpeta local ignorada por Git y puede faltar en otro equipo.

| Área         | Resultado registrado en la Fase 00                                                                                                                               |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Git          | Configurado, árbol limpio, `main` sincronizada con `origin/main`, tres PNG originales y cinco skills versionados. Sin cambios en el código durante la auditoría. |
| Entorno      | Node predeterminado 20.17.0 incompatible. Se usó temporalmente Node 22.24.0 desde una caché local.                                                               |
| Versiones    | Next.js 16.5.3, React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.3 y Playwright 1.64.1.                                                                          |
| Controles    | Lint, tipos, validación de contenido, formato y compilación de producción aprobados.                                                                             |
| Navegador    | 21 de 21 pruebas Playwright aprobadas. Se comprobó el funcionamiento del Canvas.                                                                                 |
| Dependencias | `npm audit` registró nueve avisos de desarrollo, uno crítico. `npm audit --omit=dev` registró cero vulnerabilidades.                                             |

### Observaciones y límites

- Los resultados automáticos coexistieron con incidencias de contraste y teclado en el menú, enlaces y estado activo de navegación, solapamiento del retrato a 320 y 360 px, foco recortado en el índice de VisionOps a 600 px e imagen Open Graph ausente en la ficha. Las [fases correspondientes](../PROJECT_STATUS.md#problemas-pendientes) mantienen estos puntos abiertos.
- El Node temporal permitió ejecutar los controles de aquella sesión. Quedaron pendientes el entorno estable, la revisión de dependencias, ESLint y las exclusiones de Git.
- Esta evidencia local no certifica el estado de la CI remota, la publicación, la accesibilidad completa ni el rendimiento en dispositivos reales. Falta validar la URL pública y contrastar canónicas, sitemap y robots con ella.

## Fase 01

**25/12/2026 · Revisión documental sobre `9947390`**

Se contrastaron por lectura Git, versiones declaradas, lockfile, instalación local, código, configuración, pruebas, cinco skills, documentación instalada de Next.js y los tres PNG originales. Se inspeccionaron capturas archivadas y los totales del informe HTML de 00 (21 resultados esperados, sin fallos ni omisiones). No se repitieron las pruebas de navegador ni las auditorías npm.

Se comprobaron los enlaces relativos, sus secciones de destino y las rutas existentes. Prettier aprobó los nueve Markdown y `git diff --check` terminó sin errores. Se compararon los dos bloques automáticos de Next.js y el registro de octubre con `9947390`. Ambos bloques y el contenido de aquella verificación se conservaron intactos. Git mostró cinco documentos modificados y cuatro nuevos.

Se aplicaron `feature-development`, `ui-design`, `code-review`, `frontend-review` y `pre-release` para planificar y revisar. La evidencia local bastó sin Context7 MCP ni Playwright MCP. No se ejecutaron lint, comprobación de tipos, validación del contenido de la aplicación ni compilación.
