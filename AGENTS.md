# Convenciones de lorena-portfolio

1. Lee [estado](PROJECT_STATUS.md) y [protocolo y fase](docs/roadmap.md). Según la tarea, consulta [visión](docs/design-vision.md), [sistema visual](docs/design-system.md), [arquitectura](docs/architecture.md) y [verificaciones](docs/verification.md).
2. Examina los archivos afectados, `git status` y las [skills locales](.agents/skills/). Antes de escribir código, lee la guía pertinente de Next.js instalada.
3. Limítate al encargo de esta conversación. Conserva el trabajo ajeno. Se trabaja una fase y un prompt cada vez. La dirección creativa y la revisión son de solo lectura salvo encargo expreso. Lorena aprueba cada fase y se encarga del commit. Ejecutar fases, crear ramas, hacer commits o push, crear repositorios remotos, publicar o modificar servicios externos requiere autorización expresa.

## Aplicación y contenido

- Conserva Next.js App Router, React, TypeScript estricto, Tailwind, CSS y compatibilidad con Vercel. Sin backend propio ni base de datos salvo requisito nuevo.
- Documentación en español y web en inglés. Centraliza datos personales y proyectos en `src/content/portfolio.ts`. Nunca inventes experiencia, formación, habilidades, proyectos, imágenes de Lorena, tecnologías, métricas, resultados o enlaces. Usa pendientes editables y `null` para URLs ausentes, nunca `#` ni dominios de ejemplo.
- Reutiliza datos y apartados pertinentes a cada proyecto. VisionOps detecta personas, procesa vídeo, genera vídeo anotado y permite ajustar el umbral de confianza. Seguimiento y análisis de eventos siguen previstos. Mantén el rótulo exacto «Illustration · not project output» sobre el almacén conceptual. Ninguna decoración sirve como demo.
- Fuentes locales. Prioriza recursos optimizados en `public/` cuando se incorporen. Los vídeos requieren archivos reales y subtítulos o descripción visual.

## Rediseño aprobado para sus respectivas fases

- Para Home sigue la [visión y las láminas vigentes](docs/design-vision.md#referencias-de-home) y el [sistema visual](docs/design-system.md). Primera visita en Midnight. La elección entre Midnight y Sand persiste en toda la web. Fondo uniforme por tema, Instrument Serif, Manrope y JetBrains Mono locales.
- Conserva los originales y reutiliza las cuatro ilustraciones aprobadas. En escritorio y tablet, nombre a la izquierda y Lorena sentada a la derecha sobre la curva rosa. En móvil, nombre y figura centrados en vertical. La curva llega a «Selected projects». En 05 retira el nudo matemático del Hero y consérvalo para Education de About Me en 07.
- Páginas internas en la misma pestaña. Home, About Me, Projects con galería de tarjetas, fichas reutilizables y Contact. El panel 03 PROJECTS de `diseño_porfolio_ideal.png` orienta la galería. En Home aplica las [reglas de selección y carrusel](docs/design-system.md#selección-de-proyectos-en-home). Hoy solo existe VisionOps. Una tarjeta estática basta. Las muestras gráficas y el contador de las láminas no son datos.
- Mantén encabezados semánticos, contraste, teclado, foco visible, menú móvil y movimiento reducido. Canvas con pausa, sin animación fuera de pantalla o en pestañas ocultas, densidad limitada, limpieza al desmontar y sin actualizar estado React por fotograma.

## Verificación

- Tras implementación sustancial, aplica el [protocolo](docs/roadmap.md#protocolo-para-cada-conversación) con `npm run lint`, `typecheck`, `check:content`, `build`, `test:e2e` y `format:check` mediante npm. Revisa cambios visuales con Playwright MCP en ambos temas cuando existan. Chrome local por defecto, `PLAYWRIGHT_CHANNEL=chromium` para Chromium.
- Informa solo de lo comprobado y sus límites. Actualiza el estado si el alcance lo permite. Excluye informes, capturas, `.next`, dependencias, secretos y `.env.local` de Git. Antes de desplegar configura `NEXT_PUBLIC_SITE_URL` real y reconstruye. Nunca inventes el dominio.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
