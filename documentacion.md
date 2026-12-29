# Guía del portfolio

Esta guía explica cómo ver el portfolio en tu ordenador, dónde está su contenido y qué archivos cambiar según lo que quieras hacer.

**Esta guía describe la web actual.** Para retomar el trabajo con Codex, empieza por el [estado del proyecto](PROJECT_STATUS.md) y la [hoja de ruta](docs/roadmap.md). La [dirección creativa](docs/design-vision.md) explica el futuro Hero con Lorena y el traslado del arte a Education. El [sistema visual](docs/design-system.md) describe los temas globales y la [arquitectura](docs/architecture.md) explica las páginas y anclas de la web.

## 1. Ver el portfolio en local

### Preparación

El mínimo de `package.json` es **Node.js 22.13.0**. Para reproducir la configuración de integración continua, usa **22.24.0** con **npm 10.9.9**. La versión exacta de Node se guarda en `.nvmrc`.

En Windows PowerShell con **fnm** configurado, abre una terminal nueva en la carpeta del proyecto o entra con `cd`. Si el editor estaba abierto al instalar fnm, ciérralo y vuelve a abrirlo para que reciba el nuevo PATH. Comprueba las versiones antes de instalar paquetes.

```powershell
node --version
npm --version
```

Si aún aparece otra versión, ejecuta `fnm use` desde la raíz. Si falta la versión indicada en `.nvmrc`, usa `fnm install` y después `fnm use`. Repite la comprobación. La selección automática se aplica al iniciar PowerShell y con `cd`. Si usas `Set-Location` directamente, ejecuta también `fnm use`.

#### Configurar fnm en otro equipo Windows

