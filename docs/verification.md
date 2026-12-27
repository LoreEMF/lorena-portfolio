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

## Fase 01B

**25/12/2026 · Mantenimiento técnico · COMPLETADA CON OBSERVACIONES**

Lorena aprobó 01 y guardó sus nueve documentos en `7525152`. Se partió de `redesign` limpia, con `main` y ambas referencias locales de `origin` en ese commit. La referencia de 00 es `9947390`. Se revisó el mantenimiento con `pre-release`, `code-review` y `frontend-review`. Los cambios quedan sin commit para revisión.

### Node y reproducibilidad

- Windows x64 y Windows PowerShell 5.1 resolvían Node 20.17.0 y npm 10.8.2 desde la instalación del sistema. Sin gestor activo. Se instaló [fnm 1.39.0](https://github.com/Schniz/fnm/releases/tag/v1.39.0) mediante WinGet para el usuario y [Node 22.24.0 LTS](https://nodejs.org/en/blog/release/v22.24.0) con npm 10.9.9. Se verificaron el hash del instalador y la firma de Node. Se creó el perfil de usuario que faltaba, sin cambiar políticas ni retirar Node 20. [Uso y reversión](../documentacion.md#preparación).
- Se iniciaron dos procesos nuevos de PowerShell con el entorno reconstruido desde las variables persistentes de Windows, sin heredar el PATH temporal. Uno abrió el proyecto directamente y el otro entró con `cd`. Ambos usaron 22.24.0 en la raíz y en `src/`, y 20.17.0 al salir al directorio padre. Las sesiones abiertas antes de instalar fnm pueden requerir reiniciar el editor.
- `.nvmrc` pasa de `22` a `22.24.0` para repetir la misma versión en CI y desarrollo. Cumple `engines` (≥22.13.0) y los requisitos de los paquetes instalados. Revisar parches de seguridad y planificar el relevo antes del [fin del soporte de Node 22 el 30/04/2027](https://github.com/nodejs/Release#release-schedule).
- Las 18 versiones directas coincidieron antes y después entre `package.json`, el lockfile v3 y la instalación. Siguen Next.js y eslint-config-next 16.5.3, React y React DOM 19.3.1, TypeScript 6.0.3, Tailwind 4.3.3, Playwright 1.64.1, axe para Playwright 4.14.0, ESLint 9.39.5 y Prettier 3.9.10.
- En una carpeta temporal sin `node_modules`, `npm ci` instaló 374 paquetes sin cambiar el lockfile probado. npm avisó del fin de soporte de ESLint. En la copia limpia y en el proyecto, `npm ls --depth=0` mostró como `extraneous` tres paquetes opcionales de la cadena WebAssembly de sharp (`@img/sharp-wasm32`, `@emnapi/runtime` y `tslib`). Sus versiones figuran en el lockfile. No hubo dependencias directas ausentes ni versiones instaladas distintas de las bloqueadas.

### Auditorías y cambios de desarrollo

Se consultó el registro npm en línea antes y después con Node 22.24.0 y npm 10.9.9. Los totales son paquetes afectados según npm. Un paquete puede reunir varios avisos y el riesgo de una dependencia puede propagarse a quienes la utilizan.

| Comando                | Momento | Críticos | Altos | Moderados | Bajos | Total |
| ---------------------- | ------- | -------: | ----: | --------: | ----: | ----: |
| `npm audit`            | Inicial |        1 |     0 |         8 |     0 |     9 |
| `npm audit --omit=dev` | Inicial |        0 |     0 |         0 |     0 |     0 |
| `npm audit`            | Final   |        0 |     0 |         0 |     0 |     0 |
| `npm audit --omit=dev` | Final   |        0 |     0 |         0 |     0 |     0 |

Con `npm explain` y `npm ls` se rastrearon dependencias **transitivas**, instaladas porque las necesita otro paquete. Se ensayó `npm update --package-lock-only --ignore-scripts cross-spawn typescript-eslint semver` en la copia aislada. Tras verificarla se aplicó ese lockfile y se sincronizó la instalación local con npm. Sin cambios en dependencias directas, producción, reglas de lint ni versiones forzadas.

- `eslint → cross-spawn` pasó de 7.0.6 a 7.1.2 dentro de `^7.0.6`. Corrige avisos de inyección en Windows al [lanzar archivos por lotes](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [procesar argumentos](https://github.com/advisories/GHSA-m6qr-m48x-3xhh) y [resolver comandos](https://github.com/advisories/GHSA-w3gc-668g-rf8f).
- `eslint-config-next → typescript-eslint → @typescript-eslint/typescript-estree` pasó de 8.72.0 a 8.77.0 dentro de `^8.56.0`. El analizador admite ahora `minimatch` 11.0.23 en lugar de 10.2.6. Corrige el [consumo excesivo de recursos](https://github.com/advisories/GHSA-g3hv-75wg-m249) y [errores de coincidencia](https://github.com/advisories/GHSA-c859-jr93-m5j4). ESLint y otros complementos mantienen 3.1.5, fuera de los rangos afectados. También cambiaron `ignore`, `brace-expansion` y se incorporó `@isaacs/nonrecursive-glob-match`.
- `semver` pasó de 6.3.1 a 6.3.2 en Babel, resolución e importación y complementos de React, y de 7.8.5 a 7.8.6 en `typescript-estree` e `is-bun-module`. Corrige el [riesgo de bloqueo al analizar rangos](https://github.com/advisories/GHSA-rfgr-cjwv-66j6). `next → sharp` ya usaba 7.8.6.
- npm registró seis entradas opcionales incluidas en `@tailwindcss/oxide-wasm32-wasi`. Se reprodujo el mismo ajuste con el manifiesto y lockfile iniciales sin pedir actualizaciones. La versión de Tailwind se conserva.

**Pendiente de mantenimiento** · [ESLint 9 terminó su soporte el 06/08/2026](https://eslint.org/version-support/). La guía local de Next.js admite ESLint 10 y avisa sobre los complementos. Node 22.24.0 y TypeScript 6.0.3 encajan con el conjunto previsto, pero `eslint-plugin-import` 2.32.0, `eslint-plugin-jsx-a11y` 6.10.2 y `eslint-plugin-react` 7.37.5 aún declaran compatibilidad hasta 9. La simulación aislada de 10.17.0 con `--dry-run --strict-peer-deps` dio `ERESOLVE` por `eslint-plugin-import`. Se mantiene 9.39.5. Revisar esos rangos antes de autorizar la [migración a 10](https://eslint.org/docs/latest/use/migrate-to-10.0.0) y volver a comparar las reglas.

### Controles y alcance

- Git, ESLint y Prettier excluyen `.playwright-mcp/`, `.github/modernize/.runtime/`, cobertura, compilación e informes. Se comprobó con `git check-ignore -v --no-index` y las API de ambas herramientas. Git protege los archivos de entorno, claves y temporales comprobados. `.env.example`, el workflow y las fuentes siguen versionables.
- Se verificaron los enlaces internos y el historial de este documento. Los tres PNG coinciden byte a byte con `7525152` y se conservaron las evidencias locales de 00. `git diff --check` pasó. Git avisó de la posible conversión de LF a CRLF en Windows.
- Se analizó el YAML de [CI](../.github/workflows/ci.yml) y se contrastaron comandos, caché npm, Chromium e informe. Se actualizaron `checkout`, `setup-node` y `upload-artifact` de v4 a v7 por la [retirada de Node 20 en GitHub Actions](https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/). Las acciones usan Node 24 internamente y los comandos del proyecto usan la versión de `.nvmrc`. La ejecución remota en Ubuntu con Chromium queda sin comprobar.
- Pasaron `npm run lint` sin advertencias, `npm run typecheck`, `npm run check:content` (un proyecto y seis grupos de pendientes editoriales), `npm run build` (8/8, incluida VisionOps) y `npm run format:check`. Coincidieron las reglas activas y sus opciones antes y después en la página, el validador de contenido, las pruebas y la configuración.
- `npm run test:e2e` en Chrome 159.0.8154.59 con el puerto 3000 libre y reutilización desactivada mediante `CI=true`. **21 aprobadas, 0 fallidas y 0 omitidas**. Node avisó de que `FORCE_COLOR` prevalecía sobre `NO_COLOR` en la salida de terminal. Axe no detectó infracciones en Home y VisionOps en los tres tamaños con las etiquetas WCAG 2 A/AA y 2.1 AA seleccionadas. La prueba fuerza las apariciones y no cubre el menú abierto.
- Playwright MCP sobre el nuevo build a 1440 × 1000, 768 × 1024 y 390 × 664. Con fuentes cargadas se recorrieron Home, tarjeta, ficha, regreso a Projects y desplazamiento hasta Contact. Se comprobó el menú con Enter y Escape, el retorno del foco, el corte 600/601 px y fotogramas del Canvas en movimiento, pausa, reanudación y movimiento reducido. Sin desbordamiento horizontal ni mensajes de error o advertencia en consola. Las 63 solicitudes registradas devolvieron HTTP 200.
- Se compararon los seis PNG automáticos de Home y Hero con 00. En móvil coincidieron todos los píxeles. En escritorio y tablet las diferencias quedaron dentro de la zona animada del Hero. Sin regresiones observadas. No hay selector de tema todavía. Siguen abiertos los [defectos heredados](../PROJECT_STATUS.md#problemas-pendientes).
- Sin `NEXT_PUBLIC_SITE_URL` se verificaron en la compilación la ausencia de canónicas, el sitemap sin entradas y robots sin enlace al mapa. Hay imagen Open Graph en Home y falta en VisionOps (09). Publicación bloqueada hasta configurar el dominio real, reconstruir y verificar la salida. No se publicó ni se ejecutaron workflows remotos.

## Consolidación de Home

**27/12/2026 · Revisión documental previa a 02 sobre `f068429`**

Lorena aprobó 01B con observaciones. Al comenzar la revisión, el árbol estaba limpio. Las referencias locales `redesign` y `origin/redesign` apuntaban a `f068429`. Se contrastaron la Home y los datos actuales con las [decisiones de diseño](design-vision.md#referencias-de-home).

Se revisaron las láminas de escritorio, móvil y tablet en Midnight y la referencia cromática Sand VII. Los nuevos controles se comprobaron visualmente en PNG. El contador de ejemplo y la barra parcialmente llena no acreditan el funcionamiento del carrusel. La adaptación de Sand se especificó sin generar nuevas láminas.

Se compararon byte a byte los nueve PNG de [referencias de Home](referencias/home/) con sus originales de `out/laminas-03/`. Coincidieron los 22 958 440 bytes. Se comprobaron las dimensiones y la presencia de canal alfa en las cuatro ilustraciones de Lorena.

Se comprobaron los enlaces locales y las anclas de los nueve Markdown del proyecto y del traspaso local. Los bloques automáticos de Next.js y las entradas anteriores de este historial coinciden con `f068429`. Pasaron `npm run format:check` y `git diff --check`. Git avisó de la posible conversión de LF a CRLF en Windows.

La revisión se limita a documentación y materiales de diseño. Se conservan las incidencias de la aplicación y las comprobaciones registradas en [01B](#fase-01b). No se repitieron la compilación, las auditorías de dependencias ni las pruebas de navegador de la aplicación.
