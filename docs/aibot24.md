# AIBot24 — implementación de la landing

Ruta: `/productos/aibot24`. La landing tiene navegación, pie y marca de producto propios. En esta ruta, `Header`, `Footer` y `WhatsAppCTA` de `components/SiteChrome.tsx` no se renderizan; también se contempla la barra final de la URL. Las demás páginas conservan la navegación de Workflow y su enlace a AI & Herramientas. El exportador estático incluye la ruta.

## Dirección visual de Workflow AI

La revisión visual responde a la petición de aumentar contraste, jerarquía y presencia de producto. La navegación oscura y el hero comparten fondo tinta para formar una entrada continua, con titular blanco, acento turquesa, CTA dominante y el video aportado por el usuario. La portada incorpora un botón de reproducción con círculos concéntricos. Divisores curvos enlazan hero y galería, integraciones y casos de uso, y preguntas frecuentes y cierre. Las capturas reales y los mockups se conservan en la galería y los bloques de beneficios, donde cada imagen acompaña una función concreta.

El CTA intermedio es un panel azul con textura diagonal, esquinas asimétricas, botón «Activa AIBot24» y `ConversationArtwork`. El cierre combina fondo navy texturizado, `ProductNetworkArtwork` y el botón «Instalar en Bitrix24». Estas ilustraciones conceptuales se construyen con CSS y SVG decorativos: representan conversaciones y conexiones del producto, sin añadir cifras ni simular resultados.

