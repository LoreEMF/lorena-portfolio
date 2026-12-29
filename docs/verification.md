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

## Fase 02

**28/12/2026 · Sistema de diseño y temas en `redesign` desde `3a4a988`. Pendiente de revisión y aprobación por Lorena y la conversación de dirección.**

### Punto de recuperación

- **Prompt 04, 27/12.** Quedaron once archivos modificados y [theme.ts](../src/lib/theme.ts) sin seguimiento. Se recuperaron los temas, la cabecera, los estilos, las adaptaciones de SVG y Canvas y las pruebas. El registro original describe un contraste de 2,95:1 en el menú claro de VisionOps a 390 px, problemas de actualización de `theme-color` y una fila mal repintada con densidad 1,5. Se corrigieron en esa conversación.
- **Evidencia original.** Se leyeron los resultados dentro de los informes de `out/fase02/`. `preliminar` no ejecutó casos, `preliminar-chrome` tuvo 30 aciertos y 9 fallos. `chrome`, `final` y la última ejecución `revision` registraron 39/39. Se revisaron las capturas de `antes/` y `revision/`. La comprobación de error provocado y la recuperación de Home mediante «Try again» proceden de 04. Se conservan imágenes del error en ambos temas. En 04B se revisaron las imágenes y el código, sin volver a provocar el error.
- **Continuación 04B, 28/12.** Se revisaron el diff completo, el archivo nuevo y las cuatro láminas vigentes. Se corrigieron el contraste sobre el arte y el foco del índice. Se reforzaron las comprobaciones de nombres y del regreso al inicio. Las evidencias nuevas están en `out/fase02/continuacion/`, ignorada por Git. Los archivos con sufijo `3012` corresponden al diagnóstico anterior a estas correcciones. Para el resultado final usar los de `3014` y el informe de la continuación.

### Controles finales

Windows, Node 22.24.0, npm 10.9.9, Next.js 16.5.3, React 19.3.1, TypeScript 6.0.3, Tailwind 4.3.3, Playwright 1.64.1 y Chrome local 159.0.8154.113. El puerto 3000 pertenecía a otro proceso de Next.js y se dejó activo. Se usó un archivo local de verificación `pruebas.cjs` que hereda la configuración del proyecto y dirige servidor, cliente e informes a ubicaciones aisladas. Sin cambios en dependencias, configuración versionada ni CI.

| Comprobación                                                       | Resultado en 04B                                                                                                                                                                                                                        | Evidencia en `out/fase02/continuacion/`     |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `npm run lint`, `npm run typecheck`                                | Pasaron. Se corrigió un ancho posiblemente indefinido en la prueba nueva antes de repetir los controles.                                                                                                                                | `controles.log`                             |
| `npm run check:content`                                            | Un proyecto real válido y seis grupos de pendientes editoriales.                                                                                                                                                                        | `controles.log`                             |
| `npm run build`                                                    | 8/8. Home estática y VisionOps prerenderizada.                                                                                                                                                                                          | `build.log`                                 |
| Identidad de la compilación                                        | El HTML de Home de los puertos 3013 y 3014 coincidió byte a byte con `.next/server/app/index.html` e incluyó el identificador `ZlZp1fDR5Wl6MGgsMRfEz`.                                                                                  | `build-3013.json`, `build-3014.json`        |
| `npm run test:e2e -- --config=out/fase02/continuacion/pruebas.cjs` | Puerto 3013 sin reutilización. **42 esperadas, 0 inesperadas, 0 omitidas y 0 inestables**. 14 casos por perfil, incluidos los comportamientos anteriores y el recorrido del índice. Aviso de terminal sobre `NO_COLOR` y `FORCE_COLOR`. | `informe/index.html`, `e2e.log`, `pruebas/` |
| `npm run format:check` y `git diff --check`                        | Pasaron. Avisos de Git sobre la eventual conversión de LF a CRLF en Windows.                                                                                                                                                            | `formato.log` y revisión local de Git       |

### Arranque, navegación y movimiento

