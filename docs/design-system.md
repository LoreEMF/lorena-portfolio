# Sistema visual del rediseño

La [visión](design-vision.md) explica el objetivo. Esta guía define cómo debe responder la interfaz. **Aprobado** indica una decisión de diseño para fases futuras. **Propuesta** indica una opción por probar. **Actual** describe el código en [globals.css](../src/app/globals.css) y [layout.tsx](../src/app/layout.tsx).

## Temas globales aprobados

| Uso                  | Noche                              | Día                                     |
| -------------------- | ---------------------------------- | --------------------------------------- |
| Fondo principal      | Midnight `#0B1020`                 | Crema arena `#F7F2EC`                   |
| Texto principal      | Marfil `#F7F2EC`                   | Midnight `#0B1020`                      |
| Acento               | Rosa editorial `#F45574`           | Rosa oscuro accesible, tono por validar |
| Detalles secundarios | Lavanda y azul cielo               | Tonos cálidos                           |
| Personaje            | Jersey rosa y pantalón azul oscuro | Jersey crema y pantalón marrón          |

La elección afecta a todas las páginas y se mantiene al navegar y volver a visitar la web. Incluir cabecera, menú abierto, pie, tarjetas, diagramas, Canvas, 404 y errores. Al cambiar de sección se conserva el tema. Para la primera visita sin preferencia guardada se **propone empezar en modo noche**.

La **hoja de estilos actual** define colores por duplicado en `@theme inline` y `:root`, con valores también incrustados en SVG y Canvas. El panel original y el CSS incluyen tinta `#27233D`, coral `#FF8A65`, cielo `#8EC5FC`, lavanda `#C4A7FF` y piedra `#CAC2B8`. Son referencias para ensayar, sin garantía de contraste en sus nuevos usos.

En **02** se propone agrupar los colores según su función (fondo, superficie, texto principal y secundario, acento, borde, foco y arte). Medir cada combinación con su fondo real, incluida la numeración del menú móvil claro que falló en la auditoría. Registrar los tonos y contrastes comprobados antes de darlos por definitivos.

## Tipografía y espacio

Se conservan las fuentes locales de Fontsource cargadas con `next/font/local`.

| Familia                 | Jerarquía y función                                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| Instrument Serif        | Título principal de página, encabezados de sección y nombres de proyectos. El nombre completo domina Home. |
| Instrument Serif Italic | Énfasis editorial breve en una palabra o parte del nombre.                                                 |
| Manrope                 | Párrafos, navegación, botones e instrucciones.                                                             |
| JetBrains Mono          | Numeración editorial, etiquetas y datos técnicos breves.                                                   |

Usar un título principal claro y subtítulos que reflejen la estructura de lectura. Mantener el texto seleccionable. Dar más espacio entre secciones que entre un título y su párrafo. Reservar espacio para la imagen antes de cargarla y para el contorno del foco.

Como punto de partida se propone revisar `.container`, `.section-kicker`, `.button` y `.tag` antes de crear variantes. Probar con fuentes cargadas, textos largos en inglés y ampliación del texto. Quedan por validar escala tipográfica, márgenes, anchos de lectura, separaciones, radios, sombras y tiempos de transición.

## Componentes y comportamiento

| Elemento             | Criterio para implementar y revisar                                                                                                                                                                                        |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cabecera             | Identidad con retorno a Home, navegación coherente, acceso a Contact y selector de tema. Identificar la ubicación actual también sin color. En 404 evitar marcar Projects.                                                 |
| Menú móvil           | Botón con nombre y estado expandido, enlaces en orden lógico. Al cerrar con Escape, devolver el foco al botón. Al salir con Tab, evitar que el panel tape el destino.                                                      |
| Selector de tema     | Mostrar y anunciar la elección, permitir teclado y tacto y conservar el foco al cambiar. Validar la persistencia tras recargar y el comportamiento sin almacenamiento.                                                     |
| Botones              | Acción principal destacada y secundaria de menor peso visual. Usar un botón para una acción como pausar o cambiar de tema.                                                                                                 |
| Enlaces              | Usar enlaces para cambiar de destino. Texto descriptivo, indicador visible de interacción y misma pestaña para rutas internas. Si falta la URL, omitir la acción o mostrar texto pendiente sin enlace.                     |
| Pie                  | Firma con acceso al inicio. «Back to top» devuelve al principio de la página en curso, incluida una ficha.                                                                                                                 |
| Tarjetas de Projects | Composición asimétrica con una pieza destacada, tamaños variables, bordes finos, esquinas ligeramente redondeadas, número, título serif, imagen integrada, etiquetas técnicas y flecha circular. Acceso claro por teclado. |
| Etiquetas e iconos   | Etiquetas breves y legibles. Reutilizar [icon.tsx](../src/components/ui/icon.tsx). Ocultar adornos a lectores de pantalla y nombrar los controles que solo tienen icono.                                                   |
| Ilustraciones        | Conservar la silueta completa, posición y expresión entre temas. Una sola descripción si aporta información, alternativa vacía si es decorativa. Mantener visible el aviso del almacén conceptual.                         |

Con un solo proyecto, dar todo el espacio necesario a VisionOps. Con varios, variar tamaños sin alterar la lectura lógica. En móvil apilar las tarjetas cuando lo pida el contenido. Evitar enlaces anidados y acciones que dependan de pasar el puntero.

### Estados de interacción

| Estado          | Qué debe percibirse                                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Reposo          | Acción y texto comprensibles sin interacción.                                                                                                  |
| `hover`         | Cambio sutil de borde, subrayado o flecha. Toda la información esencial ya está visible en táctil.                                             |
| `focus-visible` | Contorno identificable en ambos temas, completo incluso dentro del índice desplazable y junto a los bordes.                                    |
| `active`        | Respuesta inmediata al pulsar. Distinguirla de la selección persistente de tema o página, que también se comunica a tecnologías de asistencia. |
| `disabled`      | Control realmente inactivo, con estado comprensible. Por ejemplo, la pausa del arte con movimiento reducido.                                   |

## Adaptación y accesibilidad

- En escritorio, comprobar la composición en tres zonas del Hero y la asimetría de Projects. Reducir columnas antes de solapar textos, imagen o controles. En móvil, conservar el orden de lectura y la navegación con teclado al apilar.
- El menú actual cambia entre 600 y 601 px. Estos son anchos de prueba. Los cortes definitivos se decidirán con el contenido. Aplicar la [matriz de comprobaciones](roadmap.md#comprobaciones-de-implementación) y añadir 360 px para el retrato.
- Conservar el salto al contenido, encabezados semánticos, foco visible, contraste y controles manejables con teclado, ratón y tacto. Revisar recortes y desbordamiento en lugar de ocultarlos.
- Usar transiciones suaves y breves para el tema y el vestuario. Con `prefers-reduced-motion: reduce`, omitir desplazamientos y fundidos, presentar el contenido directamente y dejar el arte estático. Mantener pausa y reanudación cuando haya animación.
