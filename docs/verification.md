# Verificación local

Fecha: 21 de octubre de 2026. Entorno: Windows, Node.js 20.17.0, Chrome instalado localmente. La versión declarada del proyecto es Node 22.13+ para satisfacer los requisitos de todas las herramientas; la ejecución bajo esa versión y la CI remota deben verificarse en sus entornos respectivos.

Comprobaciones ejecutadas:

- ESLint, sin errores ni advertencias.
- TypeScript estricto y generación de tipos de rutas.
- Validación de contenido, enlaces y archivos configurados.
- Formato con Prettier.
- Build de producción de Next.js; páginas prerenderizadas, ficha VisionOps, favicon, PNG social, robots y sitemap.
- Quince pruebas Playwright, cinco por tamaño: escritorio 1440 × 1000, tablet 768 × 1024 y móvil 390 × 664.
- Navegación por anclas y rutas, menú móvil, teclado, Escape y enlace para saltar al contenido.
- Renderizado responsive sin desbordamiento horizontal y sin solapamiento de los botones de la portada.
- Canvas con cambios de imagen reales al animar y sin cambios cuando se pausa; preferencia de movimiento reducido respetada.
- Ausencia de errores de JavaScript en la navegación principal comprobada.
- Auditoría axe de Home y VisionOps en los tres tamaños, sin incidencias para WCAG 2 A/AA y 2.1 AA en las comprobaciones automáticas.
- Respuesta 404 real para un proyecto inexistente y funcionamiento de las rutas de metadatos.
- Revisión visual de capturas de escritorio, tablet y móvil. Los artefactos se guardan en `test-results/` y el informe en `playwright-report/`.

La primera revisión detectó contraste insuficiente en tres etiquetas del resumen de proyecto y poco espacio en la portada. Ambos problemas se corrigieron antes de repetir las pruebas.

No se han ejecutado Lighthouse, mediciones de Core Web Vitals en tráfico real, pruebas en Safari/Firefox, lector de pantalla ni el workflow de GitHub. La emulación móvil en Chrome no equivale a una prueba en un iPhone físico. No se ha publicado ni realizado push.

Sin `NEXT_PUBLIC_SITE_URL`, el sitemap se mantiene vacío y los metadatos sociales usan la base local. Configura una URL pública real y reconstruye antes de publicar. Los canales de contacto, CV y evidencia de VisionOps siguen pendientes de los datos de la propietaria.

La auditoría completa de npm identifica una cadena de lint con cinco avisos altos, documentada en [README](../README.md#estado-de-dependencias). La auditoría separada `npm audit --omit=dev` finalizó sin vulnerabilidades reportadas. No se aplican downgrades incompatibles ni parches locales de terceros.
