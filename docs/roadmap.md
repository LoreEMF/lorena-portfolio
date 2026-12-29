# Hoja de ruta

La secuencia 00–11 está aprobada como planificación. El [estado del proyecto](../PROJECT_STATUS.md) indica qué se ha hecho, qué está pendiente y qué conversación corresponde abrir. Cada encargo delimita lo autorizado. La fase futura es opcional.

Para preparar una fase, lee el protocolo y salta a su ficha desde la tabla de estado. Las **skills** son guías locales que indican a Codex cómo abordar una tarea. Los **MCP** permiten usar herramientas conectadas, como un navegador o una consulta de documentación. Los que se indican en cada fase son recomendaciones.

## Protocolo para cada conversación

Trabajar una fase y un prompt cada vez. Dirección y supervisión revisan por defecto en modo de solo lectura. Preparar el prompt cuando Lorena lo pida, implementar en una conversación separada y contrastar el informe con los archivos, el diff y las evidencias. Si hace falta una corrección, acotarla antes de seguir. Lorena aprueba la fase y realiza el commit.

### Antes de empezar

1. Leer [AGENTS.md](../AGENTS.md).
2. Leer [PROJECT_STATUS.md](../PROJECT_STATUS.md) e identificar el último punto de recuperación y los cambios locales.
3. Leer la fase correspondiente aquí, sus dependencias y sus exclusiones.
4. Consultar solo lo necesario de [visión](design-vision.md), [sistema visual](design-system.md), [arquitectura](architecture.md), [historial](verification.md) o [manual](../documentacion.md).
5. Examinar los archivos realmente afectados y quién consume sus datos.
6. Comprobar `git status --short --branch` y `git log -1 --oneline`. Distinguir cambios previos de los propios.
7. Leer las [skills locales](../.agents/skills/) recomendadas para ese alcance.
8. Antes de escribir código, leer la guía aplicable en `node_modules/next/dist/docs/`. Respetar las advertencias de la versión instalada.

### Durante el trabajo

- Convertir el encargo en resultados observables. Conservar el trabajo existente, reutilizar componentes y evitar duplicar datos. Explicar a Lorena las decisiones que afecten al resultado.
- Mantener la web en inglés y los documentos explicativos en español. Comprobar contenido real y estados sin datos. Las referencias visuales no acreditan experiencia ni resultados.
- Elegir las herramientas según la fase. Usar **Context7 MCP** para las consultas de bibliotecas, herramientas, servicios o API conforme a las instrucciones del proyecto. Antes de programar, contrastar las guías de Next.js instaladas. No enviar datos personales, credenciales ni código privado. **Playwright MCP** permite comprobar la interfaz local de forma interactiva. Es distinto de la batería automática `npm run test:e2e`.
- Distinguir incidencias heredadas de regresiones. Para cada defecto anotar ruta, ancho y tema aplicables, pasos, resultado esperado, observación e impacto. Repetir el caso original para justificar su cierre.

### Comprobaciones de implementación

Tras cambios sustanciales de implementación ejecutar las comprobaciones aplicables. Se agrupan aquí para las fases siguientes.

```bash
npm run lint
npm run typecheck
npm run check:content
npm run build
npm run test:e2e
npm run format:check
```

