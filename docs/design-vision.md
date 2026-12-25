# Dirección creativa

**La primera pregunta que debe responder la portada es «¿quién es Lorena Elena Mohanu?»** La siguiente es «¿qué hace y cómo puedo conocer su trabajo?». La ciencia de datos, la inteligencia artificial, las matemáticas y la creatividad se entienden a través de su presentación y de lo que ha construido.

Esta es la dirección aprobada para el rediseño. Consulta el [estado actual](../PROJECT_STATUS.md) para saber qué existe y el [sistema visual](design-system.md) para aplicar estos criterios.

## Cómo leer las referencias

| Original aportado por la propietaria             | Qué conservar                                                                                                                                                                |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Panel de diseño](../diseño_porfolio_ideal.png)  | Títulos en Instrument Serif con énfasis en cursiva, márgenes amplios, líneas finas, acentos rosas y equilibrio entre texto y arte. El panel **03 PROJECTS** guía la galería. |
| [Lorena de día](../personaje_lorena_dia.png)     | Saludo de cuerpo entero, jersey crema y pantalón marrón.                                                                                                                     |
| [Lorena de noche](../personaje_lorena_noche.png) | Mismo gesto, jersey rosa y pantalón azul oscuro.                                                                                                                             |

Las decisiones que siguen prevalecen sobre la lámina. El retrato de About, las cifras, las categorías, las herramientas y el supuesto vídeo del almacén son ejemplos gráficos. Solo se publican datos confirmados en [portfolio.ts](../src/content/portfolio.ts) y materiales auténticos.

## Composición y tono aprobados

El tono es personal, cercano y profesional. La composición editorial y minimalista combina texto breve, espacios libres y detalles artísticos con una función clara. La elegancia se apoya en la jerarquía, el contraste y la repetición discreta de formas. Reservar la mayor densidad de tarjetas para Projects.

El visitante elige **noche o día** en la cabecera. La paleta acompaña toda la visita y se recuerda al volver. Al desplazarse o abrir otra página se conserva el tema elegido. Separar secciones con espacio, títulos o líneas finas.

### Hero

El Hero es la presentación al comienzo de Home. En escritorio se lee en tres zonas.

| Izquierda                                                                                                     | Centro                                                                                             | Derecha                                                                                  |
| ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Saludo corto, **Lorena Elena Mohanu** con la máxima jerarquía, énfasis en cursiva o rosa y acceso a About Me. | Lorena saludando de cuerpo entero sobre fondo limpio, sombra inferior sutil y muy poca decoración. | Especialización profesional, presentación breve, eslogan secundario y acceso a Projects. |

«Turning data into meaningful impact.» cede protagonismo al nombre. El visitante debe poder identificar a Lorena y encontrar ambos destinos aunque no haya animación. Para móvil se propone leer nombre, personaje, presentación y accesos en vertical. Validar proporciones y orden de teclado en la Fase 05.

### Personaje y matemáticas

Los originales muestran gafas, pelo ondulado, una mano levantada y los pies cruzados. Al cambiar de vestuario deben permanecer estables el rostro, la expresión, la postura y las proporciones. Los ojos permanecen estáticos en la primera versión. Preparar copias transparentes optimizadas con sombras por tema en 04, conservando intactos ambos PNG.

El nudo matemático actual deja el Hero en 05. En 07, **Education** lo recupera para relacionar la formación de Lorena con la exploración visual de las matemáticas. Conservar su geometría, pausa y optimizaciones según la [arquitectura](architecture.md#arte-y-recursos). El texto debe entenderse con la figura detenida.

## Recorrido previsto

| Página                     | Qué debe poder hacer la persona que visita la web                                                                                                                                                     |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home · `/`                 | Identificar a Lorena, leer un resumen, descubrir proyectos destacados y encontrar la invitación a contactar y el pie. Orientativamente dos o tres pantallas de ordenador, con desplazamiento natural. |
| About Me · `/about`        | Conocer su historia en **Who I am**, su formación en **Education**, sus herramientas en **Skills & Tools** y sus intereses reales en **Beyond Data** cuando los aporte.                               |
| Projects · `/projects`     | Explorar tarjetas asimétricas tipo Bento Grid, con un proyecto destacado. Una sola tarjeta de VisionOps debe sentirse completa por sí misma.                                                          |
| Ficha · `/projects/[slug]` | Entender problema, enfoque, alcance y evidencia. Profundizar solo donde haya información útil, con desplegables cuando faciliten la lectura. Volver a la galería.                                     |
| Contact · `/contact`       | Elegir un canal confirmado o descargar el CV si está disponible. Con el correo basta para ofrecer una acción útil.                                                                                    |
| 404 y errores              | Entender qué ocurrió y poder volver al inicio, navegar a otro módulo o reintentar cuando proceda.                                                                                                     |

Las páginas internas se abren en la misma pestaña. La cabecera orienta y el pie permite volver arriba en la página actual. Evitar el desplazamiento forzado. El movimiento debe explicar un cambio, como el de vestuario, o confirmar una acción. Con movimiento reducido, mostrar directamente el resultado.

## Pendiente de validar

- Noche como valor inicial propuesto, colores secundarios y contraste de cada estado.
- Proporciones del Hero y orden móvil con el nombre completo y las ilustraciones reales.
- Si las tarjetas de proyectos convivirán con tarjetas de categorías. Hasta decidirlo, trabajar con los proyectos reales.
- Textos definitivos en inglés e intereses que Lorena quiera compartir.

## Ideas futuras sin autorización de implementación

Seguimiento del puntero con los ojos, parpadeos naturales, microinteracciones adicionales, transiciones creativas entre páginas y nuevas interacciones matemáticas. Posibles escenas de Lorena con café en About Me, libros en Education, ordenador en Projects, despidiéndose en Contact y con lupa en la 404.

**Evitar** frases genéricas repetidas, párrafos que duplican una ficha, métricas de relleno, estética de plantilla tecnológica, tarjetas para cada fragmento de texto, decoración sin función y animaciones que compitan por la atención.