- Primera visita en Midnight incluso con sistema claro. Se verificaron ambos sentidos, recarga, apertura de otra pestaña del mismo contexto en la ficha, vuelta a Home, preferencia inválida y acceso denegado a almacenamiento. Sin almacenamiento se conserva la selección al navegar dentro del mismo documento. La prueba de reapertura no incluye reiniciar el equipo ni borrar datos.
- En `arranque.json` se registraron 11 muestras en la primera visita en Midnight. Con JavaScript externo retrasado 900 ms en las dos cargas siguientes, Sand estaba aplicado antes de la primera pintura registrada de la ficha y de Home. Las dos series de 12 muestras en Sand mantuvieron fondo y `theme-color`. Sin avisos de hidratación. Se verificó la etiqueta del documento, sin medir el color físico de la barra de cada navegador.
- En `transicion-mcp.json` y `transicion-820.png` se comprobó la apertura circular de 400 ms con el arte detenido. Solo aparecieron las dos combinaciones de texto y fondo en las muestras. El selector mantuvo sus coordenadas, foco y desplazamiento. Cambio directo al emular movimiento reducido y al simular la ausencia de la API.
- Los dos Canvas cambiaron de color y recuperaron los mismos píxeles al volver al tema original en pausa. Se observó actividad con el puntero, suspensión fuera de pantalla y reanudación. Un cambio en pausa produjo un repintado por Canvas y ningún dibujo continuo. En la ficha no quedaron Canvas. Se revisaron la cancelación de fotogramas, las escuchas y los observadores. Se conservan los límites de 30 fps y densidad 1,5.
- Las pruebas de cambio de pestaña con Chrome automatizado siguieron informando `visible`. En `pausa-mcp.json` se simuló `document.hidden` y el evento de visibilidad. Hubo un repintado al sincronizar y ningún bucle durante el intervalo oculto. Queda sin confirmar la suspensión al minimizar una ventana real.

### Contraste sobre el arte

Se usaron como referencia 4,5:1 para texto normal y 3:1 para texto grande y señales visuales necesarias. Axe dejó comprobaciones inconclusas por transparencias, superposición o recorte. Se complementó con estilos calculados, revisión visual y medición de píxeles en Chrome.

En Home se compararon capturas con y sin relleno y sombra de texto en las mismas posiciones, con fuentes listas y movimiento reducido. Se calculó la relación entre el color CSS del texto y el fondo compuesto en los píxeles afectados. La muestra incluyó etiquetas y controles del Hero, encabezado de About, rótulos del retrato y del almacén, y Contact. La inicial decorativa del retrato está oculta a lectores de pantalla y se revisó visualmente por separado.

La primera medición detectó siete fragmentos bajo umbral, entre ellos «PDF to be added» a 768 px con 3,15:1 y 3,03:1. En Sand a 320 px la medición del borde de «ORDER MEETS» incluyó un píxel fuera del fondo protector. Se añadieron 2 px interiores a las etiquetas y se atenuó el dibujo detrás de Contact hasta 800 px. El mismo texto del PDF alcanzó 6,31:1 y 5,06:1 a 768 px.

La comprobación final cubrió **2.040 fragmentos** en ambos temas a 320, 360, 390, 430, 480, 600, 601, 640, 700, 768, 800, 801, 820, 1024, 1100, 1101, 1440, 1600 y 1920 px. Ninguno quedó bajo el umbral correspondiente. Se midieron fondos sólidos de VisionOps y 404 también con el menú abierto. Ver `contraste-3014.json`, `contraste.cjs` y `superficies-mcp.json`.

| Combinación o mínimo observado                                | Midnight |    Sand |
| ------------------------------------------------------------- | -------: | ------: |
| Texto principal sobre fondo                                   |  17,01:1 | 17,01:1 |
| Texto secundario sobre fondo                                  |   7,61:1 |  6,16:1 |
| Texto secundario sobre superficie                             |   7,04:1 |  6,53:1 |
| Números del menú, foco sobre fondo y texto del botón rosa     |   5,77:1 |  5,56:1 |
| Texto del botón rosa al pasar el puntero                      |   6,45:1 |  6,52:1 |
| Contorno del selector sobre fondo                             |   5,50:1 |  3,54:1 |
| Foco sobre superficie                                         |   5,33:1 |  5,89:1 |
| Rótulos del nudo sobre el arte                                |   7,04:1 |  5,71:1 |
| Texto secundario sobre el arte de Contact                     |   6,22:1 |  5,01:1 |
| Texto grande sobre el arte de Contact, incluido el punto rosa |   4,92:1 |  4,74:1 |
| «Illustration · not project output»                           |  17,01:1 | 17,01:1 |

En el diagnóstico, axe capturó en About cuatro contrastes transitorios durante la aparición al desplazar la página. Se repitió la prueba esperando a que la animación existente terminara. Esos avisos desaparecieron. Los mínimos de la tabla son de vistas asentadas, sin garantía sobre todos los fotogramas, ampliaciones o navegadores.

### Nombres accesibles heredados

