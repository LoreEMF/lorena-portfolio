# Sistema visual del rediseño

La [dirección creativa](design-vision.md) reúne las láminas, los textos y el recorrido aprobados. Aquí se especifica cómo debe responder la interfaz. La [aplicación local](../PROJECT_STATUS.md) ya usa los dos temas. Las medidas de las composiciones futuras se validarán con contenido real en sus respectivas fases.

## Temas globales aprobados

**Midnight en la primera visita.** Recordar la elección del visitante al navegar, recargar y volver. Aplicar el mismo fondo a todas las secciones de cada página. Separarlas con espacio, jerarquía tipográfica y líneas finas. Incluir cabecera, menú, pie, tarjetas, diagramas, Canvas, páginas de error y estados de interacción.

| Función          | Midnight  | Sand      |
| ---------------- | --------- | --------- |
| Fondo            | `#0B1020` | `#F7F2EC` |
| Superficie       | `#12192B` | `#FCF9F5` |
| Texto principal  | `#F7F2EC` | `#0B1020` |
| Texto secundario | `#A0A4B1` | `#5F5863` |
| Rosa             | `#F45574` | `#B42B4E` |
| Lavanda          | `#C4A7FF` | `#795CAD` |
| Azul             | `#8EC5FC` | `#3C70A2` |
| Coral            | `#FF8A65` | `#B84A25` |

### Aplicación en la Fase 02

