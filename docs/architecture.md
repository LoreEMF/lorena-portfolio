# Arquitectura del porfolio

El repositorio contiene la web que **explica** VisionOps. El procesamiento de vídeo pertenece al proyecto descrito. El porfolio usa archivos locales, sin base de datos ni backend propio. Mantener Next.js App Router, React, TypeScript estricto, Tailwind con CSS personalizado y compatibilidad con Vercel.

## Arquitectura actual

En App Router, cada `page.tsx` expone una página y el `layout.tsx` raíz la envuelve. Una dirección como `/#about` desplaza la vista a un elemento de Home. La parte que empieza por `#` se llama **ancla**. Un **slug** es el identificador de un proyecto en la URL, como `visionops`.

| Archivo existente                                                                        | Responsabilidad y dependencias                                                                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [src/app/layout.tsx](../src/app/layout.tsx)                                              | Idioma inglés, fuentes locales, estilos globales, metadatos base, color de navegador y salto a `#main-content`.                                                                                                                                                                     |
| [src/app/page.tsx](../src/app/page.tsx)                                                  | Compone `/` con Home, About, Selected Work, Skills y Contact. Monta cabecera, apariciones al desplazarse, contenido y pie. Hay fondos claros y oscuros por sección.                                                                                                                 |
| [Plantilla de ficha](../src/app/projects/[slug]/page.tsx)                                | `/projects/visionops` es la única ficha. `generateStaticParams` toma los slugs de `projects`. Se espera `params`, se busca el proyecto y se generan sus metadatos. `dynamicParams = false` limita las rutas generadas y la página llama a `notFound()` si no encuentra el proyecto. |
| [not-found.tsx](../src/app/not-found.tsx) y [error.tsx](../src/app/error.tsx)            | La 404 reutiliza cabecera y pie en modo detalle. El error ofrece reintento y vuelta a Home.                                                                                                                                                                                         |
| [src/lib/site.ts](../src/lib/site.ts)                                                    | Define los identificadores de navegación, el nombre visible, los textos generales y la lectura de la URL pública.                                                                                                                                                                   |
| [Cabecera](../src/components/site-header.tsx) y [pie](../src/components/site-footer.tsx) | Cada página que los usa los monta explícitamente. En Home la cabecera observa secciones. En modo `detail` marca Projects y enlaza a `/#…`. El pie en ese modo envía «Back to top» a `/#home`.                                                                                       |
| [src/app/globals.css](../src/app/globals.css)                                            | Importa Tailwind, define colores y clases compartidas, estilos de secciones, variantes de detalle, cortes de pantalla, foco y movimiento reducido.                                                                                                                                  |

### Contenido y componentes

- [portfolio.ts](../src/content/portfolio.ts) concentra `profile`, `skillGroups`, el tipo `Project`, `projects` y la lista editorial `pendingContent`. Algunos titulares están en las páginas. El nombre visible se calcula con `profile.fullName ?? profile.name`. La cabecera y la firma leen `profile.name` directamente.
- `projects` alimenta la tarjeta de Home, la ficha, sus metadatos y el sitemap. Cambiar un slug exige revisar todos esos consumidores, reconstruir y probar el acceso directo. Los nueve apartados actuales y su índice están en la plantilla. La ficha y la tarjeta comparten [ProjectVisual](../src/components/art/project-visual.tsx).
- [check-content.ts](../scripts/check-content.ts) comprueba formato de correo, enlaces externos HTTPS, rutas locales y archivos, slugs únicos, pista de vídeo y coincidencias literales entre capacidades implementadas y previstas. Los pendientes se imprimen para revisión. La veracidad y calidad de las evidencias requieren revisión humana.
- Mantener públicos únicamente los datos destinados a la web, en inglés. Usar `null` para datos ausentes donde lo permita el tipo, listas vacías o pendientes editoriales explícitos. Al añadir campos, revisar tipos, validación, presentación sin datos y pruebas.

### Servidor y cliente

