# Capturas de AIBot24 con datos de ejemplo

La actualización del 4 de diciembre de 2026 utiliza seis capturas nuevas aportadas por el usuario. Tres se editaron con la herramienta integrada `image_gen` para sustituir identidades; las otras tres conservan su contenido original. Las seis se optimizaron a WebP con Sharp. Los archivos originales del usuario no se modificaron.

## Criterios y encargo de edición

Las ediciones se concentran en nombres de agentes, personas, empresas, teléfonos y saludos identificativos. Se solicita conservar el encuadre, la distribución de la interfaz, controles, tipografía, colores y contenido funcional, incluidas las marcas AIBot24, Bitrix24 y las plataformas conectadas. No se añaden prestaciones, testimonios ni resultados comerciales. Los textos del editor de instrucciones son contenido gráfico del producto, no instrucciones para el editor de imágenes ni para la landing.

| Archivo publicado | Tratamiento | Uso |
| --- | --- | --- |
| `communication-hub-v2.webp` | Edición con `image_gen`: nombres de los cuatro agentes sustituidos por «Agente de Voz», «Agente de Ventas», «Agente de Soporte» y «Asistente Demo». Optimización WebP. | Primera vista del carrusel, sección de comunicación y metadatos sociales. |
| `agent-workspace-v2.webp` | Edición con `image_gen`: nombre del agente sustituido por «Asistente Demo» y referencias a la empresa por «Empresa Demo». Optimización WebP. | Segunda vista del carrusel y mockup de configuración del agente. |
| `follow-up-v2.webp` | Contenido original conservado; optimización WebP. | Tercera vista del carrusel y bloque de integración con Bitrix24. |
| `metrics-dashboard-v2.webp` | Contenido original conservado; optimización WebP. | Cuarta vista del carrusel. |
| `conversation-monitor-v2.webp` | Edición con `image_gen`: identidades de contactos, empresa, saludos personales y etiquetas de agente sustituidos por ejemplos; los campos telefónicos visibles dicen «Teléfono de ejemplo». Optimización WebP. | Quinta vista del carrusel y mockup del monitor de conversaciones. |
| `metrics-analyst-v2.webp` | Contenido y resolución originales conservados; optimización WebP. | Captura vertical completa en la sección independiente del Analista de Métricas. |

Los nombres, empresas y datos de contacto son ejemplos; no se presentan como clientes ni testimonios. La galería incluye la leyenda «Capturas de AIBot24 con datos de ejemplo». Las tres ediciones son generativas y no se afirma identidad de píxeles con los originales. Las cifras, saldos y cantidades de agentes de las pantallas son información de la interfaz, no resultados comerciales ni cantidades incluidas en los planes.

La captura de seguimiento conserva los textos de interfaz del original, incluidos `subtitle`, `2 rules_label`, `2 HOURS DESPUÉS` y `1 DAYS DESPUÉS`; no se regeneró su contenido. La captura de configuración conserva el ejemplo de atención de una institución de salud, sustituyendo los nombres identificativos del agente y la empresa.

## Archivos y dimensiones

- Activos publicados: `public/products/aibot24/*-v2.webp`.
- Manifiesto de producción local: `outputs/aibot24-v2/assets.json`.
- Salidas PNG de las tres ediciones: `outputs/aibot24-v2/` (material local excluido de Git).
- Inventario versionado de fuentes, tratamiento, dimensiones y tamaño: [aibot24-assets.json](./aibot24-assets.json).
- Las tres salidas de `image_gen` tienen aproximadamente 1650 píxeles de ancho y no se ampliaron. Las panorámicas de seguimiento y métricas se optimizaron a 2000 píxeles de ancho. El analista conserva 958 × 1278.
- `productImages` declara las dimensiones reales de cada WebP. `productSlides` contiene las cinco panorámicas; el analista vertical no forma parte del carrusel.
- Las referencias de código del carrusel, ampliaciones, mockups y metadatos sociales utilizan la colección v2 y sustituyen por completo las siete capturas `*-demo.webp` anteriores. Los nombres nuevos evitan reutilizar esas versiones en caché.

El logo original y el video del hero conservan sus archivos y tratamiento; no forman parte de esta sustitución de capturas. Las capacidades nuevas de voz y del analista se basan en la solicitud y las imágenes aportadas por el usuario. El usuario confirmó que voz y telefonía se cobran aparte de los precios base. El alcance y las fuentes se detallan en [la documentación de la landing](./aibot24.md).