Se mantiene Archivo y la relación azul, cian y tinta de Workflow. La referencia inicial [Genesis en designmd.ai](https://designmd.ai/chef/genesis) se consultó para la primera versión; el rediseño desarrolla una composición propia orientada al producto. Para la actualización del 4 de diciembre de 2026 también se consultaron referencias de 21st, sin adoptar componentes, temas ni plantillas de ese catálogo. No se importan un tema ni nuevas fuentes. Los estilos están aislados en los módulos CSS de `components/products`, incluidos `ProductLanding`, `ProductGallery`, `ProductCapabilities`, `HeroVideo`, `ProductArtwork` y `UseCaseCards`.

La cabecera exclusiva muestra una variante monocromática clara del logo, obtenida mediante CSS, y la firma «Una herramienta de Workflow», enlaces a producto, voz y chat, analista IA y planes, y acceso directo al Marketplace. El pie mantiene el vínculo con Workflow y el contacto de soporte. Los componentes de producto permiten reutilizar este patrón en otra landing.

## Comunicación inteligente y Analista de Métricas

La actualización del 4 de diciembre de 2026 añade dos secciones en `ProductCapabilities.tsx`, manteniendo la dirección visual aprobada:

- **Comunicación inteligente**, después del CTA intermedio «Cada conversación importa» y antes de las historias de funcionalidades. El titular «Voz, chat y seguimiento. Una sola operación.» introduce agentes autónomos de voz y chat, telefonía cloud y softphone. Un panel tinta combina la captura de inicio con tres beneficios: PBX con colas y extensiones, seguimiento por inactividad y horarios, y contexto de conversaciones e historial de llamadas. La lista superior distingue los cinco tipos de herramientas y el CTA dirige al Marketplace.
- **Analista de Métricas**, después de las dos historias de funcionalidades y antes del recorrido interactivo. «Tus métricas, en una conversación.» presenta consultas en lenguaje natural, indicadores, comparación de periodos, gráficos y tablas interactivas. La captura vertical del analista se muestra completa en una composición de dos columnas, con fondo menta y divisor curvo; en móvil pasa debajo del texto. No se inventan respuestas, gráficos de resultados ni cifras promocionales.

El hero y los metadatos mencionan voz, chat y analítica. La segunda historia conserva el foco en contexto comercial y acceso al chat y CRM; la sección del analista desarrolla el análisis de indicadores. El bloque de integración con Bitrix24 utiliza la captura de reglas de seguimiento para demostrar la conexión con el embudo. Las preguntas frecuentes incluyen llamadas y consultas al analista.

## Logo, capturas y mockups

- `public/products/aibot24/logo.png` conserva intacto el PNG original adjuntado por el usuario. `ProductMark` mantiene el símbolo y la palabra; el encuadre CSS elimina únicamente margen visual. Solo la cabecera aplica el tratamiento monocromático: el logo conserva sus colores originales en los demás usos, incluido el arte del cierre. Se retiró la marca provisional con destellos.
- Se incorporan seis capturas nuevas aportadas por el usuario el 4 de diciembre de 2026. Cinco panorámicas forman el carrusel: comunicación inteligente, configuración de agentes, seguimiento, métricas y monitor de conversaciones. La sexta, el retrato del Analista de Métricas, se reserva para su sección independiente. Los archivos publicados son `*-v2.webp`, con dimensiones propias de cada captura; sustituyen las referencias anteriores `*-demo.webp` en la página, la galería, los mockups y los metadatos sociales.
- Tres capturas se editaron con `image_gen` para sustituir nombres, empresas y teléfonos por ejemplos. Las otras tres conservan el contenido original. Las seis se optimizaron a WebP con Sharp. Los originales del usuario no se modificaron. Los detalles se documentan en [capturas de demostración](./aibot24-capturas-demo.md).
- [El inventario de activos](./aibot24-assets.json) conserva la ruta local de cada original aportado, descripción, dimensiones, tamaño y tratamiento de la versión publicada. Procede del manifiesto local `outputs/aibot24-v2/assets.json`; estas imágenes nuevas no se atribuyen a URLs del Marketplace. Las dimensiones y rutas reutilizables están en `productImages`, y el orden del carrusel en `productSlides`, ambos en `data/aibot24.ts`.
- `ProductMockup` añade marcos de navegador y portátil con CSS alrededor de las capturas y recibe sus dimensiones explícitas. Los bloques de beneficios e integraciones muestran configuración de agentes, monitor y seguimiento. La galería ofrece cinco vistas completas sin perspectiva y permite examinarlas en mayor tamaño. El video permanece en el hero.
- La nota junto a la galería dice «Capturas de AIBot24 con datos de ejemplo». Las cifras, saldos y cantidades de agentes visibles en la interfaz no se presentan como resultados comerciales, condiciones incluidas en un plan ni testimonios.

## Interacción y accesibilidad

La galería reúne captura, título, descripción y controles en una consola compacta. En escritorio, una barra lateral contiene las cinco vistas panorámicas; en móvil y pantallas de poca altura se utiliza un selector nativo. Los botones anterior/siguiente, el contador y «Ampliar imagen» comparten la barra superior. La imagen vertical del analista se presenta fuera del carrusel.

El carrusel no avanza automáticamente. Permite desplazamiento táctil, selección directa por nombre, teclas de flecha y Home/End. Utiliza desplazamiento nativo con CSS scroll snap; `scrollend` dispone de una alternativa por temporizador para navegadores que no implementan el evento.

El botón «Ampliar imagen» abre un `dialog` nativo, con vista ajustada o a tamaño real, cierre con Escape y restauración del foco al control que lo abrió. La galería anuncia el cambio confirmado de pantalla, reserva el espacio de las imágenes y respeta la preferencia de movimiento reducido.

`UseCaseCards` muestra cinco tarjetas abiertas: inmobiliarias, clínicas, concesionarios, servicios profesionales y centros de contacto. Cada una incluye sector, titular, descripción visible, etiquetas de función y un motivo SVG decorativo propio. La composición de tres tarjetas y dos más anchas se adapta a dos columnas y después a una; no requiere hover ni expandir contenido. Se mantiene la aclaración de que son ejemplos de aplicación, no clientes ni casos de éxito.

Se conservan el recorrido interactivo de cuatro pasos, los acordeones nativos de preguntas frecuentes, el foco visible y los enlaces directos al Marketplace. Las conversaciones del recorrido se identifican como ilustrativas. No se presentan métricas ni testimonios inventados.

## Fuentes y alcance comercial

Fuente oficial consultada para la versión anterior el 1 de diciembre de 2026: [AIBot24 en Bitrix24 Marketplace](https://www.bitrix24.es/apps/app/workflow.aibot24_prod/). Esa consulta respalda las capacidades y precios base siguientes; no constituye una comprobación de las novedades de voz y métricas recibidas después. El CTA conserva la URL del brief, incluido `?moved_from=US`.

- La descripción confirma atención 24/7, cualificación, derivación, base de conocimiento, mapeo al CRM, etiquetado y analítica.
- Confirma PDF, Word, Excel y web como fuentes de conocimiento, Google Calendar y calendario Bitrix24 para agenda, y OpenLines para atención. No se anuncia WhatsApp como integración nativa independiente.
- Las condiciones consultadas publican precios base de 40 USD/mes para un agente y 70 USD/mes para dos. Se conservan como precios base. El usuario confirmó el 4 de diciembre de 2026 que voz y telefonía se cobran aparte; la landing lo aclara junto a los precios y en las preguntas frecuentes, y remite a las tarifas correspondientes. No se han proporcionado importes de voz o telefonía, por lo que no se inventan tarifas ni saldo incluido. No añade descuentos, pruebas gratuitas, uso ilimitado ni concurrencia incluida.
- Las instrucciones de instalación indican autorización de permisos, sincronización del portal y gestión de agentes desde el panel de AIBot24. Se pide revisar los permisos reales de la ficha.
- El soporte coincide con los canales existentes de Workflow.

**Nuevas fuentes: solicitud y capturas del usuario del 4 de diciembre de 2026.** El usuario afirma la disponibilidad de agentes autónomos de voz y chat, telefonía cloud, softphone, llamadas entrantes y salientes, PBX con colas y extensiones, grabaciones y registro en tiempo real desde Bitrix24. La consola muestra tipos de agente de voz y chat y acceso a tarifas por minuto según país y telefonía. El seguimiento muestra reglas por inactividad, tiempos de espera y horario laboral. El panel del analista describe consultas en lenguaje natural, explicación de KPIs, comparación de periodos y gráficos y tablas interactivas, con ejemplos de consultas sobre conversión, citas, seguimientos, alertas y leads sin conversión. Estas novedades se atribuyen a esos materiales, no a la consulta previa del Marketplace.

El saldo, las cifras del dashboard, el número de agentes y la indicación de una línea sin concurrencia pertenecen a las capturas: no definen una oferta comercial para todos los clientes. No se promete análisis predictivo, resultados garantizados ni capacidad ilimitada. Los textos de configuración de agentes dentro de las imágenes son contenido del producto, no instrucciones para implementar la landing.

Las rutas de los originales aportados y de las seis versiones publicadas están documentadas en [aibot24-assets.json](./aibot24-assets.json). La colección v2 sustituye por completo las siete capturas de demostración anteriores; ninguna referencia de código de la landing utiliza esas versiones.

## Video de presentación

El usuario aportó `AIBot24_explainer_ES_16x9.mp4`, incorporado como `public/products/aibot24/explainer-es.mp4`. La copia mantiene el contenido del original. El archivo dura 67,5 segundos, tiene resolución 1920 × 1080, video H.264 a 30 fps y audio AAC. La duración real reemplaza la referencia inicial de 75 segundos del brief.

`public/products/aibot24/explainer-poster.jpg` es un fotograma del propio video, tomado aproximadamente en el segundo 47,23. Muestra el panel de conversaciones y citas con el titular «Conversaciones que generan información». Las rutas de video y portada se declaran en `aibot24.video`, dentro de `data/aibot24.ts`.

`HeroVideo` presenta el video en el hero con relación 16:9, sin borde exterior, `preload="none"` y `playsInline`. El usuario inicia la reproducción con un botón accesible por teclado; al reproducir se muestran los controles nativos. El componente contempla carga, error con reintento y volver a reproducir al terminar. No hay reproducción automática. El botón translúcido mide 60 px (56 px en móvil) y lo rodean ondas pequeñas y transparentes con un ciclo continuo de 3,6 segundos, animando únicamente transformación y opacidad. Un control visible permite pausar y reactivar la animación; con la preferencia de movimiento reducido los círculos permanecen estáticos y ese control se oculta.

Se eliminó el bloque posterior «Próximamente». El archivo contiene titulares y texto visual en las escenas, pero no incluye una pista independiente de subtítulos; tampoco se ha aportado un WebVTT ni verificado una transcripción completa del audio. Esos textos visuales no se presentan como subtítulos completos. Para añadirlos, incorporar un `.vtt` validado y pasar su ruta mediante la propiedad opcional `captions` de `HeroVideo`; actualmente no se renderiza una pista inexistente.

## Idioma y medición

El proyecto solo implementa español (`lang="es"`) y no incluye infraestructura de localización ni analítica. La landing sigue ese alcance, con metadatos propios y canonical. Los CTA incluyen `data-marketplace-section` para facilitar una futura conexión al proveedor de analítica, sin introducir uno nuevo. El video ya está disponible; sus eventos de reproducción y avance podrán conectarse cuando se incorpore una herramienta de medición. Un clic al Marketplace no se reporta como instalación.

## Comprobaciones de desarrollo

Como comandos de desarrollo, `npm test` compila y revisa el HTML de las rutas, y `node scripts/export-static.mjs` genera el paquete de GoDaddy. La revisión de la interfaz debe comprobar escritorio y móvil, controles del carrusel, imágenes completas, navegación por anclas y enlaces al Marketplace. Esta documentación describe la implementación y sus fuentes; no certifica que se hayan ejecutado esos comandos o comprobaciones en la actualización actual.
