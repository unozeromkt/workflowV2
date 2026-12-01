# AIBot24 — implementación de la landing

Ruta: `/productos/aibot24`. La landing tiene navegación, pie y marca de producto propios. En esta ruta, `Header`, `Footer` y `WhatsAppCTA` de `components/SiteChrome.tsx` no se renderizan; también se contempla la barra final de la URL. Las demás páginas conservan la navegación de Workflow y su enlace a AI & Herramientas. El exportador estático incluye la ruta.

## Dirección visual de Workflow AI

La revisión visual responde a la petición de aumentar contraste, jerarquía y presencia de producto. La navegación oscura y el hero comparten fondo tinta para formar una entrada continua, con titular blanco, acento turquesa, CTA dominante y el video aportado por el usuario. La portada incorpora un botón de reproducción con círculos concéntricos. Divisores curvos enlazan hero y galería, integraciones y casos de uso, y preguntas frecuentes y cierre. Las capturas reales y los mockups se conservan en la galería y los bloques de beneficios, donde cada imagen acompaña una función concreta.

El CTA intermedio es un panel azul con textura diagonal, esquinas asimétricas, botón «Activa AIBot24» y `ConversationArtwork`. El cierre combina fondo navy texturizado, `ProductNetworkArtwork` y el botón «Instalar en Bitrix24». Estas ilustraciones conceptuales se construyen con CSS y SVG decorativos: representan conversaciones y conexiones del producto, sin añadir cifras ni simular resultados.

