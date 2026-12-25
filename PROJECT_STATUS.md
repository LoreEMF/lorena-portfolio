# Estado de lorena-portfolio

**25/12/2026 · Fase 01 completada y pendiente de revisión por la propietaria.**

Porfolio personal de **Lorena Elena Mohanu**, en inglés, sobre ciencia de datos, inteligencia artificial y creatividad. La fase activa sigue siendo la 01 en su revisión por Lorena. El objetivo es comprobar que la dirección creativa y el plan reflejan sus decisiones antes de pasar al mantenimiento.

**Siguiente paso recomendado** · Revisión de Lorena y, en un encargo separado, [01B · Mantenimiento técnico](docs/roadmap.md#fase-01b-mantenimiento-técnico). La 01B no se ha iniciado.

**Último punto de recuperación auditado** · `9947390`. Al iniciar 01 el árbol estaba limpio y `main` coincidía con la referencia local `origin/main`. Se comprobó sin consultar el servidor remoto. Los documentos de 01 son cambios locales posteriores a ese commit.

## Inicio rápido para otro chat

1. Leer [AGENTS.md](AGENTS.md), este estado y el [protocolo](docs/roadmap.md#protocolo-para-cada-conversación). Abrir la fase de la tabla y confirmar el alcance del encargo.
2. Consultar [visión](docs/design-vision.md) para decisiones creativas, [sistema visual](docs/design-system.md) para estilos y estados o [arquitectura](docs/architecture.md) para rutas, datos y pruebas.
3. Para ejecutar la web consultar [README](README.md) o el [manual de aprendizaje](documentacion.md). Para saber qué se verificó en cada fecha, usar el [historial](docs/verification.md).

## Qué existe y qué se ha aprobado

| Área           | Implementada en `9947390`                                                                                                       | Rediseño pendiente                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Navegación     | Home, About, Selected Work, Skills y Contact son secciones de `/`. Hay una ficha, `/projects/visionops`, además de 404 y error. | `/about` con Education, Skills & Tools y Beyond Data, `/projects` y `/contact`. Conservar fichas y navegación interna en la misma pestaña. |
| Portada y arte | El eslogan es el título. Canvas animado en el Hero y estático en contacto. Retrato geométrico provisional en About.             | Nombre y personaje de cuerpo entero en el Hero. Llevar el nudo matemático a Education.                                                     |
| Diseño         | Fondos claros y oscuros según la sección. Fuentes locales. Los tres PNG originales están versionados.                           | Temas globales persistentes noche y día. Preparar copias optimizadas del personaje para cada vestuario.                                    |
| Proyectos      | Una tarjeta de VisionOps y una plantilla de nueve apartados. El almacén es una ilustración identificada.                        | Galería de tarjetas asimétrica y fichas adaptadas a la evidencia disponible.                                                               |

**VisionOps** procesa vídeo, detecta personas, genera vídeo anotado y permite ajustar el umbral de confianza. El seguimiento de múltiples objetos y el análisis de eventos están planificados. La web documenta el proyecto. El vídeo real y las métricas siguen pendientes.

## Fases y estados

La tabla es la referencia de avance. Los enlaces llevan al alcance y los criterios de aceptación.

| Fase   | Trabajo                                                                                                       | Estado                                                |
| ------ | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 00     | [Auditoría técnica inicial](docs/roadmap.md#fase-00-auditoría-técnica-inicial)                                | Completada con observaciones                          |
| 01     | [Documentación y dirección](docs/roadmap.md#fase-01-documentación-y-dirección-del-proyecto)                   | Completada y pendiente de revisión por la propietaria |
| 01B    | [Mantenimiento técnico](docs/roadmap.md#fase-01b-mantenimiento-técnico)                                       | Pendiente · siguiente recomendada                     |
| 02     | [Sistema de diseño y temas](docs/roadmap.md#fase-02-sistema-de-diseño-y-temas)                                | Pendiente                                             |
| 03     | [Arquitectura multipágina y navegación](docs/roadmap.md#fase-03-arquitectura-multipágina-y-navegación)        | Pendiente                                             |
| 04     | [Ilustraciones de Lorena](docs/roadmap.md#fase-04-preparación-de-ilustraciones-de-lorena)                     | Pendiente                                             |
| 05     | [Hero](docs/roadmap.md#fase-05-hero)                                                                          | Pendiente                                             |
| 06     | [Home completa](docs/roadmap.md#fase-06-home-completa)                                                        | Pendiente                                             |
| 07     | [About Me, Education, Skills y Beyond Data](docs/roadmap.md#fase-07-about-me-education-skills-y-beyond-data)  | Pendiente                                             |
| 08     | [Galería de proyectos](docs/roadmap.md#fase-08-galería-de-proyectos)                                          | Pendiente                                             |
| 09     | [Fichas individuales](docs/roadmap.md#fase-09-fichas-individuales-de-proyectos)                               | Pendiente                                             |
| 10     | [Contact y páginas auxiliares](docs/roadmap.md#fase-10-contact-y-páginas-auxiliares)                          | Pendiente                                             |
| 11     | [Auditoría visual, código y preparación final](docs/roadmap.md#fase-11-revisión-integral-y-preparación-final) | Pendiente                                             |
| Futura | [Mejoras creativas](docs/roadmap.md#fase-futura-mejoras-creativas-opcionales)                                 | Opcionales, sin autorización                          |

## Entorno de desarrollo

Lectura local del 25/12/2026 en Windows con PowerShell. Node **20.17.0** y npm **10.8.2** en la terminal. [package.json](package.json) exige **Node ≥22.13.0** y [.nvmrc](.nvmrc) indica 22. El uso temporal de 22.24.0 en 00 no cambió el valor predeterminado.

Las 18 dependencias directas coinciden entre manifiesto, [lockfile](package-lock.json) e instalación. Destacan Next.js 16.5.3, React 19.3.1, TypeScript 6.0.3 en modo estricto, Tailwind CSS 4.3.3, Playwright 1.64.1, `@axe-core/playwright` 4.14.0, ESLint 9.39.5 y Prettier 3.9.10. Chrome local por defecto. La [integración continua](.github/workflows/ci.yml) está definida con Chromium. Su ejecución remota queda sin verificar aquí.

## Últimas verificaciones

- **25/12/2026 · Fase 01, revisión local.** Se contrastaron Git, versiones, código, guías, originales y evidencias guardadas. Enlaces, rutas, formato de los nueve Markdown, bloques de Next.js y `git diff --check` verificados. Alcance exclusivamente documental.
- **25/12/2026 · [Fase 00, informe histórico](docs/verification.md#fase-00).** Lint, tipos, contenido, formato y compilación aprobados. Pasaron las 21 pruebas Playwright. Nueve avisos de desarrollo, uno crítico, y cero con `--omit=dev`. No se repitieron estos controles de aplicación en 01.

## Problemas pendientes

Hallazgos heredados de 00. Se mantienen abiertos hasta repetir la comprobación correspondiente y registrar evidencia.

| Fase | Pendientes                                                                                                                                           |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01B  | Node incompatible, avisos de desarrollo, revisión de ESLint y exclusiones de Git.                                                                    |
| 02   | Colores duplicados entre CSS, SVG y Canvas. Contraste de la numeración del menú móvil sobre claro.                                                   |
| 03   | Foco oculto al tabular con el menú abierto, migración de anclas y pruebas, Projects activo en 404 y «Back to top» de VisionOps que lleva a Home.     |
| 07   | Solapamiento del retrato provisional a 320 y 360 px.                                                                                                 |
| 09   | Foco recortado en el índice de VisionOps a 600 px e imagen Open Graph ausente en la ficha.                                                           |
| 11   | URL pública real, canónicas, sitemap, robots, accesibilidad, rendimiento, coherencia entre local, CI y producción y pruebas adicionales disponibles. |

## Decisiones abiertas

Lorena puede revisar ahora la dirección documentada. Más adelante habrá que decidir si separar el rediseño en una rama, confirmar noche como opción inicial, validar proporciones del Hero y tonos secundarios y decidir si la galería combinará proyectos con categorías. Antes de publicar hará falta la URL pública real.

## Contenido por completar

La fuente editable es [src/content/portfolio.ts](src/content/portfolio.ts). El nombre, correo, titulación, Python, YOLO y OpenCV ya figuran en los datos. Mantener `null` o pendientes editables mientras falte información.

- Institución y año de graduación si se desean mostrar, intereses para Beyond Data, LinkedIn, GitHub, CV y retrato fotográfico opcional.
- Repositorio y vídeo real de VisionOps, versiones, decisiones, retos, aprendizajes, instrucciones reproducibles y evidencias de evaluación. Demo solo si existe.
- Otros proyectos y habilidades cuando estén confirmados.

## Registro breve

- 25/12/2026 · 00 dejó una referencia técnica y observaciones distribuidas entre las fases siguientes.
- 25/12/2026 · 01 reunió las decisiones y la planificación sin cambiar la aplicación.

Al cerrar una fase con permiso documental, actualizar fecha y objetivo, fila de estado, implementación real, última referencia comprobada, verificaciones y pendientes. Añadir una línea de avance y señalar el siguiente paso. Reservar el detalle histórico para [verificaciones](docs/verification.md).