1. Instala [fnm](https://github.com/Schniz/fnm) para tu usuario con `winget install --id Schniz.fnm --exact --source winget --scope user` y abre otra terminal.
2. Desde la raíz del proyecto ejecuta `fnm install`. Si ya tenías Node instalado en Windows y quieres conservarlo fuera de proyectos con versión declarada, ejecuta `fnm default system`.
3. Comprueba `Test-Path -LiteralPath $PROFILE`. Si existe, haz una copia de seguridad antes de editarlo. Si falta, créalo con `New-Item -ItemType File -Path $PROFILE -Force`. Abre el archivo con `notepad $PROFILE` y añade el siguiente bloque una sola vez. Conserva el contenido anterior.

```powershell
# fnm - inicio
if (Get-Command fnm.exe -CommandType Application -ErrorAction SilentlyContinue) {
    fnm.exe env --use-on-cd --version-file-strategy recursive --resolve-engines=false --shell powershell | Out-String | Invoke-Expression
}
# fnm - fin
```

Al volver a abrir PowerShell, fnm busca `.nvmrc` o `.node-version` en la carpeta y sus antecesoras. Se ha desactivado la selección a partir de `package.json` para evitar cambios inesperados en otros proyectos. Elige `fnm use system` si necesitas el Node original en la sesión.

**Para volver a la configuración anterior**, quita únicamente el bloque delimitado por los comentarios de fnm en `$PROFILE` y abre otra terminal. Si además quieres retirar las instalaciones y ningún proyecto las necesita, desde fuera del porfolio usa `fnm uninstall 22.24.0` y luego `winget uninstall --id Schniz.fnm --exact`. La instalación de Node del sistema se conserva.

### Primera ejecución

Abre la carpeta `lorena-portfolio` en tu editor e inicia una terminal de PowerShell en ella. Comprueba que ves `package.json` antes de ejecutar estos comandos.

```powershell
npm ci
npm run dev
```

`npm ci` sustituye `node_modules/` e instala las versiones de `package-lock.json`. Detén antes el servidor del proyecto. Úsalo al preparar el proyecto o cuando cambien esas dependencias.

Cuando el servidor indique que está listo, abre **<http://localhost:3000>**. Si utiliza otro puerto, abre la dirección que muestre la terminal.

- Mantén esa terminal abierta mientras trabajas.
- Edita un archivo, guarda y comprueba el resultado en el navegador. Next.js actualiza la página durante el desarrollo; si algún cambio no aparece, recarga.
- Para detener el servidor, pulsa **Ctrl + C** en esa terminal.
- En las siguientes sesiones, basta con entrar en la carpeta y ejecutar `npm run dev`.

Para trabajar en local puedes dejar `NEXT_PUBLIC_SITE_URL` sin configurar. No necesitas crear `.env.local` para esta vista previa.

### Qué páginas puedes abrir

| Dirección local                            | Qué muestra                                                |
| ------------------------------------------ | ---------------------------------------------------------- |
| `http://localhost:3000/`                   | Eslogan, nudo animado, selección e invitación a contactar. |
| `http://localhost:3000/#selected-projects` | Selección de Home.                                         |
| `http://localhost:3000/about`              | Presentación, formación, retrato provisional y valores.    |
| `http://localhost:3000/about#skills`       | Herramientas, dentro de About Me.                          |
| `http://localhost:3000/projects`           | Galería de proyectos reales.                               |
| `http://localhost:3000/projects/visionops` | Ficha de VisionOps con su índice.                          |
| `http://localhost:3000/contact`            | Correo y canales pendientes.                               |

La parte anterior a `#` identifica una página. El **fragmento** que sigue identifica un lugar de esa página. Así, «About» sigue subrayado al consultar Skills. Puedes volver a la página anterior con Atrás. «Back to top» te lleva arriba en la misma página. La firma y L. vuelven a Home. Los [marcadores antiguos](docs/architecture.md#migración-de-la-navegación) tienen equivalencias.

La primera visita empieza en **Midnight**. Pulsa el sol de la cabecera para pasar a **Sand** y la luna para volver a Midnight. El botón funciona también con Enter o espacio. Comprueba el cambio al abrir VisionOps y al recargar. El navegador guarda la preferencia por origen, de modo que usar otro puerto o cambiar entre `localhost` y `127.0.0.1` puede mostrar una elección distinta.

Para revisar el aspecto móvil desde el ordenador, abre las herramientas de desarrollo del navegador con F12 y activa la vista de dispositivos. Comprueba también el menú móvil y que no aparezca desplazamiento horizontal.

## 2. Cómo se organiza el proyecto

El portfolio utiliza Next.js con App Router, React, TypeScript estricto y Tailwind CSS. El contenido se guarda en archivos del propio proyecto.

El recorrido habitual de un cambio es: **datos en `portfolio.ts` → páginas y componentes que los muestran → estilos en `globals.css` → resultado en el navegador**.

```text
lorena-portfolio/
├── src/
│   ├── content/portfolio.ts       Datos personales, habilidades y proyectos
│   ├── app/
│   │   ├── page.tsx               Página principal y sus secciones
│   │   ├── about/page.tsx         Presentación y herramientas
│   │   ├── projects/page.tsx      Galería
│   │   ├── contact/page.tsx       Contacto
│   │   ├── layout.tsx             Estructura común, fuentes y metadatos
│   │   ├── globals.css            Estilos de todo el portfolio
│   │   ├── projects/[slug]/page.tsx  Plantilla de ficha de proyecto
│   │   └── ...                    SEO, icono y páginas de error
│   ├── components/
│   │   ├── art/                  Arte generativo e ilustraciones
│   │   ├── ui/icon.tsx            Iconos reutilizables
│   │   ├── project-list.tsx       Tarjetas reutilizadas
│   │   ├── section-link.tsx       Anclas internas y foco
│   │   ├── site-header.tsx        Cabecera y navegación
│   │   ├── site-footer.tsx        Pie de página
│   │   └── reveal.tsx             Aparición de elementos al hacer scroll
│   └── lib/
│       ├── site.ts                Navegación, nombre y URL del sitio
│       └── theme.ts               Lectura inicial y cambio de tema
├── scripts/check-content.ts      Validación de los datos configurados
├── tests/portfolio.spec.ts        Pruebas en navegador
├── public/images/lorena/          Cuatro WebP transparentes de Hero y cierre
├── docs/referencias/home/         Láminas e ilustraciones aprobadas de Home
├── docs/verification.md           Registro de verificaciones anteriores
├── package.json                  Dependencias y comandos disponibles
├── package-lock.json             Versiones exactas de las dependencias
├── README.md                     Resumen técnico y preparación de publicación
├── AGENTS.md                     Convenciones del proyecto
└── diseño_porfolio_ideal.png      Panel original de inspiración
```

Next.js sirve los archivos de `public/` desde la raíz de la web. Por ejemplo, `public/images/lorena/hero-midnight.webp` se puede abrir en `/images/lorena/hero-midnight.webp`. Home sigue mostrando el arte dibujado mediante código. Los [PNG maestros con collar](docs/design-vision.md#ilustraciones-y-conservación) permiten volver a crear los WebP. Los originales de día y noche siguen en la raíz y las fuentes proceden de los paquetes locales de Fontsource.

## 3. El archivo principal de contenido: `src/content/portfolio.ts`

Empieza por [src/content/portfolio.ts](src/content/portfolio.ts) cuando quieras completar tus datos o documentar un proyecto. Es un archivo TypeScript: conserva las comillas, comas y llaves al editarlo.

### `profile`: presentación y contacto

| Campo                   | Qué contiene o controla                                                                                                                 |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `name`, `fullName`      | `name` ya contiene el nombre completo. Donde se utiliza `displayName`, se da prioridad a `fullName` si está definido.                   |
| `role`                  | Descripción del perfil profesional. Actualmente está declarada en los datos, pero no se muestra automáticamente en la página principal. |
| `introduction`, `about` | Los dos párrafos personales de About.                                                                                                   |
| `seeking`               | El mensaje de disponibilidad de la portada.                                                                                             |
| `email`                 | Dirección de correo, sin el prefijo `mailto:`; la página construye el enlace.                                                           |
| `linkedin`, `github`    | URLs reales de los perfiles profesionales.                                                                                              |
| `cv`, `portrait`        | Rutas locales del PDF y de una foto real, cuando se incorporen.                                                                         |
| `education`             | Titulación, institución y año de graduación. El bloque de formación se muestra cuando hay institución o año.                            |

Un valor `null` significa que el dato está pendiente. Los componentes ocultan el enlace o muestran un aviso según el caso. Deja los datos ausentes en `null` hasta disponer de información real.

### `skillGroups`: habilidades y herramientas

Es una lista de categorías. Cada una tiene `name`, `number` y una lista `tools`. Cada herramienta incluye su nombre, una descripción breve (`detail`) y un símbolo (`symbol`).

El orden de la lista determina el orden de presentación. Una categoría con `tools: []` se muestra como pendiente. Añade únicamente habilidades confirmadas.

### `Project` y `projects`: proyectos y fichas

`Project` define los campos que debe tener un proyecto. `projects` es la lista de proyectos reales: actualmente contiene VisionOps. Home y Projects utilizan esa lista para construir las tarjetas y la plantilla de detalle utiliza los mismos datos para generar las fichas.

| Campos                                                    | Para qué sirven                                                                                                                 |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `slug`                                                    | Identificador de la ruta: `visionops` genera `/projects/visionops`. Debe ser único, con minúsculas y guiones si son necesarios. |
| `title`, `category`, `summary`, `description`, `status`   | Nombre, categoría, resumen, descripción y estado del proyecto.                                                                  |
| `visual`                                                  | Selecciona la ilustración: `"visionops"` para el almacén conceptual o `"geometry"` para un marcador geométrico.                 |
| `technologies`                                            | Herramientas del proyecto que aparecen como etiquetas. No son las dependencias web de `package.json`.                           |
| `implemented`, `planned`                                  | Capacidades ya implementadas y capacidades previstas, mostradas por separado.                                                   |
| `problem`, `objectives`                                   | Problema que aborda el proyecto y sus objetivos.                                                                                |
| `architecture`, `architectureSummary`, `architectureNote` | Pasos del diagrama de arquitectura, explicación y notas sobre su alcance.                                                       |
| `approach`, `implementationSummary`, `implementationNote` | Pasos de implementación, resumen y detalles pendientes o confirmados.                                                           |
| `technologyNote`                                          | Aclaraciones sobre las tecnologías y sus versiones.                                                                             |
| `evidence`, `evidenceSummary`                             | Evidencias o resultados documentados. Los valores ausentes permanecen en `null`.                                                |
| `learnings`, `learningSummary`                            | Decisiones, retos y aprendizajes, con pendientes explícitos.                                                                    |
| `scopeNote`                                               | Nota sobre el alcance actual, mostrada en el resumen lateral de la ficha.                                                       |
| `github`, `demoUrl`                                       | Enlaces reales al repositorio y a una demo externa, o `null`.                                                                   |
| `video`, `videoPoster`                                    | Rutas del vídeo real y su imagen de portada opcional, o `null`.                                                                 |

La ficha reutiliza nueve apartados: resumen, problema y objetivos, arquitectura, implementación, tecnologías, evidencia, aprendizajes, mejoras futuras y recursos.

En VisionOps están confirmados la detección de personas, el procesamiento de vídeo, la salida anotada y el umbral de confianza ajustable. El seguimiento de objetos y el análisis de eventos siguen previstos. El almacén dibujado es una ilustración identificada como tal.

### `pendingContent`: lista editorial de pendientes

Es una lista para recordar qué datos o materiales faltan. La utiliza `npm run check:content` para mostrar los pendientes en la terminal; no se presenta como una sección pública ni rellena automáticamente otros campos. Revísala también al completar información.

## 4. Archivos que construyen lo que ves

| Archivo                                                                                                      | Qué hay dentro y cuándo tocarlo                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [src/app/page.tsx](src/app/page.tsx)                                                                         | Monta el Hero, la selección y la invitación a contactar.                                                                                                                 |
| [About](src/app/about/page.tsx), [Projects](src/app/projects/page.tsx) y [Contact](src/app/contact/page.tsx) | Organizan el contenido de cada ruta y declaran sus metadatos.                                                                                                            |
| [ProjectList](src/components/project-list.tsx)                                                               | Reutiliza los datos y la misma tarjeta en la portada y en la galería.                                                                                                    |
| [SectionLink](src/components/section-link.tsx)                                                               | Salta al contenido, a una sección o al inicio de la página y conserva el historial de Next.js.                                                                           |
| [src/app/projects/[slug]/page.tsx](src/app/projects/[slug]/page.tsx)                                         | Plantilla común de las fichas. Busca el proyecto por `slug`, genera sus metadatos y muestra sus apartados. No hace falta crear otro archivo de página por cada proyecto. |
| [src/app/layout.tsx](src/app/layout.tsx)                                                                     | Comparte cabecera y pie en todas las páginas. Configura el idioma inglés, las fuentes locales, los metadatos generales y el enlace para saltar al contenido.             |
| [src/app/globals.css](src/app/globals.css)                                                                   | Paleta, tipografías aplicadas, espaciados, botones, rejillas, adaptación móvil, foco visible y movimiento reducido. Buena parte del diseño está aquí.                    |
| [src/components/site-header.tsx](src/components/site-header.tsx)                                             | Logotipo tipográfico, enlaces, ruta activa, compactación, selector de tema y menú móvil con soporte de teclado.                                                          |
| [src/lib/theme.ts](src/lib/theme.ts)                                                                         | Lee `portfolio-theme` antes de pintar la página y guarda la elección en `localStorage`. Si está bloqueado, la elección dura mientras siga abierto el documento.          |
| [src/components/site-footer.tsx](src/components/site-footer.tsx)                                             | Firma, texto del pie y enlace para volver arriba.                                                                                                                        |
| [src/components/reveal.tsx](src/components/reveal.tsx)                                                       | En cada ruta detecta los elementos con `data-reveal` y activa su aparición al entrar en pantalla.                                                                        |
| [src/components/art/generative-field.tsx](src/components/art/generative-field.tsx)                           | Dibuja el arte paramétrico en Canvas y controla su animación, interacción y pausa.                                                                                       |
| [src/components/art/portrait-study.tsx](src/components/art/portrait-study.tsx)                               | Muestra la foto de `profile.portrait`, si existe, o la composición geométrica marcada como retrato pendiente.                                                            |
| [src/components/art/project-visual.tsx](src/components/art/project-visual.tsx)                               | Elige la ilustración según `project.visual`. Es el punto de entrada para incorporar otra visualización.                                                                  |
| [src/components/art/vision-scene.tsx](src/components/art/vision-scene.tsx)                                   | Ilustración SVG del almacén de VisionOps y su aviso de que no es una salida real del proyecto.                                                                           |
| [src/components/ui/icon.tsx](src/components/ui/icon.tsx)                                                     | Flechas, formas y otros iconos reutilizados en la interfaz.                                                                                                              |
| [src/lib/site.ts](src/lib/site.ts)                                                                           | Lista de navegación, nombre que se muestra, título y descripción generales, y lectura de `NEXT_PUBLIC_SITE_URL`.                                                         |
| [src/app/not-found.tsx](src/app/not-found.tsx), [src/app/error.tsx](src/app/error.tsx)                       | Pantallas para páginas inexistentes y errores de ejecución.                                                                                                              |
| [src/app/opengraph-image.tsx](src/app/opengraph-image.tsx), [src/app/icon.svg](src/app/icon.svg)             | Imagen social generada con código e icono de la web.                                                                                                                     |
| [src/app/sitemap.ts](src/app/sitemap.ts), [src/app/robots.ts](src/app/robots.ts)                             | Rutas para buscadores. El sitemap necesita la URL pública real del sitio.                                                                                                |

Los datos personales se centralizan en `portfolio.ts`, pero **no todos los textos visibles salen de ese archivo**. Por ejemplo, “Turning data into meaningful impact” está en `src/app/page.tsx`. Para localizar un texto editorial, usa la búsqueda global de tu editor.

La web actual usa Instrument Serif para titulares, Manrope para texto y JetBrains Mono para etiquetas. Las fuentes se cargan en `layout.tsx` desde archivos instalados por Fontsource y se sirven localmente.

Para comparar la web con el diseño aprobado, abre las [láminas de Home](docs/design-vision.md#referencias-de-home). Las copias en `docs/referencias/home/` son material de diseño. Editar un PNG de esa carpeta no cambia la aplicación. El panel original `diseño_porfolio_ideal.png` sigue orientando la galería de Projects.

### El arte matemático de `generative-field.tsx`

Este componente dibuja un nudo paramétrico con curvas y puntos, proyectado sobre Canvas 2D. No necesita una imagen o un vídeo externo.

- `variant="hero"` es la variante de portada: animada, con respuesta al puntero y botón de pausa.
- `variant="contact"` es la composición estática del cierre de Home.
- Las fórmulas y la función `draw` controlan la forma. `globals.css` define la paleta, el espacio y las etiquetas. Al cambiar de tema, ambos dibujos leen los nuevos colores y el nudo pausado conserva su posición.
- La animación tiene un límite de 30 fps, densidad de píxel máxima de 1.5 y menos detalle en superficies pequeñas. Se detiene fuera de pantalla y al ocultar la pestaña, y respeta la preferencia de movimiento reducido.

Si lo modificas, conserva esas condiciones y evita actualizar el estado de React en cada fotograma.

## 5. Cambios habituales

| Quiero…                                                  | Dónde hacerlo                                                              |
| -------------------------------------------------------- | -------------------------------------------------------------------------- |
| Cambiar mi presentación, disponibilidad o contacto       | `profile` en `src/content/portfolio.ts`.                                   |
| Cambiar un titular o el orden de las secciones de inicio | `src/app/page.tsx`.                                                        |
| Añadir una herramienta confirmada                        | `skillGroups` en `src/content/portfolio.ts`.                               |
| Completar VisionOps                                      | Su objeto dentro de `projects` en `src/content/portfolio.ts`.              |
| Cambiar los apartados comunes de todas las fichas        | `src/app/projects/[slug]/page.tsx`.                                        |
| Cambiar colores, tamaños, márgenes o diseño móvil        | `src/app/globals.css`.                                                     |
| Cambiar etiquetas del menú                               | `navigation` en `src/lib/site.ts`. Las rutas también alimentan el sitemap. |
| Cambiar el arte de portada                               | `src/components/art/generative-field.tsx` y sus estilos en `globals.css`.  |

### Añadir una foto, un CV o un vídeo real

Crea las carpetas necesarias dentro de `public/` y añade tus archivos. La ruta escrita en los datos empieza en `/`, **sin incluir `public`**:

| Archivo que incorporas        | Campo y ruta que configurarías después                             |
| ----------------------------- | ------------------------------------------------------------------ |
| `public/documents/cv.pdf`     | `profile.cv: "/documents/cv.pdf"`                                  |
| `public/images/portrait.webp` | `profile.portrait: "/images/portrait.webp"`                        |
| `public/videos/visionops.mp4` | `project.video: "/videos/visionops.mp4"` en el objeto de VisionOps |

Son convenciones de ubicación para tus archivos; esos materiales siguen pendientes. Para un vídeo, la implementación actual exige también `public/videos/<slug>.vtt` con subtítulos o descripción visual en inglés. VisionOps usaría `public/videos/visionops.vtt`. El reproductor tiene controles y no reproduce automáticamente.

### Añadir otro proyecto

1. Añade un objeto completo al array `projects`, siguiendo el tipo `Project` y adaptando los campos al proyecto real.
2. Asigna un `slug` único y documenta sus capacidades y materiales confirmados. Mantén las URLs y evidencias ausentes en `null`.
3. Utiliza `visual: "geometry"` si todavía no hay una visualización propia; el almacén de VisionOps es específico de ese proyecto.
4. Guarda, valida el contenido y abre `/projects/` seguido de su `slug`. Su tarjeta se añade desde la misma lista.
5. Reconstruye la versión de producción para incluir la nueva ruta. Las fichas se generan estáticamente. Al añadir un segundo proyecto, revisa también la prueba de `tests/portfolio.spec.ts` que espera una sola tarjeta.

## 6. Configuración y carpetas generadas

| Archivo o carpeta                                 | Función                                                                                                           |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `package.json`                                    | Define los comandos npm, las dependencias y la versión mínima de Node.                                            |
| `package-lock.json`                               | Fija las versiones para instalaciones reproducibles con `npm ci`.                                                 |
| `tsconfig.json`                                   | Configura TypeScript estricto y el alias `@/`, que apunta a `src/`.                                               |
| `next.config.ts`                                  | Configuración de Next.js, con modo estricto de React y desactivación de la cabecera `X-Powered-By`.               |
| `postcss.config.mjs`                              | Activa el procesamiento de Tailwind CSS.                                                                          |
| `eslint.config.mjs`                               | Reglas de revisión de código para Next.js y TypeScript.                                                           |
| `playwright.config.ts`                            | Configura Chrome, tamaños de pantalla y servidor para las pruebas.                                                |
| `.nvmrc`                                          | Fija la misma versión de Node para gestores compatibles y la integración continua.                                |
| `.env.example`                                    | Explica la variable de URL pública. `.env.local`, si se crea, contiene la configuración local y no se sube a Git. |
| `.gitignore`, `.prettierignore`                   | Excluyen archivos generados o privados de Git y archivos innecesarios del formateo, respectivamente.              |
| `.github/workflows/ci.yml`                        | Comprobaciones automatizadas preparadas para GitHub; su presencia no implica que el proyecto ya esté publicado.   |
| `AGENTS.md`                                       | Convenciones para conservar diseño, veracidad del contenido, accesibilidad y proceso de verificación.             |
| `node_modules/`                                   | Dependencias instaladas. Se generan con npm; no se editan ni se suben al repositorio.                             |
| `.next/`, `next-env.d.ts`, `tsconfig.tsbuildinfo` | Archivos generados por Next.js o TypeScript; no son el contenido que debes editar.                                |
| `playwright-report/`, `test-results/`             | Informes, capturas y otros resultados locales de las pruebas.                                                     |

## 7. Comprobar los cambios

Para una revisión visual rápida, usa `npm run dev`. Tras cambios sustanciales de contenido, diseño o comportamiento, ejecuta las comprobaciones del proyecto:

```powershell
npm run lint
npm run format:check
npm run typecheck
npm run check:content
npm run build
npm run test:e2e
```

| Comando                 | Qué comprueba                                                                                                                                                                 |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`          | Reglas y posibles problemas del código.                                                                                                                                       |
| `npm run format:check`  | Formato con Prettier. `npm run format` lo corrige escribiendo en los archivos del proyecto.                                                                                   |
| `npm run typecheck`     | Generación de tipos de rutas y comprobación de TypeScript.                                                                                                                    |
| `npm run check:content` | URLs, slugs únicos, existencia de archivos configurados, pista de vídeo y separación entre capacidades implementadas y previstas. También enumera los pendientes editoriales. |
| `npm run build`         | Compilación de producción y generación de páginas.                                                                                                                            |
| `npm run test:e2e`      | Navegación, teclado, menú móvil, arte animado, movimiento reducido, accesibilidad automática, rutas y metadatos en tres tamaños de pantalla.                                  |

El validador de contenido no comprueba la veracidad profesional de las afirmaciones ni la calidad de un vídeo o de sus subtítulos: eso requiere revisión editorial.

Playwright usa **Google Chrome instalado** por defecto. Para comprobar la compilación recién generada, detén antes el servidor de desarrollo: las pruebas pueden reutilizar un servidor que ya esté escuchando en el puerto 3000. Si el puerto está libre, arrancan y cierran su servidor de producción automáticamente.

Si utilizas Chromium de Playwright en lugar de Chrome, los comandos de PowerShell son:

```powershell
npx playwright install chromium
$env:PLAYWRIGHT_CHANNEL = "chromium"
npm run test:e2e
```

Consulta [docs/verification.md](docs/verification.md) para el registro de comprobaciones anteriores y sus límites. Ese registro tiene su propia fecha; no significa que las pruebas se hayan vuelto a ejecutar después de cada edición.

## 8. Vista previa de producción y publicación

Para ver cómo funciona la versión compilada, detén el servidor de desarrollo y ejecuta:

```powershell
npm run build
npm run start
```

Abre de nuevo <http://localhost:3000>. En este modo debes repetir el build para incorporar cambios; para editar día a día utiliza `npm run dev`.

**Ejecutarlo en local no lo publica en Internet.** Para publicarlo más adelante, hay instrucciones de preparación en [README.md](README.md). Antes de un build destinado a publicación, configura `NEXT_PUBLIC_SITE_URL` con la URL pública real. Sin esa variable, el sitemap queda vacío y no se generan enlaces canónicos.

## 9. Problemas habituales al arrancar

| Situación                                              | Qué revisar                                                                                                               |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| No se reconoce `node` o `npm`                          | Instala una versión de Node compatible y vuelve a abrir la terminal.                                                      |
| Tu versión de Node no coincide con `.nvmrc`            | Revisa la [preparación](#preparación) y ejecuta `fnm use` en la raíz del proyecto.                                        |
| No encuentra `package.json`                            | Comprueba que la terminal esté en `lorena-portfolio`, no en la carpeta superior.                                          |
| No encuentra `next` o faltan paquetes                  | Ejecuta `npm ci` dentro del proyecto.                                                                                     |
| PowerShell bloquea `npm.ps1`                           | Puedes usar `npm.cmd ci` y `npm.cmd run dev`.                                                                             |
| El puerto 3000 está ocupado                            | Usa la dirección anunciada por Next.js o elige otro puerto con `npm run dev -- --port 3001`.                              |
| La página deja de responder al cerrar la terminal      | El servidor se ha detenido; vuelve a ejecutar `npm run dev`.                                                              |
| Una foto, un PDF o un vídeo no aparece                 | Comprueba que el archivo exista bajo `public/` y que su ruta configurada empiece en `/`. Ejecuta `npm run check:content`. |
| Cambias código pero la vista de producción sigue igual | Detén el servidor, repite `npm run build` y vuelve a ejecutar `npm run start`, o utiliza el modo de desarrollo.           |