- **Paleta compartida.** [CSS](../src/app/globals.css) define los colores en `:root` y sustituye los de Sand en `:root[data-theme="sand"]`. Usar `--background` para el fondo común, `--surface` para tarjetas y paneles, `--text` y `--muted` para texto. Tailwind enlaza sus utilidades mediante `@theme inline`. Los SVG usan las mismas variables y el Canvas lee la [paleta activa](architecture.md#gestión-del-tema).
- **Límites y controles.** `--line` separa secciones y `--border` perfila etiquetas. Reservar `--control` para el contorno del selector, `--focus` para el foco y `--tint` para superficies de interacción. Las líneas decorativas tenues por sí solas no identifican una acción. El índice desplaza el enlace enfocado dentro de la franja horizontal y dibuja su contorno hacia dentro.
- **Selector.** Botón circular de 44 × 44 px y punto rosa. El sol anuncia «Switch to Sand» y la luna «Switch to Midnight». Está disponible con el menú cerrado. Conserva el foco. La cabecera de 03 conserva el selector al compactarse.
- **Acción principal.** `--on-accent` da texto Midnight sobre el rosa de Midnight y texto marfil sobre el rosa de Sand. Los [contrastes medidos](verification.md#contraste-sobre-el-arte) en reposo son 5,77:1 y 5,56:1, también para los números del menú. El fondo al pasar el puntero usa `--accent-hover`.
- **Cambio de tema.** La página cambia de paleta de inmediato en ambos sentidos, sin barrido ni fundido de pantalla. Solo el sol y la luna intercambian su opacidad durante 200 ms, sin girar ni desplazarse. Con movimiento reducido, también cambian al instante. Conservar el foco, la posición de lectura y la pausa del arte.
- **Texto sobre el arte.** Las etiquetas del nudo llevan el fondo del tema al 94 % con margen interior. Hasta 800 px se atenúa la parte del arte de contacto que cruza el texto. El retrato provisional y el almacén tienen rótulos sobre fondos sólidos. Conservar «Illustration · not project output».

## Tipografía y espacio

Se conservan las fuentes locales de Fontsource cargadas con `next/font/local`.

| Familia          | Uso                                                                                                             |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| Instrument Serif | Nombre, especialización, títulos de sección y de proyectos. Cursiva para el apellido y énfasis editorial breve. |
| Manrope          | Párrafos, navegación, botones e instrucciones.                                                                  |
| JetBrains Mono   | Numeración editorial, contador del carrusel, etiquetas técnicas y tecnologías.                                  |

En la base de escritorio de 1600 px, el saludo mide 24 px, el nombre 140 px, el apellido 145 px, la especialización 68 px y la descripción 23 px. A 390 px, el nombre y el apellido miden 68 y 72 px. Partir de estas proporciones y ajustar según el espacio disponible. Los tamaños de exportación de los PNG incluyen la densidad de pantalla.

Usar un título principal claro y subtítulos semánticos. Mantener el texto seleccionable. Dar más espacio entre secciones que entre un título y su párrafo. Reservar espacio para las imágenes y para el contorno del foco. Revisar `.container`, `.section-kicker`, `.button` y `.tag` antes de crear variantes. Probar textos largos en inglés y ampliación del texto.

## Cabecera y navegación

- **Escritorio.** Cabecera que permanece visible al desplazarse (posición `sticky`) con fondo sólido, línea discreta, sin sombra ni cristal. En la base de 1600 px pasa de unos 87 a 64 px de alto. L. vuelve a Home. Mantener las posiciones horizontales de Home, About, Projects y Contact. Al bajar, reducir la marca, desplazar el selector a la derecha y retirar «Let’s talk ↗» del recorrido de teclado cuando se oculta.
- **Tablet y móvil.** Mantener la cabecera completa donde quepa, como en la lámina de 820 px. En móvil usar una altura estable de unos 59 px, con L., selector y botón de menú. Anunciar su estado, permitir Escape y restaurar el foco al botón al cerrar con Escape. Al salir con Tab, evitar que el menú tape el destino.
- **Implementación de 03.** Desde 47,5 rem (760 px con la configuración habitual) hay tres columnas con la navegación centrada. La barra mide 70 px a 820 y 87 px a 1600. Se compacta por encima de 96 px de desplazamiento y se expande al volver a 24 px o menos. La diferencia se reserva debajo de la barra. La altura y la marca cambian en 150 ms, de inmediato con movimiento reducido. El selector pasa al extremo sin animación lateral. Si «Let’s talk» tenía el foco, lo recibe el selector. Por debajo de 47,5 rem se mantienen 59 px, el menú numerado y los botones de 44 px.
- **Orientación.** Enlaces internos en la misma pestaña. Distinguir la ruta activa también sin color. Una ficha pertenece a Projects. En 404 evitar una selección falsa. Conservar el salto al contenido y el acceso al inicio de la página en curso. La cabecera debe dejar visibles el foco y los destinos de las anclas.

## Selección de proyectos en Home

La selección es editorial y se ordena con proyectos reales. La capacidad deseada a futuro es de 7 a 10 proyectos. Hoy solo hay uno. La galería de `/projects` es independiente de este carrusel.

| Proyectos seleccionados | Si caben dos tarjetas                                                                                          | Si cabe una tarjeta                        |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Uno                     | VisionOps estática y completa. Se propone formato panorámico, ilustración a la izquierda y texto a la derecha. | Una tarjeta estática a todo el ancho útil. |
| Dos                     | Ambas visibles, una grande y otra más pequeña, sin rotación.                                                   | Carrusel de dos posiciones.                |
| Tres o más              | Carrusel con dos tarjetas asimétricas visibles.                                                                | Carrusel con una tarjeta visible.          |

Cuando caben todos los seleccionados, omitir contador, barra, controles y temporizador. Conservar «View projects ↗» como acceso a la galería. Las láminas muestran el caso con más proyectos que posiciones visibles. Falta validar el formato panorámico individual con el contenido real.

### Abrir una ficha y cambiar de proyecto

Cada tarjeta visible, incluida la pequeña, abre su propia ficha directamente en la misma pestaña. Usar un único enlace por tarjeta con la flecha diagonal ↗ integrada, sin círculo. Pulsar, tocar o usar Enter tiene el mismo destino. Mantener la ilustración, el número, la categoría, el título y el resumen. La principal muestra también las tecnologías. Para VisionOps conservar «Illustration · not project output».

La fila inferior lleva a la izquierda el contador del **proyecto principal** y la barra **de tiempo**. «01 / 04» es un ejemplo. Calcular el total a partir de la selección. A la derecha van los tres botones circulares de anterior, pausa o reproducción y siguiente. En móvil esta fila sustituye a los puntos. Las referencias usan diámetros de 56 px en escritorio, 48 px en tablet y 44 px en móvil. Preservar el espacio táctil al estrechar la pantalla.

- **Ratón y tacto.** Las flechas inferiores cambian el proyecto principal sin abrir la ficha. Un deslizamiento horizontal avanza o retrocede sin activar el enlace al soltar. Permitir desplazamiento vertical y ampliación.
- **Teclado.** Tab y Mayús+Tab recorren enlaces visibles y controles. Enter abre un enlace. Enter o espacio activan un botón. Las teclas ← y → cambian de proyecto solo cuando el foco está en el carrusel. Mantener el foco visible en el control activado o en el proyecto enfocado cuando cambie de tamaño. Evitar que una tarjeta que sale se lleve el foco.
- **Lectores de pantalla.** Nombrar la sección y los controles en inglés. Comunicar el estado del botón de pausa y la posición tras una acción manual. Evitar anuncios repetidos por la reproducción automática. Excluir las tarjetas ocultas del recorrido y de la lectura.

### Tiempo, pausa y reanudación

El orden es circular. Avanzar una posición cada vez. En dos columnas, la grande sale a la izquierda, la pequeña crece y entra la siguiente por la derecha. Al retroceder se invierte el recorrido. Con una columna cambia la tarjeta visible. Mantener la altura estable y tomar **800 ms** como referencia para la transición.

| Situación                                                | Respuesta prevista                                                                                                                                                                                                                                                                                            |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primera entrada de la selección en pantalla              | Mostrar primero la selección inicial. Empezar entonces los **5 segundos** de exposición. La barra rosa se llena de izquierda a derecha. Al completarse, avanzar y reiniciar la barra.                                                                                                                         |
| Puntero o foco de teclado dentro de la tarjeta principal | Congelar el tiempo y la barra. Al salir ambos, continuar desde el progreso conservado si se permite la reproducción.                                                                                                                                                                                          |
| Puntero sobre la secundaria o los controles              | La mera presencia del puntero no pausa. El foco fuera de la principal tampoco bloquea por sí solo el avance. Proteger siempre el enlace enfocado.                                                                                                                                                             |
| Flecha, tecla de dirección o deslizamiento               | Mostrar el proyecto solicitado e iniciar un único intervalo de **10 segundos de inactividad**. La barra se llena durante esos 10 segundos y vuelve a empezar tras cada navegación manual. Al completarse, avanzar y recuperar el ritmo de 5 segundos. El puntero y el foco deben estar fuera de la principal. |
| Pausa explícita                                          | Congelar la barra hasta pulsar reproducir. Permitir navegación manual sin reactivar la reproducción. Al reanudar, conservar el progreso si sigue el mismo proyecto.                                                                                                                                           |
| Sección fuera de pantalla o pestaña oculta               | Suspender temporizador y transición. Al volver, conservar posición y estado de pausa, sin saltar proyectos por el tiempo transcurrido.                                                                                                                                                                        |
| Movimiento reducido                                      | Empezar en pausa. Permitir navegación manual directa, sin deslizamientos, fundidos ni crecimiento animado.                                                                                                                                                                                                    |

La pausa explícita prevalece sobre la reanudación por inactividad, el cambio de foco, el cambio de tema y el retorno a la página. Cuando todas las tarjetas ya quepan al cambiar de ancho, detener la reproducción y retirar los controles sobrantes.

## Componentes y estados

Usar enlaces para cambiar de destino y botones para acciones. Omitir enlaces ausentes. Reutilizar [iconos](../src/components/ui/icon.tsx). Ocultar adornos a lectores de pantalla y nombrar controles de solo icono. Dar una sola descripción a una ilustración informativa y una alternativa vacía si es decorativa.

En la galería de Projects conservar composición asimétrica, bordes finos, esquinas ligeramente redondeadas, número, título serif, imagen integrada y etiquetas. La navegación del carrusel corresponde a Home.

### Estados de interacción

| Estado          | Qué debe percibirse                                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Reposo          | Acción y texto comprensibles sin interacción.                                                                                                  |
| `hover`         | Cambio sutil de borde, subrayado o flecha. Toda la información esencial ya está visible en táctil.                                             |
| `focus-visible` | Contorno identificable en ambos temas, completo incluso dentro del índice desplazable y junto a los bordes.                                    |
| `active`        | Respuesta inmediata al pulsar. Distinguirla de la selección persistente de tema o página, que también se comunica a tecnologías de asistencia. |
| `disabled`      | Control realmente inactivo, con estado comprensible. Por ejemplo, la pausa del arte con movimiento reducido.                                   |

## Adaptación y accesibilidad

- Usar las láminas de 390, 820 y 1600 px como puntos de comparación. Explorar el paso de composición vertical a lateral entre 430 y 600 px. En el estudio se ensayó la cabecera compacta y una tarjeta por debajo de 760 px. Validar estos cambios con el contenido, el zoom y el espacio disponible. La prueba de 600/601 px se conserva junto a 759/760/761 px en la [matriz de pruebas](roadmap.md#comprobaciones-de-implementación).
- Revisar foco, orden de lectura, contraste, recortes y desbordamiento en ambos temas. Ninguna acción depende exclusivamente del puntero o de un gesto. Verificar los extremos de la curva junto al nombre, figura y selección en cada disposición.
- Respetar movimiento reducido en toda la página. El Canvas conserva sus [controles y límites de actividad](architecture.md#arte-y-recursos).