- Usar Node compatible. Para probar la compilación recién generada, comprobar antes qué escucha en el puerto 3000. Playwright puede reutilizar un servidor local. Usar Chrome instalado o `PLAYWRIGHT_CHANNEL=chromium` con Chromium disponible.
- Con Playwright MCP revisar visualmente lo modificado. Esperar las fuentes, desplazarse con naturalidad y comprobar ambos temas una vez implementados. Cubrir los anchos pertinentes de **320, 390, 600, 601, 768, 1024, 1440 y 1920 px**. Añadir el ancho original de cada defecto, incluido 360 px para el retrato. En Home comparar también con las [láminas aprobadas](design-vision.md#referencias-de-home) a 390, 820 y 1600 px.
- Usar Tab, Mayús+Tab, Enter, espacio y Escape según el control. Revisar foco visible, orden, salto al contenido, menú móvil, nombres accesibles, contraste, movimiento reducido, desbordamiento, consola y solicitudes fallidas. Combinar axe con revisión manual.
- Para documentación, limitarse a revisión, formato, enlaces, rutas y Git según el alcance. Una auditoría de solo lectura puede entregar su informe sin editar el estado.

### Al cerrar

Contrastar cada criterio con un resultado observado o una laguna explícita. Revisar el diff y los archivos nuevos. Cuando se permitan cambios documentales, actualizar [estado](../PROJECT_STATUS.md) y registrar verificaciones relevantes con fecha, procedencia y límites. No hacer commits, push, publicaciones ni cambios externos sin permiso expreso.

En cada prompt indicar rol, objetivo, estado previo, referencias, skills y MCP pertinentes, tareas, archivos autorizados, exclusiones y excepciones. Señalar decisiones cerradas, criterios de aceptación, pruebas, revisión visual, permiso documental e informe de continuidad con evidencias. Enlazar las guías para evitar duplicarlas. Un plan pendiente no inicia la fase siguiente.

## Fase 00. Auditoría técnica inicial

**Objetivo y alcance** · Establecer una referencia reproducible antes del rediseño. Dependía del repositorio local, dependencias instaladas, navegador y entorno compatible.

- **Tareas y archivos** · Inventariar Git, imágenes, skills, `package.json`, `package-lock.json`, `.nvmrc`, CI, `src/` y `tests/`. Revisar dependencias, rutas, accesibilidad y Canvas sin cambiar fuentes.
- **Skills y MCP recomendados** · `code-review`, `frontend-review` y `pre-release`. Playwright MCP para contrastar la interfaz.
- **Comprobaciones y aceptación** · Contrastar versiones, controles de implementación, ambas auditorías npm y recorridos en navegador. Identificar referencia, incidencias y límites con pruebas fechadas.
- **Resultado** · Informe [PREPARADO CON OBSERVACIONES](verification.md#fase-00) en `9947390`. Quedaron fuera los arreglos, el rediseño y la publicación.

## Fase 01. Documentación y dirección del proyecto

**Objetivo y alcance** · Hacer posible el relevo entre chats con la auditoría 00, las referencias originales, las decisiones de Lorena y el estado leído del repositorio.

- **Tareas y archivos** · Actualizar `AGENTS.md`, `PROJECT_STATUS.md`, `README.md`, `documentacion.md` y `docs/verification.md`. Crear `docs/design-vision.md`, `docs/design-system.md`, `docs/architecture.md` y `docs/roadmap.md`.
- **Skills y MCP recomendados** · Las cinco skills locales como criterios de planificación y revisión. Context7 solo ante dudas técnicas y Playwright MCP solo si faltan evidencias de comportamiento.
- **Comprobaciones y aceptación** · Revisar los nueve Markdown, enlaces, rutas, formato, coherencia, bloques automáticos de Next.js, `git diff --check` y estado de Git. Distinguir auditoría previa de comprobaciones propias, decisiones de propuestas y web actual de objetivo.
- **Resultado esperado** · Documentación lista para revisión de la propietaria. Quedan fuera implementación, imágenes, configuración, dependencias, ramas y comienzo de 01B.

## Fase 01B. Mantenimiento técnico

**Objetivo y alcance** · Preparar un entorno estable antes del rediseño. Partir del inventario de 00 y del estado actualizado en 01. Confirmar el alcance de mantenimiento autorizado.

- **Tareas** · Resolver el Node predeterminado incompatible con `engines` y comprobarlo en una terminal nueva. Contrastar `.nvmrc` con CI. Repetir `npm audit` y `npm audit --omit=dev`. Rastrear `cross-spawn`, `minimatch` y `semver` por versión y cadena con `npm explain`. Evaluar mantenimiento de ESLint y compatibilidad con `eslint-config-next`.
- **Tareas de Git** · Trabajar en `redesign`, creada por Lorena a partir de `7525152`. Verificar las exclusiones de `.playwright-mcp/` y `.github/modernize/.runtime/`, ya contempladas por Prettier.
- **Archivos previstos** · `.nvmrc`, `package.json`, `package-lock.json`, `eslint.config.mjs`, `.gitignore`, `.prettierignore` y `.github/workflows/ci.yml` según diagnóstico.
- **Skills y MCP recomendados** · `pre-release` y `code-review`. Context7 para compatibilidad dudosa y Playwright MCP si hay regresiones visibles.
- **Comprobaciones y aceptación** · Comparar versiones y avisos antes y después, justificar cada cambio o aplazamiento, comprobar exclusiones con `git check-ignore` y repetir los controles de implementación. Verificar instalación reproducible en un entorno limpio cuando proceda.
- **Resultado** · [Mantenimiento aprobado con observaciones](verification.md#fase-01b) en `f068429`. Permanecen abiertos los [pendientes técnicos](../PROJECT_STATUS.md#problemas-pendientes). El rediseño sigue sin implementar.

## Fase 02. Sistema de diseño y temas

**Objetivo y alcance** · Aplicar en las vistas existentes los [temas aprobados](design-system.md#temas-globales-aprobados), las tres tipografías locales y los estilos compartidos. Empezar en Midnight y recordar el tema elegido. Mantener el fondo del tema durante todo el desplazamiento.

- **Tareas y archivos** · Unificar colores repetidos en `src/app/globals.css`, SVG y Canvas de `src/components/art/` y los iconos. Revisar `src/app/layout.tsx`, `src/components/site-header.tsx`, pie y pruebas. Incorporar el selector visible incluso con el menú móvil cerrado. Mostrar el sol en Midnight y la luna en Sand con el punto rosa. Resolver el contraste de la numeración móvil en claro y comprobar secundarios, bordes y foco.
- **Skills y MCP recomendados** · `ui-design`, `feature-development` y `frontend-review`. Playwright MCP para tema y contraste. Context7 si hay dudas de hidratación.
- **Comprobaciones y aceptación** · Aplicar los controles comunes. Probar primera visita, cambio por teclado conservando foco y posición, navegación a la ficha y regreso, recarga, nueva visita, almacenamiento no disponible, movimiento reducido, menú claro abierto y Canvas pausado. Medir contrastes y comprobar que el tema permanece sin destellos ni errores al activar React.
- **Resultado esperado** · Dos temas coherentes en las vistas existentes. Quedan fuera las nuevas rutas, la cabecera compactable, los recursos de producción, el nuevo Hero, el cambio de textos y el carrusel.

## Fase 03. Arquitectura multipágina y navegación

**Objetivo y alcance** · Con los temas de 02, habilitar las rutas y el [flujo de navegación](architecture.md#migración-de-la-navegación) con contenido reutilizado.

- **Tareas y archivos** · Crear `src/app/about/page.tsx`, `src/app/projects/page.tsx` y `src/app/contact/page.tsx`. Migrar anclas entre páginas en `src/lib/site.ts`, cabecera, pie, Home y ficha. Revisar layout, 404, sitemap y `tests/portfolio.spec.ts`.
- **Tareas de accesibilidad** · Corregir el foco oculto al tabular con menú móvil abierto, la selección incorrecta en 404 y «Back to top» de VisionOps que ahora vuelve a Home. Conservar anclas internas útiles.
- **Skills y MCP recomendados** · `feature-development`, `frontend-review` y `code-review`. Playwright MCP para navegación y foco. Context7 ante dudas de rutas.
- **Comprobaciones y aceptación** · Adaptar las pruebas al cambiar los destinos. Ejecutar controles comunes y recorrer Home → Projects → VisionOps → Projects. Probar acceso directo, Atrás, recarga, misma pestaña, 404 sin selección falsa, retorno arriba sin salir de la ficha y Tab/Escape a 390, 600 y 601 px según el menú visible.
- **Cabecera durante el desplazamiento** · Implementar la [cabecera aprobada](design-system.md#cabecera-y-navegación). Comprobar la compactación en escritorio, los enlaces estables y el menú compacto en móvil. El selector debe seguir disponible y la cabecera debe dejar visibles las anclas y el foco. Confirmar los destinos de las acciones del Hero.
- **Resultado esperado** · Páginas navegables y pruebas alineadas. Quedan fuera el diseño final de cada módulo y la creación de contenido.

## Fase 04A. Collar de corazón

Lorena aprobó primero Contact Midnight y después los cuatro PNG independientes con su collar de corazón. Se conservan las versiones anteriores y las láminas de composición. Los [maestros definitivos](design-vision.md#ilustraciones-y-conservación) proceden de `out/fase04A/`. Etapa creativa completada y aprobada antes de 04.

## Fase 04. Preparación de ilustraciones de Lorena

**Objetivo y alcance** · Preparar para 05 y 06 las cuatro [ilustraciones de Hero y cierre](design-vision.md#ilustraciones-y-conservación) de Midnight y Sand.

- **Tareas y archivos** · Conservar los cuatro PNG de 04A en `docs/referencias/home/recursos/04a-corazon/`, verificar SHA-256 y generar únicamente cuatro WebP en `public/images/lorena/`. Preservar el panel, originales, referencias y estudios.
- **Skills y MCP** · `ui-design` y `frontend-review`. Context7 para Sharp y Next.js. Playwright MCP en un visor aislado.
- **Comprobaciones y aceptación** · Comparar peso, resolución, alfa, collar, rostro, manos, ropa, contornos y sombras. Superponer y alternar los temas. Medir apoyos, índice, pies y dedos. Verificar las rutas sobre una compilación nueva y conservar la interfaz.
- **Resultado** · [Recursos preparados para supervisión](verification.md#fase-04). El contacto con la curva, el botón y la línea del pie se validará en 05 y 06. Se mantienen los ojos estáticos y las ilustraciones originales.

## Fase 05. Hero

**Objetivo y alcance** · Presentar a Lorena con la [composición aprobada](design-vision.md#composición-y-curva), los temas de 02, los destinos de 03 y las ilustraciones de 04.

- **Tareas y archivos** · Adaptar `src/app/page.tsx`, `src/content/portfolio.ts`, estilos, componentes visuales y `tests/portfolio.spec.ts`. Usar los [textos exactos](design-vision.md#textos-y-recorrido-de-home) y comprobar sus consumidores. Preparar la trayectoria compartida con 06. Retirar el nudo del Hero y conservar el componente y su lógica para 07.
- **Skills y MCP recomendados** · `ui-design`, `feature-development` y `frontend-review`. Playwright MCP para orden, composición y transición.
- **Comprobaciones y aceptación** · Controles comunes. Verificar nombre a la izquierda y figura sentada a la derecha en escritorio y tablet. En móvil comprobar nombre centrado, figura completa, especialización, descripción y acciones. Revisar el paso entre 430 y 600 px, contactos de la curva, foco, ojos estáticos y cambio de ropa sin saltos. Actualizar las pruebas del título y planificar el traslado de las de Canvas.
- **Resultado esperado** · Presentación personal en ambos temas con el origen de la curva listo para la selección. Fuera de alcance Education, resto de Home e interacciones oculares.

## Fase 06. Home completa

**Objetivo y alcance** · Completar la trayectoria, la selección editorial, el cierre y el pie de Home con los resultados de 03–05.

- **Tareas y archivos** · Terminar la curva junto a «Selected projects», enlazar «View projects» a la galería y aplicar las [reglas de tarjetas y carrusel](design-system.md#selección-de-proyectos-en-home). Integrar «Let’s talk.», «Contact me» y la firma. Reutilizar `src/content/portfolio.ts`, `src/app/page.tsx`, tarjeta, pie y estilos. Adaptar las pruebas. Conservar «Illustration · not project output» sobre el almacén.
- **Skills y MCP recomendados** · `ui-design`, `feature-development` y `frontend-review`. Playwright MCP para navegación, interacción y desplazamiento natural.
- **Contenido real** · Controles comunes. Comprobar VisionOps por sí sola, sin rotación ni controles ficticios. Llegar a About Me, Projects, VisionOps y Contact. Revisar la línea en los anchos de 05, el pie, «Back to top» y la alineación de la mano con el botón.
- **Contenido de prueba aislado** · Probar dos proyectos en ambas disposiciones y tres o más hasta diez. Revisar el cambio de capacidad alrededor de 760 px. Comprobar los dos enlaces visibles, flechas, tacto, foco, secuencia circular, pausa explícita, pausa de la principal, barra temporal, intervalos de 5 y 10 segundos, movimiento reducido, pestaña oculta y salida de pantalla.
- **Resultado esperado** · Home breve y natural. No forzar alturas, duplicar páginas ni publicar tarjetas de prueba.

## Fase 07. About Me, Education, Skills y Beyond Data

**Objetivo y alcance** · Desarrollar `/about` tras 06 con las rutas de 03, el arte conservado en 05 y datos aportados por Lorena.

- **Tareas y archivos** · En la página prevista `src/app/about/page.tsx` organizar Who I am, Education, Skills & Tools y Beyond Data. Reutilizar `src/content/portfolio.ts`, `src/components/art/generative-field.tsx` y revisar `portrait-study.tsx`, estilos y pruebas. Corregir el solapamiento del retrato provisional a 320 y 360 px.
- **Skills y MCP recomendados** · `ui-design`, `feature-development`, `frontend-review` y `code-review`. Playwright MCP para el retrato y el ciclo de animación.
- **Comprobaciones y aceptación** · Controles comunes, más 360 px. Revisar legibilidad con y sin materiales. Trasladar las pruebas del Canvas a Education. Comparar fotogramas al animar, pausar y reanudar. Probar movimiento reducido, salida de pantalla, pestaña oculta, cambio de tema y desmontaje. Revisar límites de densidad y ausencia de estado por fotograma.
- **Resultado esperado** · Presentación personal, formación y arte matemático accesibles. Quedan fuera habilidades o intereses inventados, nuevas ilustraciones y rutas independientes de Skills o Education.

## Fase 08. Galería de proyectos

**Objetivo y alcance** · Desarrollar `/projects` sobre 03 y la selección de 06, con la referencia 03 PROJECTS y datos reales. Sigue a 07.

- **Tareas y archivos** · En la página prevista `src/app/projects/page.tsx` y la tarjeta compartida, integrar tamaño destacado, imagen, número, borde, etiquetas y acceso a la ficha. Respetar la flecha diagonal aprobada en Home al compartir la tarjeta. Revisar `src/components/art/project-visual.tsx`, CSS, Home y pruebas. Dejar pendiente la mezcla con categorías hasta decidirla.
- **Skills y MCP recomendados** · `ui-design`, `feature-development` y `frontend-review`. Playwright MCP para rejilla, teclado y tacto.
- **Comprobaciones y aceptación** · Controles comunes. VisionOps funciona sola sin huecos artificiales. Verificar orden al apilar, foco completo, aviso de ilustración y acceso a la ficha. Revisar la distribución asimétrica con varios proyectos cuando existan y declarar la cobertura pendiente entretanto.
- **Resultado esperado** · Galería de tarjetas adaptable a la colección. Fuera de alcance proyectos de relleno, categorías sin aprobar y rediseño interno de fichas.

## Fase 09. Fichas individuales de proyectos

**Objetivo y alcance** · Desde la galería de 08 y la plantilla existente, explicar cada proyecto según sus evidencias.

- **Tareas y archivos** · Revisar `src/app/projects/[slug]/page.tsx`, `src/content/portfolio.ts`, `src/app/globals.css`, recurso social, `tests/portfolio.spec.ts` y `scripts/check-content.ts` si cambian los datos. Mantener índice y secciones sincronizados. Corregir foco recortado a 600 px e imagen Open Graph ausente en VisionOps.
- **Contenido** · Elegir entre presentación, problema, objetivos, demostración, arquitectura, implementación, tecnologías, resultados, evidencias, aprendizajes, mejoras y recursos. Usar desplegables accesibles si reducen la carga de lectura.
- **Skills y MCP recomendados** · `feature-development`, `ui-design`, `code-review` y `frontend-review`. Playwright MCP para índice y metadatos. Context7 para dudas de Open Graph.
- **Comprobaciones y aceptación** · Controles comunes. Tabular hasta Resources a 600 y 601 px, comprobar enlaces del índice y retorno. Tras compilar, abrir un slug válido y otro inexistente, comprobar la respuesta 404 y verificar `og:image` y la respuesta de la imagen. Distinguir alcance implementado, previsto y evidencia ausente.
- **Resultado esperado** · Ficha reutilizable sin secciones irrelevantes obligatorias. Fuera de alcance desarrollar VisionOps, simular resultados o ofrecer demos inexistentes.

## Fase 10. Contact y páginas auxiliares

**Objetivo y alcance** · Completar el recorrido tras 09 con los destinos de 03 y los recursos confirmados del perfil.

- **Tareas y archivos** · Completar la página prevista `src/app/contact/page.tsx` y revisar `src/app/not-found.tsx`, `src/app/error.tsx`, cabecera, pie, `src/content/portfolio.ts`, estilos y pruebas. Ofrecer correo, LinkedIn, GitHub y CV según disponibilidad.
- **Skills y MCP recomendados** · `feature-development`, `ui-design` y `frontend-review`. Playwright MCP para recuperación, foco y recursos.
- **Comprobaciones y aceptación** · Controles comunes. Verificar el destino del correo sin enviar mensajes, enlaces y descarga si existen, ausencia de acciones falsas y regreso desde 404. Probar reintento de error cuando pueda reproducirse de forma controlada y consignar cualquier laguna.
- **Resultado esperado** · Contacto útil y recuperación accesible en ambos temas. Fuera de alcance servicios externos, formularios con backend e ilustraciones nuevas.

## Fase 11. Revisión integral y preparación final

**Objetivo y alcance** · Evaluar el conjunto tras 01B–10. Identificar la versión candidata y los cambios locales. Se necesita URL pública real para cerrar la verificación de publicación. Si falta, continuar las comprobaciones locales.

### Auditoría visual

- **Tareas y archivos** · Recorrer todas las páginas desde `src/app/`, componentes y recursos con [visión](design-vision.md) y [sistema visual](design-system.md) como referencia. Repetir los defectos de 00 en sus anchos originales.
- **Skills y MCP recomendados** · `frontend-review` y `ui-design` con Playwright MCP.
- **Aceptación** · Aplicar la matriz completa de anchos y ambos temas, teclado, menú, movimiento reducido y axe. Revisar la carga de fuentes, el desplazamiento natural y el rendimiento del Canvas. Registrar por ruta defectos, evidencia y pruebas pendientes.

### Revisión de código

- **Tareas y archivos** · Comparar el diff con una referencia identificada. Seguir datos hasta interfaz, metadatos, sitemap, `scripts/check-content.ts` y `tests/portfolio.spec.ts`. Revisar seguridad de enlaces y archivos, nulos, límites de cliente, hidratación y limpieza de animaciones.
- **Skills y MCP recomendados** · `code-review`. Context7 para dudas de API y Playwright MCP para comportamientos dependientes del navegador.
- **Aceptación** · Verificar cada hallazgo con una ruta de ejecución o prueba. Ordenar por gravedad e indicar archivo, línea, causa, impacto y prueba de regresión. Distinguir incidencias previas de nuevas.

### Verificación previa a publicación

- **Tareas y archivos** · Contrastar `.nvmrc`, manifiesto, lockfile, `.github/workflows/ci.yml` y entorno de producción previsto. Revisar `src/lib/site.ts`, layout, metadatos por página, `src/app/sitemap.ts` y `src/app/robots.ts`. Verificar la configuración sin imprimir secretos.
- **Skills y MCP recomendados** · `pre-release` con Playwright MCP para recorridos y HTML generado.
- **Aceptación** · En entorno limpio, `npm ci`, ambas auditorías npm y controles comunes sobre una compilación nueva. Con `NEXT_PUBLIC_SITE_URL` real configurada antes de compilar, comprobar dominio, canónicas, imágenes sociales, rutas, sitemap y robots. Contrastar resultados locales, CI y producción cuando haya acceso. Ampliar con Lighthouse, otros navegadores, dispositivos físicos, lector de pantalla y métricas reales cuando estén disponibles.

**Resultado esperado de 11** · Dictamen con evidencias por bloque. **Bloqueado** si hay impedimentos conocidos como la falta de URL real, **sin verificar** si faltan pruebas necesarias o **preparado** si se cumplen los criterios y se confirma la configuración. Quedan fuera reparaciones no autorizadas, publicación y cambios en servicios externos.

## Fase futura. Mejoras creativas opcionales

**Objetivo y alcance** · Explorar una mejora concreta sobre una base estable tras 11, solo con autorización específica.

- **Tareas y archivos posibles** · Seleccionar una [idea futura](design-vision.md#ideas-futuras-sin-autorización-de-implementación) de mirada, parpadeos, microinteracción, ilustración, transición o matemáticas. Delimitar la página, `src/components/art/`, estilos, derivados en `public/` y pruebas que afectaría.
- **Skills y MCP recomendados** · `ui-design`, `feature-development` y `frontend-review`. Playwright MCP para comparar con la versión estable.
- **Comprobaciones y aceptación** · Aplicar controles comunes y comparar rendimiento, lectura, teclado, tacto y alternativa estática en ambos temas. Preservar identidad y originales.
- **Resultado esperado** · Mejora evaluada individualmente que se pueda conservar o descartar. Ninguna de estas ideas está autorizada para implementación en el plan actual.
