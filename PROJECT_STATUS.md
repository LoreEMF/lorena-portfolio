# Estado de lorena-portfolio

**28/12/2026 · Fase 02 implementada en local y pendiente de revisión y aprobación por Lorena y la conversación de dirección.**

Lorena Elena Mohanu ha aprobado las [referencias de Home](docs/design-vision.md#referencias-de-home) y el [comportamiento del carrusel](docs/design-system.md#selección-de-proyectos-en-home). La web en inglés conserva su estructura y contenido. Ya permite elegir Midnight o Sand en las vistas existentes.

**Punto de reanudación.** Lorena debe valorar el cambio directo entre Midnight y Sand después de retirar el barrido circular de 04B. Solo se funden los iconos del selector. Se corrigieron los tres nombres accesibles y se retiraron las excepciones de axe. Revisar las [evidencias de 02](docs/verification.md#fase-02) y el diff desde `3a4a988`, incluido el archivo nuevo `src/lib/theme.ts`. Lorena decide la aprobación y realiza el commit. La Fase 03 requiere otro encargo.

**Última referencia local comprobada.** La auditoría 00 corresponde a `9947390`, la documentación de 01 a `7525152` y el mantenimiento 01B a `f068429`. La consolidación aprobada de Home quedó en `3a4a988`, base de 02. Al retomar el trabajo, `redesign` y `origin/redesign` apuntaban a ese commit y `main` y `origin/main` a `7525152`. Los cambios de 02 siguen sin commit.

## Inicio rápido para otro chat

1. Leer [AGENTS.md](AGENTS.md), este estado y el [protocolo](docs/roadmap.md#protocolo-para-cada-conversación). Abrir la fase de la tabla y confirmar el alcance del encargo.
2. Consultar [visión](docs/design-vision.md) para decisiones creativas, [sistema visual](docs/design-system.md) para estilos y estados o [arquitectura](docs/architecture.md) para rutas, datos y pruebas.
3. Para ejecutar la web consultar [README](README.md) o el [manual de aprendizaje](documentacion.md). Para saber qué se verificó en cada fecha, usar el [historial](docs/verification.md).

## Qué existe y qué se ha aprobado

| Área           | Aplicación local en revisión                                                                                                    | Rediseño pendiente                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Navegación     | Home, About, Selected Work, Skills y Contact son secciones de `/`. Hay una ficha, `/projects/visionops`, además de 404 y error. | `/about` con Education, Skills & Tools y Beyond Data, `/projects` y `/contact`. Conservar fichas y navegación interna en la misma pestaña. |
| Portada y arte | El eslogan es el título. Canvas animado en el Hero y estático en contacto. Retrato geométrico provisional en About.             | Nombre como título y Lorena sentada sobre la curva que llega a Selected projects. Trasladar el nudo a Education.                           |
| Diseño         | Midnight inicial, tema persistente, fondo común, arte adaptable y fuentes locales. Cabecera visible de altura estable.          | Compactación en 03. Optimizar los cuatro recursos aprobados del Hero y el cierre en 04.                                                    |
| Proyectos      | Una tarjeta de VisionOps y una plantilla de nueve apartados. El almacén es una ilustración identificada.                        | Selección editorial en Home con carrusel solo si hay proyectos ocultos. Galería independiente y fichas según evidencias.                   |

**VisionOps** procesa vídeo, detecta personas, genera vídeo anotado y permite ajustar el umbral de confianza. El seguimiento de múltiples objetos y el análisis de eventos están planificados. La web documenta el proyecto. El vídeo real y las métricas siguen pendientes.

## Fases y estados

La tabla es la referencia de avance. Los enlaces llevan al alcance y los criterios de aceptación.

| Fase   | Trabajo                                                                                                       | Estado                                     |
| ------ | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 00     | [Auditoría técnica inicial](docs/roadmap.md#fase-00-auditoría-técnica-inicial)                                | Completada con observaciones               |
| 01     | [Documentación y dirección](docs/roadmap.md#fase-01-documentación-y-dirección-del-proyecto)                   | Completada y aprobada por Lorena           |
| 01B    | [Mantenimiento técnico](docs/roadmap.md#fase-01b-mantenimiento-técnico)                                       | **Aprobada con observaciones** · `f068429` |
| 02     | [Sistema de diseño y temas](docs/roadmap.md#fase-02-sistema-de-diseño-y-temas)                                | Implementada · pendiente de aprobación     |
| 03     | [Arquitectura multipágina y navegación](docs/roadmap.md#fase-03-arquitectura-multipágina-y-navegación)        | Pendiente                                  |
| 04     | [Ilustraciones de Lorena](docs/roadmap.md#fase-04-preparación-de-ilustraciones-de-lorena)                     | Pendiente                                  |
| 05     | [Hero](docs/roadmap.md#fase-05-hero)                                                                          | Pendiente                                  |
| 06     | [Home completa](docs/roadmap.md#fase-06-home-completa)                                                        | Pendiente                                  |
| 07     | [About Me, Education, Skills y Beyond Data](docs/roadmap.md#fase-07-about-me-education-skills-y-beyond-data)  | Pendiente                                  |
| 08     | [Galería de proyectos](docs/roadmap.md#fase-08-galería-de-proyectos)                                          | Pendiente                                  |
| 09     | [Fichas individuales](docs/roadmap.md#fase-09-fichas-individuales-de-proyectos)                               | Pendiente                                  |
| 10     | [Contact y páginas auxiliares](docs/roadmap.md#fase-10-contact-y-páginas-auxiliares)                          | Pendiente                                  |
| 11     | [Auditoría visual, código y preparación final](docs/roadmap.md#fase-11-revisión-integral-y-preparación-final) | Pendiente                                  |
| Futura | [Mejoras creativas](docs/roadmap.md#fase-futura-mejoras-creativas-opcionales)                                 | Opcionales, sin autorización               |

## Entorno de desarrollo

Windows PowerShell 5.1 con **fnm 1.39.0**, **Node 22.24.0** y **npm 10.9.9** en el porfolio. [.nvmrc](.nvmrc) fija la versión de Node para el proyecto y la CI. [package.json](package.json) exige ≥22.13.0. Al salir con `cd` a una carpeta sin versión declarada se recuperan Node 20.17.0 y npm 10.8.2 del sistema. [Preparación, uso y reversión](documentacion.md#preparación).

Las 18 dependencias directas coinciden entre manifiesto, [lockfile](package-lock.json) e instalación. Destacan Next.js y eslint-config-next 16.5.3, React 19.3.1, TypeScript 6.0.3 en modo estricto, Tailwind CSS 4.3.3, Playwright 1.64.1, `@axe-core/playwright` 4.14.0, ESLint 9.39.5 y Prettier 3.9.10. En desarrollo se actualizaron `cross-spawn`, `typescript-eslint` y su rama de `minimatch`, y las copias afectadas de `semver`. Chrome local por defecto. La [integración continua](.github/workflows/ci.yml) usa Chromium y queda por verificar en GitHub.

## Últimas verificaciones

- **28/12/2026 · [Fase 02](docs/verification.md#fase-02).** En 04B se verificaron 66 combinaciones de ruta, tema y ancho en Chrome. Numeración del menú a 5,77:1 y 5,56:1. Se corrigieron los fondos del arte y el desplazamiento del índice. Tras el [ajuste del selector y los nombres accesibles](docs/verification.md#ajuste-posterior-a-04b) pasaron los seis controles npm y `git diff --check`, con 42/42 pruebas sin excepciones de axe.
- **27/12/2026 · [Consolidación de Home](docs/verification.md#consolidación-de-home).** Revisión documental y de nueve PNG. Las pruebas de la aplicación siguen siendo las de 01B.
- **25/12/2026 · [Fase 01B](docs/verification.md#fase-01b).** PowerShell nuevo e instalación aislada con `npm ci` verificados. Los avisos de desarrollo bajaron de nueve a cero y producción se mantuvo en cero. Lint, tipos, contenido, compilación, 21/21 pruebas con axe y formato aprobados. Sin regresiones observadas a 1440, 768 y 390 px.
- **25/12/2026 · Fase 01, revisión local.** Se contrastaron Git, versiones, código, guías, originales y evidencias guardadas. Enlaces, rutas, formato de los nueve Markdown, bloques de Next.js y `git diff --check` verificados. Alcance exclusivamente documental.
- **25/12/2026 · [Fase 00, informe histórico](docs/verification.md#fase-00).** Lint, tipos, contenido, formato y compilación aprobados. Pasaron las 21 pruebas Playwright. Nueve avisos de desarrollo, uno crítico, y cero con `--omit=dev`. No se repitieron estos controles de aplicación en 01.

## Problemas pendientes

Seguimiento técnico e incidencias abiertas. La paleta compartida y la numeración del menú se verificaron en 02. El cierre al salir con Tab y el contorno del índice ya se aplican en las vistas actuales. Revalidarlos al cambiar la navegación y la ficha.

| Fase | Pendientes                                                                                                                                           |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01B  | ESLint 9 sin soporte. Revisar los complementos antes de autorizar la migración a 10. Planificar el relevo de Node 22 antes del 30/04/2027.           |
| 02   | Validar con Lorena la comodidad del cambio de tema en ambos sentidos antes de aprobar la fase.                                                       |
| 03   | Revalidar el foco del menú, migrar anclas y pruebas, corregir Projects activo en 404 y «Back to top» de VisionOps que lleva a Home.                  |
| 07   | Solapamiento del retrato provisional a 320 y 360 px.                                                                                                 |
| 09   | Conservar el foco completo del índice al adaptar la ficha. Sigue pendiente la imagen Open Graph de VisionOps.                                        |
| 11   | URL pública real, canónicas, sitemap, robots, accesibilidad, rendimiento, coherencia entre local, CI y producción y pruebas adicionales disponibles. |

## Decisiones abiertas

- En 03 confirmar los destinos de «Explore my work» y «About me» y cómo tratar las anclas antiguas.
- En 05–06 validar los cambios de composición con contenido real, especialmente entre 430 y 600 px y alrededor de 760 px. Revisar la tarjeta panorámica de VisionOps como única selección.
- En 08 decidir si la galería combinará categorías y proyectos. Antes de publicar hará falta la URL pública real.

## Contenido por completar

La fuente editable es [src/content/portfolio.ts](src/content/portfolio.ts). El nombre, correo, titulación, Python, YOLO y OpenCV ya figuran en los datos. Mantener `null` o pendientes editables mientras falte información.

- Institución y año de graduación si se desean mostrar, intereses para Beyond Data, LinkedIn, GitHub, CV y retrato fotográfico opcional.
- Repositorio y vídeo real de VisionOps, versiones, decisiones, retos, aprendizajes, instrucciones reproducibles y evidencias de evaluación. Demo solo si existe.
- Otros proyectos y habilidades cuando estén confirmados.

## Registro breve

- 25/12/2026 · 00 dejó una referencia técnica y observaciones distribuidas entre las fases siguientes.
- 25/12/2026 · 01 reunió las decisiones y la planificación sin cambiar la aplicación.
- 25/12/2026 · 01B estabilizó Node, corrigió avisos de desarrollo y revisó exclusiones y CI en `redesign`.
- 27/12/2026 · Lorena aprobó Home en escritorio, tablet y móvil. Se conservaron las referencias y se sincronizaron las guías previas a 02.
- 28/12/2026 · 02 incorpora los temas globales. Pendiente de revisión de Lorena y dirección, sin iniciar 03.

Al cerrar una fase con permiso documental, actualizar fecha y objetivo, fila de estado, implementación real, última referencia comprobada, verificaciones y pendientes. Añadir una línea de avance y señalar el siguiente paso. Reservar el detalle histórico para [verificaciones](docs/verification.md).
