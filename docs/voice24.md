# Voice24: fuentes y decisiones de contenido

Revisión de fuentes: 4 de diciembre de 2026.

## Fuentes

- Brief aportado por el usuario: `/Users/armndob/Downloads/Voice24_Landing_Brief.md`.
- Cinco capturas aportadas por el usuario: Inicio, Números & SIP, Centralita PBX, IA de voz e Historial CDR. Los originales y dimensiones de exportación figuran en `outputs/voice24/assets.json`.
- Video aportado por el usuario: `Voice24_explainer_ES_16x9.mp4`, 75,6 segundos, 1920 × 1080, H.264/AAC. Se conserva sin recodificar (10.623.675 bytes), con metadatos MP4 antes del contenido para reproducción progresiva. La portada WebP de 92.272 bytes procede del segundo 17,133. El video contiene subtítulos en español integrados en la imagen. En la landing en inglés, el reproductor activa por defecto una pista WebVTT con la traducción de la narración, situada por encima de los subtítulos originales.
- Catálogo público del desarrollador: <https://www.bitrix24.com/apps/partner/11605791/>. La página consultada muestra WApp24 y AIBot24; no se identificó una ficha pública específica de Voice24. No se accedió al portal privado.

## Destino de la acción principal

La acción vigente es «Solicitar acceso a Voice24». Abre el WhatsApp comercial de Workflow, `+57 300 524 38 96`, utilizado en el proyecto, con un mensaje que identifica Voice24 y el portal Bitrix24 como motivo de consulta. No envía el mensaje automáticamente.

No se utiliza un enlace al portal interno como destino de instalación. Cambiar a «Instalar Voice24 en Bitrix24» únicamente cuando se confirme la ficha pública específica del producto.

El video definitivo, `/Users/armndob/Downloads/Voice24_explainer_ES_16x9.mp4`, se incorpora en el hero con el reproductor compartido de AIBot24 y WApp24. Su reproducción requiere pulsar play; los círculos animados pueden pausarse y respetan la preferencia de movimiento reducido. Las cinco capturas permanecen en el recorrido del producto.

## Alcance comercial

- Centralita en la nube conectada a Bitrix24: números, líneas externas compatibles o SIP, extensiones, colas y menús de voz.
- Proveedores indicados en el brief: Telnyx, Twilio y Plivo, además de SIP manual. La conexión de un número existente depende de la compatibilidad del proveedor.
- Alquiler de números sujeto a disponibilidad por mercado. No se promete numeración disponible en todos los países.
- Marcador web para llamadas del equipo, en una ventana independiente del navegador.
- Historial de entrantes y salientes: origen, destino, estado, duración, fecha y contacto CRM cuando esté asociado.
- IA opcional para llamadas entrantes, activada por un administrador y asignada por número. Sin saldo de IA, la llamada sigue el enrutamiento normal configurado para el número.

## Precio y límites de las afirmaciones

La única tarifa confirmada es **0,025 USD por minuto de IA**. El ejemplo de 100 minutos equivale a **2,50 USD únicamente por el componente de IA**. El alquiler del número, el tráfico telefónico y las condiciones del servicio del portal se consultan con Workflow. Los botones de recarga de saldo no son planes ni precios de licencia.

No se afirma disponibilidad de grabaciones, reproducción de audio, transcripción, resúmenes, reserva de citas, llamadas salientes con IA o creación automática de oportunidades. La captura CDR contiene la palabra «grabaciones», pero presenta un historial vacío y el brief no confirma su disponibilidad. Las capturas conservan ese estado real; no son evidencia de llamadas completadas ni de resultados operativos.

## Diseño y experiencia

Se conserva la familia visual de AIBot24 y WApp24: Archivo, fondos marinos, secciones claras, curvas y navegación propia de producto. Voice24 utiliza acentos cian y una jerarquía centrada en la recepción y distribución de llamadas. El hero contiene el video real, con el mismo reproductor compartido y su control de movimiento.

Un ejemplo identificado como ilustrativo permite elegir Ventas o Soporte mediante controles radio nativos y muestra la cola y extensiones correspondientes. No genera llamadas. La galería conserva las cinco capturas completas y permite ampliarlas. Las secciones siguientes explican conexión, distribución, seguimiento, IA opcional y configuración.

## Verificación local

- Inspección visual en navegador a 1366 × 900, 768 × 1024, 390 × 844 y 320 × 740, sin desbordamiento horizontal de la página.
- Recorrido Ventas/Soporte con clic y flechas de teclado; cambios de cola y extensiones anunciados mediante estado accesible.
- Galería: selección en escritorio y móvil, ampliación, cierre con Escape y restauración de foco. Corregida la apertura de una captura intermedia cuando se amplía durante una transición.
- Video: reproducción real en escritorio y móvil, duración de 75,6 segundos, controles nativos, foco en el reproductor, pausa por teclado y pausa de los tres círculos. Sin reproducción automática ni errores de consola en esta comprobación.
- FAQ de coste desplegable y legible en móvil. CTA comercial revisado como enlace; no se envió ningún mensaje.
- `npm test`: 5 pruebas aprobadas, incluyendo renderizado de Voice24, alcance de tarifa, rutas de capturas y video. ESLint dirigido: 0 errores; avisos existentes sobre elementos `img` en componentes compartidos.
