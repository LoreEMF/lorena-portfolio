# Estado de lorena-portfolio

**29/12/2026 · Fase 04 preparada para supervisión de dirección y aprobación final de Lorena.** Los cuatro maestros con collar y sus WebP están en el árbol de trabajo. Home conserva su interfaz anterior.

Lorena aprobó la Fase 02 en `36a3b94`, la Fase 03 con 05B y 05C en `4c65a37` y las [cuatro ilustraciones definitivas de 04A](docs/design-vision.md#ilustraciones-y-conservación). Se mantienen las [referencias de Home](docs/design-vision.md#referencias-de-home) y el [comportamiento previsto del carrusel](docs/design-system.md#selección-de-proyectos-en-home).

**Punto de reanudación.** Contrastar [las verificaciones de 04](docs/verification.md#fase-04) y `out/fase04/INFORME.md` con el diff desde `4c65a37`. Revisar también los ocho archivos gráficos sin seguimiento mediante `git status --short --untracked-files=all`. El commit corresponde a Lorena tras su aprobación. La siguiente fase planificada es 05, Hero, todavía sin autorización de ejecución.

**Última referencia local comprobada.** La auditoría 00 corresponde a `9947390`, la documentación de 01 a `7525152`, el mantenimiento 01B a `f068429` y la consolidación de Home a `3a4a988`. La base limpia de 04 en `redesign` es `4c65a37`.

## Inicio rápido para otro chat

1. Leer [AGENTS.md](AGENTS.md), este estado y el [protocolo](docs/roadmap.md#protocolo-para-cada-conversación). Abrir la fase de la tabla y confirmar el alcance del encargo.
2. Consultar [visión](docs/design-vision.md) para decisiones creativas, [sistema visual](docs/design-system.md) para estilos y estados o [arquitectura](docs/architecture.md) para rutas, datos y pruebas.
3. Para ejecutar la web consultar [README](README.md) o el [manual de aprendizaje](documentacion.md). Para saber qué se verificó en cada fecha, usar el [historial](docs/verification.md).

## Qué existe y qué se ha aprobado

| Área           | Aplicación local                                                                                                                                       | Rediseño pendiente                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Navegación     | `/`, `/about` con `#skills`, `/projects`, `/projects/visionops`, `/contact`, 404 y recuperación de errores.                                            | Composiciones definitivas de las páginas y módulos.                                                                   |
| Portada y arte | El eslogan es el título. Canvas animado en el Hero y estático en el cierre de Home. Retrato geométrico provisional en About.                           | Nombre como título y Lorena sentada sobre la curva que llega a Selected projects. Trasladar el nudo a Education.      |
| Diseño         | Midnight inicial, tema persistente, fondo común, arte adaptable y fuentes locales. Cabecera compartida, compactable desde 47,5 rem y estable en móvil. | Integrar los WebP del Hero en 05 y del cierre en 06 tras la aprobación de 04.                                         |
| Proyectos      | Una tarjeta de VisionOps y una plantilla de nueve apartados. El almacén es una ilustración identificada.                                               | Selección editorial en Home con carrusel solo si hay proyectos ocultos. Galería asimétrica y fichas según evidencias. |

**VisionOps** procesa vídeo, detecta personas, genera vídeo anotado y permite ajustar el umbral de confianza. El seguimiento de múltiples objetos y el análisis de eventos están planificados. La web documenta el proyecto. El vídeo real y las métricas siguen pendientes.

## Fases y estados

La tabla es la referencia de avance. Los enlaces llevan al alcance y los criterios de aceptación.

| Fase   | Trabajo                                                                                                       | Estado                                     |
| ------ | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 00     | [Auditoría técnica inicial](docs/roadmap.md#fase-00-auditoría-técnica-inicial)                                | Completada con observaciones               |
| 01     | [Documentación y dirección](docs/roadmap.md#fase-01-documentación-y-dirección-del-proyecto)                   | Completada y aprobada por Lorena           |
| 01B    | [Mantenimiento técnico](docs/roadmap.md#fase-01b-mantenimiento-técnico)                                       | **Aprobada con observaciones** · `f068429` |
| 02     | [Sistema de diseño y temas](docs/roadmap.md#fase-02-sistema-de-diseño-y-temas)                                | Aprobada por Lorena · `36a3b94`            |
| 03     | [Arquitectura multipágina y navegación](docs/roadmap.md#fase-03-arquitectura-multipágina-y-navegación)        | Aprobada con 05B y 05C · `4c65a37`         |
| 04A    | [Collar de corazón](docs/roadmap.md#fase-04a-collar-de-corazón)                                               | Completada y aprobada por Lorena           |
| 04     | [Ilustraciones de Lorena](docs/roadmap.md#fase-04-preparación-de-ilustraciones-de-lorena)                     | Pendiente de supervisión y aprobación      |
| 05     | [Hero](docs/roadmap.md#fase-05-hero)                                                                          | Planificada, sin autorizar                 |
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

- **29/12/2026 · [Fase 04](docs/verification.md#fase-04).** Cuatro maestros idénticos a 04A y cuatro WebP sin pérdida, con un ahorro del 48,14 %. Alfa exacto, apoyos medidos y collar revisado en ambos temas. Cuatro rutas de imagen correctas, seis capturas de Home sin diferencias y 108/108 pruebas en Chrome.
- **29/12/2026 · [Prompt 05C](docs/verification.md#prompt-05c).** 108/108 pruebas en Chrome. Los diez casos nuevos fallaron en escritorio sobre 05B y pasaron con la corrección. Verificados el retorno repetido en las cinco rutas, los enlaces de sección y la flecha vertical en ambos temas. Evidencias en `out/fase03/05C/`.
- **29/12/2026 · [Prompt 05B](docs/verification.md#prompt-05b).** 78/78 pruebas en Chrome. Foco al pasar entre móvil y escritorio, consultas de los cinco marcadores y contenido al volver con Atrás. Evidencias en `out/fase03/05B/final/`. Queda documentado el caso de `#top` escrito manualmente antes de seguir un enlace ordinario.
- **29/12/2026 · [Fase 03](docs/verification.md#fase-03).** 63/63 pruebas en Chrome, incluidas las auditorías axe sin excepciones. Navegación, marcadores, teclado, cabecera, temas y Canvas verificados en local. Evidencias locales de cierre en `out/fase03/cierre/`.
- **28/12/2026 · [Fase 02](docs/verification.md#fase-02).** En 04B se verificaron 66 combinaciones de ruta, tema y ancho en Chrome. Numeración del menú a 5,77:1 y 5,56:1. Se corrigieron los fondos del arte y el desplazamiento del índice. Tras el [ajuste del selector y los nombres accesibles](docs/verification.md#ajuste-posterior-a-04b) pasaron los seis controles npm y `git diff --check`, con 42/42 pruebas sin excepciones de axe.
- **27/12/2026 · [Consolidación de Home](docs/verification.md#consolidación-de-home).** Revisión documental y de nueve PNG. Las pruebas de la aplicación siguen siendo las de 01B.
- **25/12/2026 · [Fase 01B](docs/verification.md#fase-01b).** PowerShell nuevo e instalación aislada con `npm ci` verificados. Los avisos de desarrollo bajaron de nueve a cero y producción se mantuvo en cero. Lint, tipos, contenido, compilación, 21/21 pruebas con axe y formato aprobados. Sin regresiones observadas a 1440, 768 y 390 px.
- **25/12/2026 · Fase 01, revisión local.** Se contrastaron Git, versiones, código, guías, originales y evidencias guardadas. Enlaces, rutas, formato de los nueve Markdown, bloques de Next.js y `git diff --check` verificados. Alcance exclusivamente documental.
- **25/12/2026 · [Fase 00, informe histórico](docs/verification.md#fase-00).** Lint, tipos, contenido, formato y compilación aprobados. Pasaron las 21 pruebas Playwright. Nueve avisos de desarrollo, uno crítico, y cero con `--omit=dev`. No se repitieron estos controles de aplicación en 01.

## Problemas pendientes

Seguimiento técnico e incidencias abiertas. La paleta compartida y la numeración del menú se verificaron en 02. En 03 se verificaron de nuevo el cierre con Tab y el contorno del índice. Se corrigieron la selección falsa de Projects en 404 y el retorno a Home desde el pie de la ficha.

| Fase | Pendientes                                                                                                                                           |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01B  | ESLint 9 sin soporte. Revisar los complementos antes de autorizar la migración a 10. Planificar el relevo de Node 22 antes del 30/04/2027.           |
| 07   | Solapamiento del retrato provisional a 320 y 360 px.                                                                                                 |
| 09   | Conservar el foco completo del índice al adaptar la ficha. Sigue pendiente la imagen Open Graph de VisionOps.                                        |
| 11   | URL pública real, canónicas, sitemap, robots, accesibilidad, rendimiento, coherencia entre local, CI y producción y pruebas adicionales disponibles. |

En **11** revisar también la [incidencia de historial de 05B](docs/verification.md#prompt-05b). Si se escribe `#top` manualmente en una Home ya abierta y se sigue un enlace ordinario, Atrás puede restaurar la URL de Home con el contenido de otra página. Se reprodujo antes y después de 05C.

## Decisiones abiertas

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
- 28/12/2026 · 02 incorporó los temas globales y resolvió tres nombres accesibles. Aprobada por Lorena en `36a3b94`.
- 29/12/2026 · Dirección y Lorena revisaron la [navegación multipágina de 03](docs/architecture.md#migración-de-la-navegación). Lorena aprobó la implementación.
- 29/12/2026 · 05B corrigió la pérdida de foco al cruzar el límite de navegación y la pérdida de consultas en los marcadores. Dirección revisó y aprobó técnicamente la intervención.
- 29/12/2026 · Lorena detectó la flecha diagonal y el fallo al repetir «Back to top». Dirección confirmó ambos errores y el alcance en otras secciones. 05C corrigió el icono del pie y el desplazamiento al repetir un fragmento. Se cerró 03 en `4c65a37`.
- 29/12/2026 · Lorena aprobó Contact Midnight y después los cuatro personajes con su collar de corazón en 04A. Se conservaron las láminas y los originales anteriores.
- 29/12/2026 · 04 preparó las copias maestras y los derivados transparentes para revisión independiente, sin integrar las ilustraciones.

Al cerrar una fase con permiso documental, actualizar fecha y objetivo, fila de estado, implementación real, última referencia comprobada, verificaciones y pendientes. Añadir una línea de avance y señalar el siguiente paso. Reservar el detalle histórico para [verificaciones](docs/verification.md).
