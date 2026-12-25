# Creative Intelligence — Lorena’s portfolio

Portfolio editorial en inglés construido con Next.js App Router, React, TypeScript y Tailwind CSS. La dirección visual sigue `diseño_porfolio_ideal.png`: azul noche, marfil, rosa editorial y tipografía Instrument Serif, Manrope y JetBrains Mono.

Incluye Home, About, Selected Work, Skills y Contact en `/`, además de la ficha técnica de VisionOps en `/projects/visionops`. No necesita backend ni base de datos.

Para entender los archivos, editar el contenido y ver el portfolio en local paso a paso, consulta [documentacion.md](documentacion.md).

## Desarrollo local

Recomendado: Node.js 22.13 o superior y npm. Se incluye `.nvmrc` para Node 22.

```bash
npm ci
npm run dev
```

Abre `http://localhost:3000`. Las fuentes se sirven localmente mediante Fontsource y `next/font/local`; no se consultan servidores de Google Fonts.

## Comprobaciones

```bash
npm run lint
npm run format:check
npm run typecheck
npm run check:content
npm run build
npm run test:e2e
```

Playwright usa Google Chrome instalado, con tamaños de escritorio, tablet y móvil. Comprueba navegación, ficha de proyecto, desbordamiento horizontal, teclado, menú móvil, movimiento reducido, errores de JavaScript, páginas inexistentes, metadatos y accesibilidad automática con axe. El servidor de producción arranca y se cierra automáticamente durante las pruebas.

Si no tienes Chrome, instala Chromium con `npx playwright install chromium` y establece `PLAYWRIGHT_CHANNEL=chromium` antes de ejecutar las pruebas.

Los informes están en `playwright-report/`; las capturas por tamaño están en `test-results/home-desktop.png`, `home-tablet.png` y `home-mobile.png`. Son artefactos locales ignorados por Git. La auditoría automática no sustituye una revisión manual completa con tecnologías de asistencia.

Los resultados ejecutados y sus límites se documentan en [docs/verification.md](docs/verification.md).

## Editar contenido

El contenido personal y los proyectos se configuran en **`src/content/portfolio.ts`**.

- `profile`: nombre, presentación, formación, correo y perfiles profesionales.
- `profile.portrait`: ruta de una foto real, por ejemplo `/images/portrait.webp`. Añade el archivo a `public/images/`.
- `profile.cv`: ruta del PDF real, por ejemplo `/documents/cv.pdf`. Añádelo a `public/documents/`.
- `skillGroups`: categorías y herramientas confirmadas. Las categorías sin herramientas se identifican como pendientes.
- `projects`: proyectos reales, capacidades implementadas, previstas, materiales, decisiones y enlaces.
- `pendingContent`: lista editorial de información que falta completar.

Los valores `null` son deliberados: muestran marcadores claros. Email, LinkedIn, GitHub y CV solo se convierten en enlaces cuando hay datos reales. El retrato actual es un estudio geométrico identificado como espacio pendiente; no representa a una persona.

`npm run check:content` valida enlaces HTTPS, slugs únicos, rutas de archivos, subtítulos de vídeos y separación de funcionalidades implementadas y previstas. No verifica que una afirmación profesional sea cierta: esa revisión sigue siendo editorial.

### Añadir un proyecto

1. Añade un objeto al array `projects` que satisfaga el tipo `Project`.
2. Usa un `slug` único; la tarjeta y la ruta `/projects/<slug>` se generan desde los datos.
3. Completa problema, objetivos, enfoque, tecnologías, evidencia y aprendizajes con información real. Usa `null` para material pendiente.
4. Configura su arquitectura y notas técnicas en el objeto de datos. `visual: "visionops"` muestra la ilustración del almacén; `visual: "geometry"` utiliza un marcador geométrico neutro. Se pueden añadir visualizaciones propias en `src/components/art/project-visual.tsx`.
5. Repite las comprobaciones y reconstruye: las rutas se generan estáticamente.

La ficha reutiliza nueve apartados: overview, problema, arquitectura, implementación, tecnologías, evidencia, aprendizajes, mejoras y recursos. El pipeline actual de VisionOps es conceptual; no atribuye detalles de implementación sin verificar.

