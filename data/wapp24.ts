import { translator, type Locale } from "@/data/locale";

// Product capabilities and portal pricing: user-supplied WApp24 brief, December 2026.
// Public Marketplace pricing is older; see docs/wapp24.md for source decisions.
export function getWApp24(locale: Locale) {
  const t = translator(locale);
  return {
    title: t("WApp24 · Integra WhatsApp con Bitrix24 CRM", "WApp24 · Connect WhatsApp to Bitrix24 CRM"),
    description: t("Conecta WhatsApp a Bitrix24 por QR o Meta Cloud API. Atiende desde el Contact Center, prepara campañas con plantillas y mide tiempos de respuesta.", "Connect WhatsApp to Bitrix24 via QR or Meta Cloud API. Reply from the Contact Center, prepare campaigns with templates and measure response times."),
    marketplace: "https://www.bitrix24.es/apps/app/workflow.whatsapp_integration/",
    support: "soporte@weareworkflow.com",
    video: {
      englishSubtitles: "/products/wapp24/explainer-en.vtt",
      src: "/products/wapp24/explainer-es.mp4",
      poster: "/products/wapp24/explainer-poster.jpg",
    },
  };
}

export const wappImages = {
  connections: { src: "/products/wapp24/connections.webp", width: 2000, height: 906 },
  metrics: { src: "/products/wapp24/metrics.webp", width: 2000, height: 1120 },
  campaigns: { src: "/products/wapp24/campaigns-demo.webp", width: 1683, height: 934 },
  builder: { src: "/products/wapp24/campaign-builder-demo.webp", width: 1644, height: 957 },
  analyst: { src: "/products/wapp24/metrics-analyst.webp", width: 1122, height: 1402 },
};

export function getWAppSlides(locale: Locale) {
  const t = translator(locale);
  return [
    { ...wappImages.connections, title: t("Tus líneas, conectadas", "Manage your connected lines"), description: t("Administra las conexiones QR y Meta API. Revisa el estado de cada línea y la sincronización con Bitrix24.", "Manage QR and Meta API connections. Check the status of each line and its sync with Bitrix24."), alt: t("WApp24: panel de conexiones con modalidades Meta Cloud API y WhatsApp por QR.", "WApp24 connections panel with Meta Cloud API and WhatsApp QR options.") },
    { ...wappImages.builder, title: t("Prepara tu campaña", "Prepare your campaign"), description: t("Elige una plantilla aprobada por Meta, configura su contenido y revisa cómo se verá el mensaje antes de enviarlo.", "Choose a Meta-approved template, edit its content and preview the message before sending."), alt: t("Editor de campañas WApp24 con plantilla y vista previa de una cotización de Empresa Demo.", "WApp24 campaign editor with a template and preview of a sample company's quote.") },
    { ...wappImages.campaigns, title: t("Sigue cada envío", "Track each send"), description: t("Consulta el progreso, las entregas y las lecturas por línea; cuando corresponda, también respuestas y clics en botones.", "Check progress, deliveries and reads by line, plus replies and button clicks when available."), alt: t("Monitor de campañas WApp24 con línea de Empresa Demo y resultados de ejemplo.", "WApp24 campaign monitor with a sample company's line and example results.") },
    { ...wappImages.metrics, title: t("Entiende tu atención", "Understand your team's performance"), description: t("Filtra por línea, asesor y periodo. Revisa los indicadores o consúltalos en lenguaje natural con el asistente de métricas.", "Filter by line, agent and period. Review metrics or ask the assistant about them in plain language."), alt: t("Panel de métricas WApp24 con indicadores de conversaciones, filtros y asistente de análisis.", "WApp24 dashboard with conversation metrics, filters and the analytics assistant.") },
  ];
}

export function getWAppFaqs(locale: Locale) {
  const t = translator(locale);
  return [
    [t("¿Dónde responde mi equipo los mensajes?", "Where does my team reply to messages?"), t("En el Contact Center de Bitrix24, a través del canal asociado a cada línea. WApp24 administra tus conexiones, campañas y métricas; la atención se realiza en el entorno donde ya trabaja tu equipo.", "In the Bitrix24 Contact Center, through the channel linked to each line. WApp24 manages connections, campaigns and metrics, while your team replies from its existing workspace.")],
    [t("¿Puedo conectar números distintos para ventas y soporte?", "Can I connect separate sales and support numbers?"), t("Sí. Puedes conectar varias líneas y consultar su estado y métricas por separado. Configura los canales y responsables de atención en Bitrix24 según tu operación.", "Yes. Connect multiple lines and check their statuses and metrics separately. Configure the channels and assign agents in Bitrix24 to suit your operation.")],
    [t("¿Necesito Meta API para responder por WhatsApp?", "Do I need Meta API to reply on WhatsApp?"), t("No. Puedes vincular tu número mediante QR y atender desde Bitrix24. Las campañas con plantillas aprobadas corresponden a la modalidad Meta Cloud API.", "You can link your number via QR and reply from Bitrix24. Campaigns with approved templates use the Meta Cloud API connection.")],
    [t("¿Qué necesito para conectar por QR?", "What do I need for a QR connection?"), t("Acceso al WhatsApp del número que quieres vincular para escanear el código que muestra WApp24. Después, asocia la línea a su canal de atención en Bitrix24.", "Access to WhatsApp on the number you want to connect so you can scan the code in WApp24. Then link the line to its channel in Bitrix24.")],
    [t("¿El precio cambia por cada número conectado?", "Does the price change with each number I connect?"), t("No. El plan de la modalidad elegida cubre tu portal y sus líneas conectadas. Puedes elegir pago mensual, trimestral con un 10% de ahorro o anual con un 20% de ahorro.", "Your plan covers the portal and its connected lines. You can pay monthly, quarterly with 10% savings, or annually with 20% savings.")],
    [t("¿Mi licencia con Workflow incluye WApp24?", "Does my Workflow license include WApp24?"), t("Si tu licencia Bitrix24 es con Workflow, consulta si tu convenio incluye esta integración. La inclusión depende de las condiciones de tu acuerdo.", "If your Bitrix24 license is through Workflow, ask whether your agreement includes this integration. Coverage depends on the terms of your agreement.")],
  ];
}