Se mantiene Archivo y la relación azul, cian y tinta de Workflow. La referencia inicial [Genesis en designmd.ai](https://designmd.ai/chef/genesis) se consultó para la primera versión; el rediseño desarrolla una composición propia orientada al producto. No se importan un tema ni nuevas fuentes. Los estilos están aislados en los módulos CSS de `components/products`, incluidos `ProductLanding`, `ProductGallery`, `HeroVideo`, `ProductArtwork` y `UseCaseCards`.

La cabecera exclusiva muestra una variante monocromática clara del logo, obtenida mediante CSS, y la firma «Una herramienta de Workflow», enlaces a producto, recorrido y planes, y acceso directo al Marketplace. El pie mantiene el vínculo con Workflow y el contacto de soporte. Los componentes de producto permiten reutilizar este patrón en otra landing.

## Logo, capturas y mockups

- `public/products/aibot24/logo.png` conserva intacto el PNG original adjuntado por el usuario. `ProductMark` mantiene el símbolo y la palabra; el encuadre CSS elimina únicamente margen visual. Solo la cabecera aplica el tratamiento monocromático: el logo conserva sus colores originales en los demás usos, incluido el arte del cierre. Se retiró la marca provisional con destellos.
- Se incorporan siete capturas de la interfaz: panel de actividad, identidad, instrucciones, integraciones, analítica, conversaciones y consola de inicio. A petición del usuario se editaron las imágenes aportadas para sustituir identidades por nombres y empresas de ejemplo. Las versiones publicadas son los archivos `*-demo.webp`, de 1305 × 658. Los detalles de la edición se documentan en [capturas de demostración](./aibot24-capturas-demo.md).
- [El inventario de activos](./aibot24-assets.json) conserva la ruta local, descripción, dimensiones, tamaño y URL oficial exacta de cada captura. El orden editorial de la galería está en `productSlides`, dentro de `data/aibot24.ts`.
- `ProductMockup` añade marcos de navegador y portátil con CSS alrededor de las mismas capturas con identidades de ejemplo utilizadas en la galería. Los bloques de beneficios e integraciones muestran instrucciones, analítica y herramientas conectadas. La galería ofrece las siete vistas completas sin perspectiva y permite examinarlas en mayor tamaño. El video sustituye al mockup que aparecía en el hero de la versión anterior.
- La nota junto a la galería aclara que los nombres, empresas y avatares son ejemplos. Las cifras de la interfaz no se presentan como resultados obtenidos por clientes de esta landing.

## Interacción y accesibilidad

La galería reúne captura, título, descripción y controles en una consola compacta. En escritorio, una barra lateral contiene las siete vistas; en móvil y pantallas de poca altura se utiliza un selector nativo. Los botones anterior/siguiente, el contador y «Ampliar imagen» comparten la barra superior.

El carrusel no avanza automáticamente. Permite desplazamiento táctil, selección directa por nombre, teclas de flecha y Home/End. Utiliza desplazamiento nativo con CSS scroll snap; `scrollend` dispone de una alternativa por temporizador para navegadores que no implementan el evento.

El botón «Ampliar imagen» abre un `dialog` nativo, con vista ajustada o a tamaño real, cierre con Escape y restauración del foco al control que lo abrió. La galería anuncia el cambio confirmado de pantalla, reserva el espacio de las imágenes y respeta la preferencia de movimiento reducido.

`UseCaseCards` muestra cinco tarjetas abiertas: inmobiliarias, clínicas, concesionarios, servicios profesionales y centros de contacto. Cada una incluye sector, titular, descripción visible, etiquetas de función y un motivo SVG decorativo propio. La composición de tres tarjetas y dos más anchas se adapta a dos columnas y después a una; no requiere hover ni expandir contenido. Se mantiene la aclaración de que son ejemplos de aplicación, no clientes ni casos de éxito.

Se conservan el recorrido interactivo de cuatro pasos, los acordeones nativos de preguntas frecuentes, el foco visible y los enlaces directos al Marketplace. Las conversaciones del recorrido se identifican como ilustrativas. No se presentan métricas ni testimonios inventados.

## Validación comercial

Fuente oficial consultada el 1 de diciembre de 2026: [AIBot24 en Bitrix24 Marketplace](https://www.bitrix24.es/apps/app/workflow.aibot24_prod/). El CTA conserva la URL del brief, incluido `?moved_from=US`.

- La descripción confirma atención 24/7, cualificación, derivación, base de conocimiento, mapeo al CRM, etiquetado y analítica.
- Confirma PDF, Word, Excel y web como fuentes de conocimiento, Google Calendar y calendario Bitrix24 para agenda, y OpenLines para atención. No se anuncia WhatsApp como integración nativa independiente.
- Las condiciones publican precios base de 40 USD/mes para un agente y 70 USD/mes para dos. La landing no añade descuentos, pruebas gratuitas, uso ilimitado ni costes incluidos no documentados. Remite al Marketplace para las condiciones vigentes.
- Las instrucciones de instalación indican autorización de permisos, sincronización del portal y gestión de agentes desde el panel de AIBot24. Se pide revisar los permisos reales de la ficha.
- El soporte coincide con los canales existentes de Workflow.

Las fuentes visuales oficiales y las rutas de las versiones editadas están documentadas en [aibot24-assets.json](./aibot24-assets.json). Se retiraron de los recursos públicos las capturas anteriores y el archivo sin uso `marketplace-interface.webp`.

## Video de presentación

El usuario aportó `AIBot24_explainer_ES_16x9.mp4`, incorporado como `public/products/aibot24/explainer-es.mp4`. La copia mantiene el contenido del original. El archivo dura 67,5 segundos, tiene resolución 1920 × 1080, video H.264 a 30 fps y audio AAC. La duración real reemplaza la referencia inicial de 75 segundos del brief.

`public/products/aibot24/explainer-poster.jpg` es un fotograma del propio video, tomado aproximadamente en el segundo 47,23. Muestra el panel de conversaciones y citas con el titular «Conversaciones que generan información». Las rutas de video y portada se declaran en `aibot24.video`, dentro de `data/aibot24.ts`.

`HeroVideo` presenta el video en el hero con relación 16:9, sin borde exterior, `preload="none"` y `playsInline`. El usuario inicia la reproducción con un botón accesible por teclado; al reproducir se muestran los controles nativos. El componente contempla carga, error con reintento y volver a reproducir al terminar. No hay reproducción automática. El botón translúcido mide 60 px (56 px en móvil) y lo rodean ondas pequeñas y transparentes con un ciclo continuo de 3,6 segundos, animando únicamente transformación y opacidad. Un control visible permite pausar y reactivar la animación; con la preferencia de movimiento reducido los círculos permanecen estáticos y ese control se oculta.

Se eliminó el bloque posterior «Próximamente». El archivo contiene titulares y texto visual en las escenas, pero no incluye una pista independiente de subtítulos; tampoco se ha aportado un WebVTT ni verificado una transcripción completa del audio. Esos textos visuales no se presentan como subtítulos completos. Para añadirlos, incorporar un `.vtt` validado y pasar su ruta mediante la propiedad opcional `captions` de `HeroVideo`; actualmente no se renderiza una pista inexistente.

## Idioma y medición

El proyecto solo implementa español (`lang="es"`) y no incluye infraestructura de localización ni analítica. La landing sigue ese alcance, con metadatos propios y canonical. Los CTA incluyen `data-marketplace-section` para facilitar una futura conexión al proveedor de analítica, sin introducir uno nuevo. El video ya está disponible; sus eventos de reproducción y avance podrán conectarse cuando se incorpore una herramienta de medición. Un clic al Marketplace no se reporta como instalación.

## Validación local

Ejecutar `npm test` para compilar y revisar el HTML de las rutas; `node scripts/export-static.mjs` para generar el paquete de GoDaddy con la nueva página. La comprobación global `npx tsc --noEmit` tiene errores previos de tipos de Cloudflare en `db/index.ts` y `worker/index.ts`, ajenos a esta landing.