### Añadir vídeo real

Guarda un MP4 optimizado en `public/videos/` y configura `project.video`. Añade subtítulos o una descripción visual en `public/videos/<slug>.vtt` y, opcionalmente, `project.videoPoster`. El reproductor utiliza controles nativos, sin autoplay y con `preload="metadata"`.

El almacén actual está marcado como **ilustración, no resultado del proyecto**. No se muestran métricas, precisión, demostraciones ni capacidades inventadas. Tracking y análisis de eventos permanecen como trabajo previsto.

## Arte generativo y accesibilidad

`src/components/art/generative-field.tsx` dibuja un nudo paramétrico tridimensional proyectado sobre Canvas 2D. Las curvas y puntos se calculan en tiempo real; el puntero modifica suavemente la perspectiva.

- Límite de 30 fps y densidad de píxel de 1.5.
- Menos curvas y muestras en superficies pequeñas.
- Pausa cuando el arte sale del viewport o se oculta la pestaña.
- `prefers-reduced-motion` produce una composición estática y desactiva las transiciones.
- Control de pausa en la portada; composición generativa estática y más sutil en contacto.
- Enlace para saltar al contenido, foco visible y menú operable con teclado y Escape.

## Estructura

```text
src/
  app/                    Páginas, estilos, SEO, Open Graph, sitemap y errores
    projects/[slug]/      Ficha técnica generada desde los datos
  components/
    art/                  Canvas y visualizaciones SVG
    ui/                   Primitivas gráficas
  content/portfolio.ts    Contenido editable y pendientes
  lib/site.ts             URL y navegación
scripts/check-content.ts  Validación de enlaces y archivos
tests/                    Navegación y accesibilidad en navegador
```

## GitHub y Vercel

Se incluyen `.gitignore`, scripts y lockfile. No se ha creado un repositorio remoto, hecho push ni publicado ningún servicio.

También se incluye `.github/workflows/ci.yml` con las comprobaciones y pruebas de Chromium para cuando el repositorio se suba a GitHub. La definición está preparada; la ejecución en GitHub aún no se ha realizado.

Cuando decidas publicarlo, crea un repositorio de GitHub, sube este directorio sin `node_modules`, `.next` ni archivos `.env`, e impórtalo en Vercel como proyecto Next.js. Utiliza una versión de Node compatible con `package.json`. Vercel detecta `npm run build`; no requiere configuración de backend.

Configura **`NEXT_PUBLIC_SITE_URL`** con la URL pública real antes del build. Copia `.env.example` a `.env.local` para configurarla localmente. No introduzcas un dominio ficticio.

Con una URL real se generan canonicales y sitemap. Sin ella, el sitemap está vacío, no se generan canonicales y las imágenes sociales usan una base local de desarrollo. Se incluyen imagen Open Graph PNG generada localmente en `/opengraph-image`, favicon y `robots.txt`.

El botón «Email me» ya utiliza el correo de `profile.email`. Quedan pendientes los siguientes datos y materiales.

- Universidad y año de graduación si deseas mostrarlos.
- URLs reales de LinkedIn y GitHub.
- CV PDF y, opcionalmente, retrato.
- Repositorio de VisionOps, vídeo real, versiones, decisiones, retos y evidencia.
- Otros proyectos y habilidades confirmadas que quieras incorporar.

## Estado de dependencias

Las versiones directas están fijadas y el lockfile permite instalaciones reproducibles. El entorno local de implementación dispone de Node 20.17; se requiere actualizar a Node 22.13+ para cumplir los requisitos de todas las herramientas de desarrollo.

La auditoría completa de npm del 21 de octubre de 2026 identifica cinco avisos altos en una misma cadena de desarrollo: `eslint-config-next → @next/eslint-plugin-next → fast-glob → micromatch → braces`. El [aviso de braces](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm) no tiene versión corregida publicada en esa fecha. Esta cadena corresponde al lint y no forma parte de las dependencias de producción. Se conserva la configuración de Next actual; no se fuerza una bajada incompatible del framework para ocultar el aviso. Revisa `npm audit` al actualizar dependencias.
