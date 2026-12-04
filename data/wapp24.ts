// Product capabilities and portal pricing: user-supplied WApp24 brief, December 2026.
// Public Marketplace pricing is older; see docs/wapp24.md for source decisions.
export const wapp24 = {
  title: "WApp24 · Integra WhatsApp con Bitrix24 CRM",
  description: "Conecta WhatsApp a Bitrix24 por QR o Meta Cloud API. Atiende desde el Contact Center, prepara campañas con plantillas y mide tiempos de respuesta.",
  marketplace: "https://www.bitrix24.es/apps/app/workflow.whatsapp_integration/",
  support: "soporte@weareworkflow.com",
  video: {
    src: "/products/wapp24/explainer-es.mp4",
    poster: "/products/wapp24/explainer-poster.jpg",
  },
};

export const wappImages = {
  connections: { src: "/products/wapp24/connections.webp", width: 2000, height: 906 },
  metrics: { src: "/products/wapp24/metrics.webp", width: 2000, height: 1120 },
  campaigns: { src: "/products/wapp24/campaigns-demo.webp", width: 1683, height: 934 },
  builder: { src: "/products/wapp24/campaign-builder-demo.webp", width: 1644, height: 957 },
  analyst: { src: "/products/wapp24/metrics-analyst.webp", width: 1122, height: 1402 },
};

export const wappSlides = [
  { ...wappImages.connections, title: "Tus líneas, conectadas", description: "Administra las conexiones QR y Meta API. Revisa el estado de cada línea y la sincronización con Bitrix24.", alt: "WApp24: panel de conexiones con modalidades Meta Cloud API y WhatsApp por QR." },
  { ...wappImages.builder, title: "Prepara tu campaña", description: "Elige una plantilla aprobada por Meta, configura su contenido y revisa cómo se verá el mensaje antes de enviarlo.", alt: "Editor de campañas WApp24 con plantilla y vista previa de una cotización de Empresa Demo." },
  { ...wappImages.campaigns, title: "Sigue cada envío", description: "Consulta el progreso, las entregas y las lecturas por línea; cuando corresponda, también respuestas y clics en botones.", alt: "Monitor de campañas WApp24 con línea de Empresa Demo y resultados de ejemplo." },
  { ...wappImages.metrics, title: "Entiende tu atención", description: "Filtra por línea, asesor y periodo. Revisa los indicadores o consúltalos en lenguaje natural con el asistente de métricas.", alt: "Panel de métricas WApp24 con indicadores de conversaciones, filtros y asistente de análisis." },
];

export const wappFaqs = [
  ["¿Dónde responde mi equipo los mensajes?", "En el Contact Center de Bitrix24, a través del canal asociado a cada línea. WApp24 administra tus conexiones, campañas y métricas; la atención se realiza en el entorno donde ya trabaja tu equipo."],
  ["¿Puedo conectar números distintos para ventas y soporte?", "Sí. Puedes conectar varias líneas y consultar su estado y métricas por separado. Configura los canales y responsables de atención en Bitrix24 según tu operación."],
  ["¿Necesito Meta API para responder por WhatsApp?", "No. Puedes vincular tu número mediante QR y atender desde Bitrix24. Las campañas con plantillas aprobadas corresponden a la modalidad Meta Cloud API."],
  ["¿Qué necesito para conectar por QR?", "Acceso al WhatsApp del número que quieres vincular para escanear el código que muestra WApp24. Después, asocia la línea a su canal de atención en Bitrix24."],
  ["¿El precio cambia por cada número conectado?", "No. El plan de la modalidad elegida cubre tu portal y sus líneas conectadas. Puedes elegir pago mensual, trimestral con un 10% de ahorro o anual con un 20% de ahorro."],
  ["¿Mi licencia con Workflow incluye WApp24?", "Si tu licencia Bitrix24 es con Workflow, consulta si tu convenio incluye esta integración. La inclusión depende de las condiciones de tu acuerdo."],
];