Diagnóstico histórico de 04B. Los tres casos se corrigieron en el [ajuste posterior](#ajuste-posterior-a-04b).

Los fragmentos que generan los rótulos y sus nombres coinciden línea a línea con `3a4a988`. También coincide el contenido de `portfolio.ts`. Ver `nombres-base.json` y `axe-3014.json`. La auditoría de 01B no incluía la etiqueta `wcag21a`. Al añadirla, axe detectó `label-content-name-mismatch`. Los controles conservan sus nombres anteriores. El texto visible puede resultar difícil de usar como comando de voz.

| Elemento                       | Texto visible                                                                                     | Nombre accesible actual                                                                             | Propuesta pendiente de autorización                                                                                               |
| ------------------------------ | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `.wordmark` en la cabecera     | L.                                                                                                | Lorena Elena Mohanu — home                                                                          | Iniciar el nombre con «L.» y conservar la identificación y el destino.                                                            |
| `.motion-toggle` en Home       | Pause motion, Resume motion o Static artwork                                                      | Pause artwork animation, Resume artwork animation o Animation disabled by reduced motion preference | Usar el texto visible como nombre en cada estado y pasar la explicación del movimiento reducido a una descripción.                |
| `.project-visual-link` en Home | COMPUTER VISION / CONCEPT STUDY, Illustration · not project output y FROM PIXELS TO UNDERSTANDING | Read the VisionOps case study                                                                       | Asociar los tres textos visibles mediante `aria-labelledby` y añadir el destino de VisionOps al nombre. Mantener el aviso exacto. |

El permiso para cambiar etiquetas se limita al selector de tema. Estos tres casos siguen abiertos. La prueba solo anota la regla y el selector correspondientes tras comprobar texto visible y nombre exactos en movimiento reducido. Fallan otros selectores, reglas o pares distintos. Se verificaron además los estados activo y pausado fuera de la batería. Al autorizar las correcciones, actualizar las expectativas y retirar las anotaciones resueltas. **Las 42 pruebas superadas no certifican conformidad WCAG.**

### Inspección visual e interacción

- **Matriz.** Home, VisionOps y 404 en ambos temas a 320, 360, 390, 600, 601, 768, 820, 1024, 1440, 1600 y 1920 px. Sin desbordamiento de página ni solapamiento entre controles de cabecera. Selector de 44 × 44 px en los 66 casos. En `matriz-mcp.json` las seis solicitudes a 601 px devolvieron `innerWidth` de 602 por redondeo. La segunda ejecución `matriz-chrome.json` verificó los anchos exactos. El único error de consola de la matriz fue el HTTP 404 intencionado.
- **Recorridos con Playwright MCP.** En `recorridos-mcp.json`, seis recorridos a 390, 768 y 1440 px, uno por tema y ancho. Se esperaron fuentes, se recorrieron Home y la ficha con rueda y se volvió a Projects. Las apariciones de Home alcanzaron opacidad completa sin forzarlas. Cambios en el Hero pausado y en Contact con foco, posición y ruta estables. Sin avisos de consola ni solicitudes fallidas en estos recorridos. Las capturas automáticas y la auditoría de axe sí fuerzan las apariciones.
- **Teclado.** Se comprobaron salto al contenido, Enter, espacio, Escape, Tab y Mayús+Tab. Se mantuvo la cabecera visible para cambiar de tema desde cualquier sección. El menú se cierra al salir de la cabecera para dejar libre el destino. El índice seguía recortando enlaces parcialmente visibles al tabular. Se añadió ajuste horizontal al foco y espacio inferior para los contornos. Se repitieron ambos sentidos a 390, 600 y 601 px. Son ajustes de integración. La cabecera compactable, las rutas y los destinos actuales siguen fuera de 02.
- **Imágenes.** En `midnight/` y `sand/` de la continuación hay vistas de Contact desde 320 px, del menú, del índice y del selector enfocado a 820 y 1600 px. Ver también `extremos-mcp.json`. Se mantienen en `out/fase02/revision/` las vistas completas anteriores, las de error, 404 y el retrato a 320 y 360 px. El rótulo del retrato provisional aún se superpone a la inicial a esos dos anchos. Se mantiene la revisión de composición en 07.

Al terminar 04B quedaban pendientes la revisión humana, la autorización sobre etiquetas, Projects activo en 404, el retorno a Home desde el pie de VisionOps, la imagen social de la ficha, la comprobación en dispositivos físicos y la publicación con dominio real. Sin ejecución de CI remota, despliegue, commit ni inicio de la Fase 03.

### Ajuste posterior a 04B

**28/12/2026 · Fase 02 pendiente de aprobación.** Lorena indicó que el barrido circular le producía mareo y pidió corregir los tres nombres accesibles.

- **Temas.** Se retiró la apertura circular en ambos sentidos. La página cambia de paleta al pulsar el selector. Solo los iconos intercambian su opacidad durante 200 ms. Con movimiento reducido el cambio es inmediato también en el botón.
- **Nombres.** La marca empieza por «L.» y conserva nombre y destino. El botón del nudo toma su nombre del texto visible. En movimiento reducido se anuncia «Static artwork» con el motivo como descripción y sin estado pulsado. Al desactivar esa preferencia se recupera la pausa manual. El enlace de VisionOps incluye el destino y los rótulos visibles. El SVG conserva su descripción en la ficha.
- **Accesibilidad.** Se eliminaron las tres excepciones de axe. Al obtener el nombre del contenido del propio control, la regla `label-content-name-mismatch` puede figurar como no aplicable. Se comprobaron también los nombres calculados por el navegador y la descripción del botón.
- **Chrome local.** Compilación `khB-cX5awTAruNxCWTfH_`. Se probaron ambos sentidos a 320, 360, 390, 600, 601, 768, 820, 1024, 1440, 1600 y 1920 px. En los 22 cambios se mantuvieron el foco, el área de 44 × 44 px y la distribución de cabecera sin solapamiento ni desbordamiento de página. Se comprobaron los tres estados del arte a 390 px en los dos temas. Evidencias en `out/fase02/ajustes/final/temas-y-nombres.json` y capturas del selector con foco en esa carpeta.
- **Controles.** Pasaron lint, tipos, contenido, compilación, las 42 pruebas en tres perfiles sin excepciones de axe, formato y `git diff --check`. El informe de esta versión está en `out/fase02/ajustes/final/informe/index.html`. La prueba del nudo comprueba además que la pausa manual sobrevive a activar y desactivar el movimiento reducido.
- **Límites.** Se revisó el árbol de accesibilidad en Chrome. Quedan sin probar un lector de pantalla real y otros motores. La comodidad del nuevo cambio requiere la valoración personal de Lorena.

## Fase 03

**28–29/12/2026 · Arquitectura multipágina y cabecera en `redesign`. Pendiente de revisión de Lorena y dirección.** Lorena aprobó previamente la Fase 02 y realizó su commit `36a3b94`. El estado inicial de Git estaba limpio. Las referencias a la aprobación pendiente en 04B describen aquel momento.

### Alcance y entorno

- Windows, Node 22.24.0 de fnm y npm 10.9.9 en el proceso de verificación. La consola sin perfil arrancaba con Node 20.17.0 y npm 10.8.2. Sin cambios globales. Next.js 16.5.3, React 19.3.1 y Chrome local 159.0.8154.113. Se contrastaron las guías instaladas con Context7, cuya referencia de Next.js 16 más próxima disponible era 16.4.5.
- Se reprodujeron las incidencias originales con Playwright MCP en el puerto 3103 y la compilación anterior `khB-cX5awTAruNxCWTfH_`. La 404 marcaba Projects y «Back to top» de la ficha abría `/#home`. Capturas en `out/fase03/antes/`.
- La [arquitectura](architecture.md#migración-de-la-navegación) describe las rutas, marcadores y responsabilidades resultantes. Se conservó una única tarjeta real de VisionOps y su aviso «Illustration · not project output». Sin cambios en los datos profesionales, componentes artísticos ni gestión del tema.
- Evidencias finales en **`out/fase03/cierre/`**, ignoradas por Git. En esa carpeta, `identidad.json` compara la respuesta en 127.0.0.1:3000 con el HTML de `.next/server/app/`. Las cinco direcciones válidas y las dos 404 coincidieron byte por byte y contenían el identificador `l_N-es4s-BRPutCkUG76r`. Se comprobó el puerto antes de iniciar el servidor y se usó ese mismo servidor para las pruebas.

### Resultados técnicos

| Control                                                  | Resultado                                                             | Evidencia local                             |
| -------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------- |
| `npm run lint` y `npm run typecheck`                     | Pasaron                                                               | `lint.log`, `typecheck.log`                 |
| `npm run check:content`                                  | Un proyecto real válido y seis grupos de pendientes editoriales       | `check-content.log`                         |
| `npm run build`                                          | 11/11 salidas. Rutas principales estáticas y VisionOps prerenderizada | `build.log`                                 |
| `npm run test:e2e -- --output=out/fase03/cierre/pruebas` | 63/63 en 3,3 min. 21 casos en cada perfil, sin excepciones de axe     | `e2e.log`, `informe/index.html`, `pruebas/` |
| `npm run format:check` y `git diff --check`              | Pasaron                                                               | `format-check.log`, `git-check.txt`         |

Los intentos restringidos de compilación y ejecución del navegador encontraron `spawn EPERM` en Windows. Se repitieron con el permiso de ejecución local. El aviso de `NO_COLOR` frente a `FORCE_COLOR` afecta al color de la terminal. Git avisa de posible conversión LF/CRLF.

**Regresiones detectadas y corregidas durante 03.** En el primer ensayo, Atrás desde Projects recuperaba la URL de la selección sin restaurar Home. Se cambió a `SectionLink` con foco explícito. El espacio de desplazamiento reservado en la raíz provocaba que pulsar el selector moviese la página en los tres perfiles (60/63 en `out/fase03/diagnostico/`). Se reservó espacio únicamente en los destinos del contenido. La siguiente ejecución pasó 63/63 en `out/fase03/validacion/`. En esa revisión se detectó que el contorno del foco móvil rozaba el borde superior. El contorno final queda a 2 px del control. Una prueba de teclado comprueba el espacio disponible para marca, selector y menú.

### Comportamiento y revisión visual

- **Cobertura.** Se inspeccionaron las cuatro láminas vigentes y se recorrieron ambos temas a 320, 360, 390, 600, 601, 759, 760, 761, 768, 820, 1024, 1440, 1600 y 1920 px. En `matriz-mcp-midnight.json` y `matriz-mcp-sand.json` hay 196 combinaciones de las cinco rutas y dos errores 404. MCP redondeó 601 a 602 y 761 a 762 px en 28 casos. Se complementaron con `anchos-chrome.json`, 224 combinaciones exactas al incluir `/about#skills`. Un h1 por vista, selector de 44 × 44 px, sin desbordamientos de página ni solapamientos de los controles medidos. Las 404 intencionadas generaron las respuestas HTTP esperadas.
- **Recorridos.** Los seis archivos `navegacion-<tema>-<ancho>.json` incluyen 390, 820 y 1600 px, con espera de fuentes, rueda, teclado y Atrás/Adelante. Se comprobó el estado de las apariciones durante el desplazamiento natural, sin forzarlas. Las capturas automáticas de Home y axe sí fuerzan la visibilidad. Las imágenes de MCP están organizadas en carpetas por tema y ancho.
- **Cabecera.** En `estabilidad-teclado.json` se registraron los dos sentidos del cambio cerca de 96 y 24 px. A 1600 px la cabecera pasó de 87 a 64 px y volvió a 87. El inicio de `main` se mantuvo a 87 px del origen del documento. Los enlaces conservaron sus coordenadas. Al ocultarse «Let’s talk» con foco, el selector lo recibió. A 820 px la altura cambió de 70 a 64 px y a 390 se mantuvo en 59 px. El menú muestra 01–04, permite cambiar de tema, se cierra al salir, navegar o cruzar el corte y devuelve el foco al pulsar Escape. Se comprobó la altura de 280 px en pruebas y 320 px en MCP. «Resources» quedó enfocado y visible a 600 px.
- **Contraste y movimiento.** Sobre el fondo de cabecera se midieron 17,01:1 para navegación y 5,77:1 en Midnight o 5,56:1 en Sand para el acento y los números. Con movimiento reducido se midieron 0 s en la barra y los iconos, y se leyó «Static artwork». El zoom de pellizco emulado a 2× dejó 410 px visuales sobre 820 de distribución (`zoom.json`). No equivale al zoom de escritorio.
- **Temas y arte.** En `arranque-canvas.json` hay 15 muestras por carga. El fondo y `theme-color` ya coincidían antes de la primera pintura registrada de Home en Midnight y la ficha en Sand con los scripts externos retrasados. El contador de borrados de Canvas registró dibujos activos, cero en pausa, cero fuera de pantalla, reanudación, cero después de navegar a About y ningún Canvas restante. En `recuperacion.json`, un fallo transitorio provocado solo en el navegador al inicializar el nudo mostró la pantalla de error con cabecera y pie en ambos temas. «Try again» recuperó Home, sus dos Canvas y la paleta. El error intencionado se registró por separado.
- **SEO.** Títulos específicos sin nombre duplicado, descripción, 404 con `noindex`, imagen social general, robots y sitemap sin dominio real. Sin canónicas ni entradas de sitemap en la compilación local. La comprobación aislada en `out/fase03/validacion/seo-aislado.json` ejercitó las funciones sin URL, con una inválida y con el origen local del servidor. Este último devolvió las cinco rutas y la referencia a sitemap. No se modificó `.env.local`.

**Límites.** Se conserva el solapamiento heredado del retrato geométrico a 320 y 360 px para 07. Pendientes la imagen Open Graph específica de VisionOps en 09 y la verificación con URL real en 11. Las pruebas automáticas y manuales en Chrome local no certifican WCAG. Sin lector de pantalla real, otros motores, equipos físicos, minimización de ventana real, CI remota ni despliegue. La comodidad del cambio de altura requiere la valoración de Lorena.

## Prompt 05B

**29/12/2026 · Cierre técnico de la Fase 03.** Dirección y Lorena revisaron la implementación del Prompt 05 descrita arriba. Lorena la aprobó después de aquel informe. La supervisión final de 05B y el commit personal de Lorena siguen pendientes.

### Diagnóstico y correcciones

- **Foco al cambiar de disposición.** En Home con teclado, Chrome dejó el foco en `body` al ocultar el botón de apertura o cierre, un enlace móvil, un enlace de escritorio o «Let’s talk». El evento de pérdida de foco llegó unas veces antes y otras después del aviso del cambio de anchura. En [la cabecera](../src/components/site-header.tsx) se aprovecha `onBlur` y se comprueba la disposición si no hay un nuevo destinatario. Al pasar a escritorio se enfoca el mismo enlace o, desde el botón, la página activa con Home como respaldo. Al pasar a móvil se enfoca el botón del menú cerrado. Se usa `preventScroll`, sin guardar el último foco. Se conservan el selector, la marca, el contenido y la compactación por desplazamiento.
- **Marcadores.** En la versión aprobada solo `#home` conservaba la consulta al entrar directamente. Con Home abierta la perdían los cinco. El [mapa compartido](../src/lib/site.ts) separa ruta y fragmento. El script temprano y la cabecera intercalan `location.search` sin volver a codificar los valores ni alterar su orden.
- **Atrás desde un marcador.** Al escribir primero `#top` sobre Home ya abierta, Chrome podía crear una entrada sin estado del enrutador. Tras migrar a About, Atrás restauraba la dirección de Home y dejaba About en pantalla. La prueba reforzada falló al comprobar el contenido. Solo si se sale de esa entrada nativa hacia un marcador antiguo que cambia de página, la cabecera usa `location.replace` para que el navegador restaure el documento. Se mantiene `router.replace` en los demás cambios posteriores. No se modifican las entradas de fragmentos ajenos ni la restauración global.

### Pruebas y evidencias

Las evidencias locales se guardan en `out/fase03/05B/`. El informe original de 03 conserva sus 63 pruebas. En [la batería](../tests/portfolio.spec.ts) se añadieron cinco casos por perfil para el foco que debe cambiar, el que debe conservarse, la entrada inicial, el cambio de fragmento y las anclas actuales o desconocidas. En la compilación anterior fallaron tres de los cinco en escritorio (`antes/rojo.log`). En una primera pasada de 05B pasaron 78 pruebas, pero la comprobación adicional del contenido al volver a Home reveló el caso de historial (`diagnostico/atras.log`).

- **Entorno y compilación.** Windows, Node 22.24.0 de fnm y npm 10.9.9 solo para el proceso. Chrome local 159.0.8154.113. Se dejó intacto el servidor del puerto 3000. Se comparó la compilación anterior `l_N-es4s-BRPutCkUG76r` en 3055 con la final `7PA_3Ji_PhO07VKLsvExq` en 3056. Las cinco rutas de cada servidor coincidieron byte por byte con su HTML local. `puerto.cjs` reutiliza la configuración de Playwright en la carpeta ignorada y dirige las pruebas al servidor verificado.
- **Controles finales.** Lint, tipos, contenido, compilación de 11/11 salidas, E2E, formato y `git diff --check` superados. **78/78** en Chrome, 26 por perfil, sin fallos, inestables, omisiones ni exclusiones nuevas de axe. Registros en `final/`. Los intentos restringidos con `spawn EPERM` se repitieron con permiso de ejecución local.
- **Playwright MCP.** Midnight y Sand a 390, 600, 601, 759, 760, 761, 820 y 1440 px efectivos. Se utilizó Chrome sin interfaz desde MCP para evitar que la ventana redondeara 601 y 761 px. Se comprobaron Tab, Mayús+Tab, Escape, menú cerrado al cruzar el límite, foco visible, altura móvil de 59 px, umbrales de 96 y 24 px, tema persistente e iconos a 200 ms o 0 con movimiento reducido. La variación vertical por redimensionar coincidió con los controles sin foco de navegación.
- **Enlaces.** Treinta recorridos de los cinco marcadores por las dos vías, diez sin consulta en Midnight y veinte con consulta repartidos entre Midnight y Sand. Se comprobaron URL, página, recarga, Atrás, Adelante y visibilidad de Skills. Se conservó `?origen=cv&tag=data&tag=ai&nombre=Data%20Science`. Sin bucles, errores de consola ni de hidratación observados. Hubo cancelaciones de precargas e iconos al encadenar navegaciones. En el recorrido pausado de `final/red-mcp.json` se registraron 56 respuestas correctas y ninguna solicitud fallida.

**Límites.** Si se escribe `#top` manualmente en Home ya abierta y se sigue un enlace ordinario a About o Projects, Atrás puede recuperar la URL de Home sin su contenido. Se reprodujo sin usar marcadores antiguos. Se deja fuera de 05B la gestión general de entradas nativas sin estado. El recorrido con los enlaces internos de la aplicación funcionó. La sustitución de documento depende del almacenamiento para recuperar el tema. No se verificaron otros motores, lector de pantalla, dispositivos físicos, CI ni despliegue. Véase `out/fase03/05B/INFORME.md` para la revisión final.

## Prompt 05C

**29/12/2026 · Fase 03, pendiente de supervisión final de dirección y Lorena.** La Fase 02 está aprobada en `36a3b94`. Lorena aprobó la implementación de 03 y dirección revisó y aprobó técnicamente 05B. Después, Lorena detectó la flecha diagonal del pie y el fallo al repetir «Back to top». Dirección confirmó ambos problemas y amplió el diagnóstico a otros enlaces de sección. El commit sigue a cargo de Lorena.

### Diagnóstico y corrección

- **Referencia.** Coincidieron las 23 huellas de 05B. En Windows se usaron Node 22.24.0 de fnm y npm 10.9.9 solo para el proceso. Se mantuvo intacto el servidor existente en 3000. Las cinco rutas de producción coincidieron byte por byte con el HTML local de `7PA_3Ji_PhO07VKLsvExq` en 3071 y de `RtsvrfuDXeZOpwlTBfOQR` en 3072. Se comprobó la interacción con el selector de tema y el cambio de página sin recargar el documento.
- **Desplazamiento.** En Home a 1280 × 560, con 05B el primer retorno pasó de 1815 a 0 px. Después de volver al pie, el segundo y el tercero dejaron la vista en 1815 px con foco en `#top`. Next.js 16.5.3 fuerza el desplazamiento al cambiar el fragmento. Si el mismo destino existe y ya figura en la URL, [SectionLink](../src/components/section-link.tsx) cancela la navegación redundante en `onNavigate` y llama a `scrollIntoView()`. Conserva el foco con `preventScroll`, la navegación de cliente para fragmentos distintos y las reglas de movimiento y márgenes de CSS.
- **Flecha.** [Arrow](../src/components/ui/icon.tsx) incorpora la rotación de −90° que usa únicamente el [pie](../src/components/site-footer.tsx). Se comprobaron la orientación vertical, el contorno de teclado y el subrayado al pasar el ratón.

### Pruebas y evidencias

- **Regresión.** Los diez casos nuevos de [Playwright](../tests/portfolio.spec.ts) fallaron sobre 05B en escritorio por la posición real y pasaron los diez sobre 05C. Se verifican tres retornos por ruta, entrada directa con `#top` por teclado, repetición y alternancia de enlaces a la selección, Skills, Architecture y Evidence. Los clics usan `scroll: "none"` tras situar el enlace en pantalla. Se comprueban también consultas, historial y contenido tras Atrás y Adelante.
- **Controles finales.** Lint, tipos, contenido, compilación de 11/11 salidas, E2E, formato y `git diff --check` superados. **108/108** en Chrome, 36 por perfil, sin fallos, inestables, omisiones ni exclusiones nuevas de axe. Se repitieron con permiso local los procesos bloqueados por `spawn EPERM`. Se verificó de nuevo la identidad de las cinco rutas después de las pruebas y se cerraron ambos servidores temporales.
- **Revisión local.** Playwright MCP indicó sesión ocupada. Se usó Playwright 1.64.1 con Chrome 159.0.8154.113 aislado. Midnight y Sand a 390, 759, 760, 820, 1280 y 1440 px, distribuyendo ratón, teclado, tacto emulado y movimiento reducido. Las cinco rutas regresaron tres veces a 0 px a 1280 × 560 y 390 × 490. Los dos enlaces de Home, Skills, los nueve destinos del índice y «Skip to content» funcionaron al repetir. Se comprobó Ctrl+clic y la recarga de la selección. Sin errores de consola o hidratación ni desbordamiento horizontal en estos recorridos.

**Límites.** Antes y después de 05C se reprodujo el caso independiente de escribir `#top` manualmente sobre Home abierta, seguir un enlace ordinario a Projects y pulsar Atrás. La URL volvió a Home con Projects aún en pantalla. Con acceso directo o enlace interno se recuperó Home. La revisión de la entrada manual queda en 11. Sin otros motores, lector de pantalla, dispositivos físicos, CI ni despliegue. Informe y evidencias locales en `out/fase03/05C/INFORME.md`.

**Cierre posterior.** Lorena aprobó 03 con las correcciones 05B y 05C en `4c65a37`. La revisión pendiente en la entrada anterior quedó completada.

## Fase 04

**29/12/2026 · Preparación de recursos sobre `4c65a37` en `redesign`. Pendiente de supervisión y aprobación de Lorena.** Se examinaron las [cuatro láminas](design-vision.md#referencias-de-home), los cuatro PNG anteriores, los aprobados por Lorena en 04A y sus [derivados](design-vision.md#ilustraciones-y-conservación). Las copias en `docs/referencias/home/recursos/04a-corazon/` son idénticas byte por byte y por SHA-256 a `out/fase04A/`. Frente a los personajes anteriores solo cambió el RGB en la zona del collar.

| Postura y tema   | Píxeles     | PNG en bytes | WebP en bytes | Píxeles con alfa parcial |
| ---------------- | ----------- | -----------: | ------------: | -----------------------: |
| Hero Midnight    | 1122 × 1402 |    1 506 952 |       769 222 |                  575 731 |
| Hero Sand        | 1122 × 1402 |    1 450 054 |       754 146 |                  563 360 |
| Contact Midnight | 1254 × 1254 |    2 537 168 |     1 298 516 |                  936 284 |
| Contact Sand     | 1254 × 1254 |    2 420 318 |     1 282 818 |                  929 811 |

Sharp 0.35.6 y libwebp 1.6.0, esfuerzo 6 y calidad de alfa 100. Frente a WebP de calidad 90, 95 y 98 con `smartSubsample`, se eligió **WebP sin pérdida** para conservar el contraste del oro y los destellos de la piedra. De 7 914 492 a 4 104 702 bytes en total, un 48,14 % menos. Sin reescalado, recorte ni fondo añadido. Sharp decodificó sRGB sin perfil ICC, con alfa idéntico en cada píxel y cambios RGB solo donde el alfa vale cero.

Playwright MCP en visor aislado con Chrome. Fondos Midnight y Sand, cuadrícula, ampliaciones, superposición y cambio directo a tamaño nativo y a 1600, 820 y 390 px. Densidades 1× y 2× en escritorio y tablet, 1× y 3× en móvil. Sin recortes ni halos nuevos. En Canvas, alfa nativo idéntico y diferencias de hasta 1 nivel RGB sobre 255 al componer a tamaño nativo y 2 al escalar. A 390 px el corazón mide aproximadamente 3 px CSS en cada postura. Las facetas se distinguen mejor al ampliar.

### Apoyos para 05 y 06

Coordenadas orientativas (x, y) en el lienzo completo desde arriba a la izquierda. Se eligieron zonas visualmente y se midió el borde inferior con alfa ≥ 128. La pinza es una estimación del hueco entre dedos. Los porcentajes se calculan sobre el ancho y el alto de Midnight.

| Referencia                    | Midnight en px | Sand en px | x, y en %     |
| ----------------------------- | -------------- | ---------- | ------------- |
| Hero · palma                  | 180, 797       | 180, 797   | 16,04 · 56,85 |
| Hero · asiento                | 600, 823       | 600, 822   | 53,48 · 58,70 |
| Hero · índice                 | 1065, 808      | 1067, 807  | 94,92 · 57,63 |
| Hero · pie a la izquierda     | 140, 1208      | 140, 1208  | 12,48 · 86,16 |
| Hero · pie inferior           | 423, 1388      | 424, 1388  | 37,70 · 99,00 |
| Contact · antebrazo           | 330, 1212      | 330, 1211  | 26,32 · 96,65 |
| Contact · base de la manga    | 480, 1202      | 480, 1201  | 38,28 · 95,85 |
| Contact · dedos inferiores    | 805, 1225      | 805, 1224  | 64,19 · 97,69 |
| Contact · pinza para el botón | 1175, 651      | 1175, 651  | 93,70 · 51,91 |

La intersección sobre la unión de las siluetas con alfa ≥ 128 alcanza el 96,83 % en Hero y el 98,28 % en Contact. Las variaciones en rizos, manga e índice proceden de los maestros. Mantener la misma caja por postura. Las láminas sugieren anchos de 506, 350 y 211 px para Hero y 340, 259 y 190 px para Contact, respectivamente. Faltan la validación con la curva, el botón y el pie, además de la carga adaptable por tema.

### Controles de 04

Node 22.24.0 de fnm y npm 10.9.9. Lint, tipos, contenido, compilación de 11/11 salidas y **108/108** pruebas en Chrome, 36 por perfil. Se usó permiso local ante `spawn EPERM` en la compilación y Chrome. En 3000 libre, con reutilización desactivada, los HTML de cinco páginas coincidieron con la compilación `7fbNn34pbR3eKdoeUenev` durante las pruebas. Las cuatro [rutas públicas](architecture.md#ilustraciones-preparadas-en-04) devolvieron 200, `image/webp`, dimensiones y SHA-256 correctos, con decodificación satisfactoria. Las capturas de Home con movimiento reducido a 390, 820 y 1600 px en ambos temas coincidieron píxel a píxel con la compilación anterior. Sin cambios en la aplicación. Informe y evidencias en `out/fase04/`, excluido de Git.
