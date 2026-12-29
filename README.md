# lorena-portfolio · Creative Intelligence

Porfolio personal de Lorena Elena Mohanu sobre ciencia de datos, inteligencia artificial y creatividad. La web está en inglés y utiliza Next.js App Router, React, TypeScript estricto, Tailwind CSS, CSS personalizado y Canvas. Está pensada para desplegarse en Vercel sin backend propio ni base de datos.

**Hoy** la navegación conecta `/`, `/about`, `/projects` y `/contact`. Las herramientas están en `/about#skills`. «View my work» lleva a `/#selected-projects` y «View projects» a la galería. VisionOps tiene su propia ficha en `/projects/visionops`. La portada muestra el eslogan y arte generativo. La primera visita empieza en Midnight. El botón de la cabecera alterna entre Midnight y Sand en toda la web y recuerda la elección si el navegador permite guardarla.

**La composición de Home tiene un [diseño aprobado](docs/design-vision.md#referencias-de-home) pendiente de implementación.** El nombre y Lorena sentada sobre una curva rosa encabezan la presentación. La curva conduce a «Selected projects». Con VisionOps como única selección habrá una tarjeta estática. El nudo matemático pasará a Education.

## Índice de documentación

| Para qué                                         | Dónde empezar                                                             |
| ------------------------------------------------ | ------------------------------------------------------------------------- |
| Retomar el proyecto en otro chat                 | [Estado y pendientes](PROJECT_STATUS.md) y [reglas de trabajo](AGENTS.md) |
| Aprender a editar y ejecutar la web actual       | [Guía paso a paso](documentacion.md)                                      |
| Entender la intención creativa y las referencias | [Dirección creativa](docs/design-vision.md)                               |
| Diseñar temas, componentes y estados             | [Sistema visual](docs/design-system.md)                                   |
| Localizar rutas, datos y dependencias            | [Arquitectura actual y objetivo](docs/architecture.md)                    |
| Preparar una fase y comprobar su alcance         | [Hoja de ruta y protocolo](docs/roadmap.md)                               |
| Consultar resultados con fecha y límites         | [Historial de verificaciones](docs/verification.md)                       |

## Desarrollo local

El proyecto requiere Node.js ≥22.13.0. [`.nvmrc`](.nvmrc) fija **22.24.0** para desarrollo y CI. Con [fnm en PowerShell](documentacion.md#preparación), abre una terminal nueva en la raíz y comprueba que usas esa versión y npm 10.9.9. Si hace falta, ejecuta `fnm install` y `fnm use`.

```bash
node --version
npm --version
npm ci
npm run dev
```

Usa `npm ci` al preparar el proyecto o al cambiar el lockfile. Sustituye `node_modules/`, así que detén antes el servidor del proyecto. Para el trabajo diario basta con `npm run dev`.

Abre `http://localhost:3000` o el puerto que indique la terminal. Las fuentes se sirven localmente mediante Fontsource y `next/font/local`.

## Comprobaciones

```bash
npm run lint
npm run format:check
npm run typecheck
npm run check:content
npm run build
npm run test:e2e
```

Playwright usa Google Chrome instalado, con tamaños de escritorio, tablet y móvil. Comprueba navegación, ficha de proyecto, desbordamiento horizontal, teclado, menú móvil, movimiento reducido, errores de JavaScript, páginas inexistentes, metadatos y accesibilidad automática con axe. Si el puerto 3000 está libre, inicia y cierra su servidor de producción. En local puede reutilizar un servidor activo. Detén el de desarrollo antes de probar la compilación nueva.

Si no tienes Chrome, instala Chromium con `npx playwright install chromium` y establece `PLAYWRIGHT_CHANNEL=chromium` antes de ejecutar las pruebas.

Los informes se guardan en `playwright-report/` y las capturas por tamaño en `test-results/` con los prefijos `home-` y `hero-`. Son artefactos locales ignorados por Git. Completa la auditoría automática con revisión manual y tecnologías de asistencia.

Los resultados ejecutados y sus límites se documentan en [docs/verification.md](docs/verification.md).

## Editar contenido

El contenido personal y los proyectos se configuran en [src/content/portfolio.ts](src/content/portfolio.ts). Las rutas de foto y CV son ejemplos de ubicación para cuando se incorporen los archivos reales.

- `profile` reúne nombre, presentación, formación, correo y perfiles profesionales.
- `profile.portrait` indica la ruta de una foto real, por ejemplo `/images/portrait.webp`. Añade el archivo a `public/images/`.
- `profile.cv` indica la ruta del PDF real, por ejemplo `/documents/cv.pdf`. Añádelo a `public/documents/`.
- `skillGroups` agrupa las herramientas confirmadas. Las categorías sin herramientas se identifican como pendientes.
- `projects` recoge proyectos reales, capacidades implementadas y previstas, materiales, decisiones y enlaces.
- `pendingContent` enumera la información que falta completar.

Los valores `null` permiten omitir un dato o mostrar un aviso. El correo ya está activo. LinkedIn, GitHub y CV solo se convierten en enlaces cuando hay datos reales. El retrato provisional es un estudio geométrico. Los personajes de pie de la raíz se conservan como originales. Los [maestros de Hero y cierre](docs/design-vision.md#ilustraciones-y-conservación) se conservan en la documentación. Sus cuatro WebP están en [public/images/lorena/](public/images/lorena/) y siguen pendientes de integración en Home.

`npm run check:content` valida enlaces externos HTTPS, slugs únicos, rutas de archivos, existencia de la pista de vídeo y duplicados literales entre funcionalidades implementadas y previstas. La veracidad de las afirmaciones requiere revisión editorial.

### Añadir un proyecto

1. Añade un objeto al array `projects` que satisfaga el tipo `Project`.
2. Usa un `slug` único. La tarjeta y la ruta `/projects/<slug>` se generan desde los datos.
3. Completa problema, objetivos, enfoque, tecnologías, evidencia y aprendizajes con información real. Usa `null` para material pendiente.
4. Configura su arquitectura y notas técnicas en el objeto de datos. `visual: "visionops"` muestra la ilustración del almacén y `visual: "geometry"` utiliza un marcador geométrico neutro. Se pueden añadir visualizaciones propias en `src/components/art/project-visual.tsx`.
5. Revisa las pruebas que esperan una sola tarjeta. Repite las comprobaciones y reconstruye para generar la ruta estática.

La ficha actual reúne nueve apartados de resumen, problema, arquitectura, implementación, tecnologías, evidencia, aprendizajes, mejoras y recursos. VisionOps procesa vídeo, detecta personas, permite ajustar el umbral de confianza y genera vídeo anotado. El diagrama representa ese proceso de forma conceptual.

### Añadir vídeo real

Guarda un MP4 optimizado en `public/videos/` y configura `project.video`. Añade subtítulos o una descripción visual en `public/videos/<slug>.vtt` y, opcionalmente, `project.videoPoster`. El reproductor utiliza controles nativos, sin autoplay y con `preload="metadata"`.

El almacén es una ilustración conceptual. Conserva el rótulo «Illustration · not project output» hasta tener evidencia real. Publica únicamente métricas y demostraciones verificadas. El seguimiento de múltiples objetos y el análisis de eventos permanecen como trabajo previsto.

## Arte generativo y accesibilidad

`src/components/art/generative-field.tsx` dibuja un nudo paramétrico tridimensional proyectado sobre Canvas 2D. Las curvas y puntos se calculan en tiempo real y el puntero modifica suavemente la perspectiva.

- Límite de 30 fps y densidad de píxel de 1.5.
- Menos curvas y muestras en superficies pequeñas.
- Pausa cuando el arte sale del viewport o se oculta la pestaña.
- `prefers-reduced-motion` produce una composición estática y minimiza las transiciones.
- Control de pausa en la portada y composición generativa estática en la invitación final de Home.
- Cabecera compartida y compactable desde 760 px con tamaño de texto predeterminado. Por debajo, menú de cuatro enlaces y selector siempre visible. «Back to top» mantiene la página actual.
- Enlace para saltar al contenido y menú con cierre mediante Escape o al salir de la cabecera con Tab. Quedan [incidencias de accesibilidad](PROJECT_STATUS.md#problemas-pendientes).

## Estructura

```text
src/
  app/                    Páginas, estilos, SEO, Open Graph, sitemap y errores
    about/, projects/, contact/  Páginas independientes
    projects/[slug]/      Ficha técnica generada desde los datos
  components/
    project-list.tsx      Tarjetas compartidas por Home y Projects
    section-link.tsx      Enlaces con ancla, historial y foco
    art/                  Canvas y visualizaciones SVG
    ui/                   Primitivas gráficas
  content/portfolio.ts    Contenido editable y pendientes
  lib/site.ts             URL y navegación
  lib/theme.ts            Preferencia de tema y cambio de paleta
scripts/check-content.ts  Validación de enlaces y archivos
docs/referencias/home/    Láminas y recursos de diseño de Home
tests/                    Navegación y accesibilidad en navegador
```

## GitHub y Vercel

Git ya tiene un remoto `origin` configurado. [El flujo de integración continua](.github/workflows/ci.yml) define comprobaciones en Ubuntu con Node de `.nvmrc`, `npm ci` y Chromium para push y pull request. El estado de sus ejecuciones remotas queda por verificar.

Para una publicación futura autorizada, comprueba el repositorio previsto antes de importarlo en Vercel como proyecto Next.js. Usa Node compatible y `npm run build`. Mantén fuera de Git las dependencias, `.next`, artefactos de pruebas y secretos.

Configura **`NEXT_PUBLIC_SITE_URL`** con la URL pública real antes del build. Copia `.env.example` a `.env.local` para configurarla localmente. No introduzcas un dominio ficticio.

Con una URL real se generan enlaces canónicos y un sitemap con las cuatro páginas principales y las fichas reales. Sin ella, el sitemap está vacío, se omiten las canónicas y las imágenes sociales usan una base local. Hay favicon, `/robots.txt` y una imagen Open Graph general en `/opengraph-image`. Está pendiente la imagen social en la ficha de VisionOps.

Consulta los [materiales pendientes](PROJECT_STATUS.md#contenido-por-completar) antes de preparar la publicación.

## Estado de dependencias

Las versiones directas están fijadas y el lockfile permite instalaciones reproducibles. Consulta el [entorno observado](PROJECT_STATUS.md#entorno-de-desarrollo) y el plan de [mantenimiento](docs/roadmap.md#fase-01b-mantenimiento-técnico).

El 21/10/2026 se registraron cinco avisos altos en la cadena de desarrollo `eslint-config-next → @next/eslint-plugin-next → fast-glob → micromatch → braces`. La [auditoría del 25/12/2026](docs/verification.md#fase-00) registró nueve avisos de desarrollo, uno crítico. Son resultados históricos.

En [01B](docs/verification.md#fase-01b) se actualizaron dependencias indirectas de desarrollo y ambas auditorías terminaron sin avisos. Repite `npm audit` y `npm audit --omit=dev` al revisar el lockfile. ESLint 9 está fuera de soporte. La migración a 10 requiere revisar la compatibilidad de sus complementos y conservar el límite de cero advertencias.