Las páginas y el layout son componentes de servidor. Preparan el contenido y los metadatos. Las partes con estado, eventos o funciones del navegador se delimitan con `"use client"`. Hoy son `SiteHeader`, [RevealController](../src/components/reveal.tsx), `GenerativeField` y la pantalla de error. El pie, los iconos y las ilustraciones SVG se reutilizan sin gestionar estado propio.

### Arte y recursos

- [GenerativeField](../src/components/art/generative-field.tsx) proyecta un nudo paramétrico tridimensional sobre Canvas 2D. La variante `hero` responde al puntero y permite pausar o reanudar. `contact` es estática. Se limitan los dibujos a 30 por segundo y la densidad de píxeles a 1,5, con menos curvas y muestras en superficies pequeñas.
- Conservar el bucle mediante `requestAnimationFrame` y referencias, sin actualizar estado React por fotograma. Respetar pausa manual y movimiento reducido. Detener la animación fuera de pantalla y en pestañas ocultas. Al desmontar, cancelar fotogramas, desconectar observadores de tamaño y visibilidad y retirar escuchas. Verificarlo también al cambiar de ruta o tema.
- [PortraitStudy](../src/components/art/portrait-study.tsx) muestra un marcador geométrico mientras falte foto. [VisionScene](../src/components/art/vision-scene.tsx) dibuja el almacén SVG con aviso de ilustración. Un vídeo real necesita archivo y pista en inglés, como explica el [manual](../documentacion.md).
- Las tres [referencias originales](design-vision.md#cómo-leer-las-referencias) se guardan en la raíz y siguen fuera de la interfaz. `public/` aún no existe. Se prevé guardar allí derivados optimizados, conservando originales y distinguiendo ilustración, retrato y evidencia. Las fuentes se sirven localmente desde Fontsource.

## Arquitectura objetivo

La navegación multipágina está aprobada. Los archivos marcados como nuevos son destinos previstos. La estructura interna concreta se decidirá al extraer piezas reutilizables.

| Destino            | Archivo bajo `src/app/`                  | Responsabilidad                                                                                                  |
| ------------------ | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/`                | `page.tsx` existente                     | Hero con Lorena, resumen, selección de proyectos, invitación a contactar y pie.                                  |
| `/about`           | `about/page.tsx` nuevo                   | Who I am, Education con arte matemático, Skills & Tools y Beyond Data.                                           |
| `/projects`        | `projects/page.tsx` nuevo                | Galería de tarjetas a partir de `projects`. Reutilizar la tarjeta en la selección de Home.                       |
| `/projects/[slug]` | `projects/[slug]/page.tsx` existente     | Ficha adaptable y retorno a Projects. Derivar el índice de los apartados presentes para evitar anclas huérfanas. |
| `/contact`         | `contact/page.tsx` nuevo                 | Invitación breve y canales confirmados de `profile`.                                                             |
| 404 y errores      | `not-found.tsx` y `error.tsx` existentes | Recuperación coherente con el tema y el destino válido.                                                          |

### Migración de la navegación

1. En 03 crear los destinos con contenido existente reutilizable antes de apuntar a ellos. Conservar durante la transición las secciones necesarias de Home hasta disponer de su reemplazo. Compartir cabecera y pie sin duplicarlos si pasan al layout.
2. Cambiar `navigation` y sus consumidores juntos. Usar enlaces internos en la misma pestaña, preferentemente `Link` entre páginas. Derivar la ubicación activa de la ruta. Una ficha pertenece a Projects y una 404 debe evitar selecciones falsas.
3. Revisar logotipo, menú, botones, enlaces de texto, pie, «Back to projects» y «Start a conversation». Mantener el salto al contenido y el índice interno de ficha. Comprobar avance, retroceso, recarga y entrada directa.
4. Antes de retirar identificadores de Home, decidir el tratamiento de marcadores antiguos. El fragmento se interpreta en el navegador. Si se requiere compatibilidad, probarla desde una URL guardada.

| Origen actual          | Destino previsto                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `/#home`               | `/` para ir a Home. Para «Back to top», principio del documento actual.               |
| `/#about` y `/#skills` | `/about` y su sección Skills & Tools. Se propone `/about#skills` para acceso directo. |
| `/#projects`           | `/projects` → ficha real → `/projects`.                                               |
| `/#contact`            | `/contact`.                                                                           |

### Gestión del tema

Está aprobado que el **selector de la cabecera** conserve la elección en todas las rutas y visitas. Como **propuesta técnica**, aplicar el tema en la raíz y compartir variables CSS por función entre interfaz y SVG. Leer los colores necesarios al dibujar Canvas, incluso si está pausado, sin reiniciar la animación. Revisar también el color del navegador.

Evaluar almacenamiento local en 02. Mantener la lectura del navegador aislada del servidor. Probar primera visita, recarga, retorno, preferencia no disponible y cambio con movimiento reducido. Evitar destellos del tema equivocado y discrepancias al activar React sobre el HTML inicial (hidratación). Preservar el prerenderizado cuando sea posible. No se ha elegido una biblioteca nueva.

### Metadatos y buscadores

La dirección **canónica** indica cuál es la URL principal de una página. El **sitemap** enumera las páginas para los buscadores. **Open Graph** determina qué título, descripción e imagen aparecen al compartir una página en servicios compatibles.

Hoy `getSiteUrl()` acepta una URL HTTP o HTTPS válida. Sin ella, la base de metadatos es local, se omiten las direcciones canónicas, el [sitemap](../src/app/sitemap.ts) devuelve una lista vacía y [robots](../src/app/robots.ts) omite el enlace al sitemap. Con URL, el mapa incluye Home y las fichas. La [imagen social general](../src/app/opengraph-image.tsx) se genera localmente.

En 03 incorporar las páginas nuevas al mapa y revisar títulos y canónicas por ruta. En 09 comprobar `og:image` en la ficha. Next.js puede sustituir el objeto `openGraph` de un nivel anterior al declarar el de la ficha. Verificar la etiqueta y su recurso en la salida real. En 11 reconstruir con `NEXT_PUBLIC_SITE_URL` real y contrastar canónicas, imágenes sociales, `/robots.txt` y `/sitemap.xml` con el dominio previsto.

## Riesgos y evolución de las pruebas

[portfolio.spec.ts](../tests/portfolio.spec.ts) tiene siete casos en tres perfiles de [Playwright](../playwright.config.ts). Varias expectativas describen la versión actual. Actualizarlas en la fase que cambie el comportamiento, manteniendo cobertura de errores y accesibilidad.

| Cambio                     | Regresión que hay que detectar                                                                                                                                                                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Temas y rutas (02–03)      | Tema que se pierde, foco oculto con el menú abierto, enlaces que aún esperan anclas, 404 con ubicación falsa y retorno a Home desde el pie de la ficha. Probar también el menú abierto con axe.                                                  |
| Hero, Home y About (05–07) | Las pruebas esperan el eslogan como título, dos Canvas en Home y controles dentro de `.hero-art`. Adaptarlas al nombre, orden de lectura y destino real del arte. Mantener las comprobaciones de fotogramas, pausa y reanudación al trasladarlo. |
| Galería y ficha (08–09)    | Evitar depender de una tarjeta o nueve apartados fijos al generalizar. Probar con datos reales, recursos ausentes, índice accesible, slug inexistente y metadatos de ficha.                                                                      |
| Contact y cierre (10–11)   | Confirmar enlaces activos según los datos y navegación de recuperación. Un sitemap vacío puede superar la prueba actual. Verificar su contenido.                                                                                                 |

Las capturas y axe fuerzan visibles elementos con `data-reveal`. Revisar además el desplazamiento natural. Seguir el [protocolo](roadmap.md#comprobaciones-de-implementación) para anchos, teclado y pruebas de producción.

**Consulta local de Next.js 16.5.3.** En `node_modules/next/dist/docs/app/` se revisaron las guías de páginas y layouts, navegación, componentes de servidor y cliente, metadatos e imágenes sociales, y las referencias de `generateStaticParams`, `generateMetadata` y sitemap. Al cambiar de versión, consultar las guías instaladas correspondientes.
