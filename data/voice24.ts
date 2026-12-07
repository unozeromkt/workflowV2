import { translator, type Locale } from "@/data/locale";

// Capabilities and AI rate: user-supplied Voice24 brief and screenshots, December 2026.
// Public Marketplace listing is not confirmed; access remains a commercial enquiry.
export function getVoice24(locale: Locale) {
  const t = translator(locale);
  return {
    title: t("Voice24 de Workflow · Centralita telefónica para Bitrix24", "Voice24 by Workflow · Cloud phone system for Bitrix24"),
    description: t("Conecta tus números a Bitrix24, distribuye llamadas entre ventas y soporte y haz seguimiento desde el navegador. Añade IA de voz a las líneas que elijas.", "Connect your numbers to Bitrix24, route calls to sales and support, and follow up from your browser. Add voice AI to the lines you choose."),
    accessUrl: `https://wa.me/573005243896?text=${encodeURIComponent(t("Hola, quiero solicitar acceso a Voice24 para mi portal de Bitrix24.", "Hi, I would like to request access to Voice24 for my Bitrix24 portal."))}`,
    support: "soporte@weareworkflow.com",
    aiRate: 0.025,
    video: {
      englishSubtitles: "/products/voice24/explainer-en.vtt",
      src: "/products/voice24/voice24-explainer-es.mp4",
      poster: "/products/voice24/voice24-video-poster.webp",
    },
  };
}

export const voiceImages = {
  home: { src: "/products/voice24/home.webp", width: 2000, height: 1110 },
  numbers: { src: "/products/voice24/numbers.webp", width: 2000, height: 905 },
  pbx: { src: "/products/voice24/pbx.webp", width: 2000, height: 866 },
  ai: { src: "/products/voice24/voice-ai.webp", width: 2000, height: 933 },
  history: { src: "/products/voice24/history.webp", width: 2000, height: 695 },
};

export function getVoiceSlides(locale: Locale) {
  const t = translator(locale);
  return [
    { ...voiceImages.home, title: t("Tu centralita, en una vista", "Your phone system at a glance"), description: t("Accede a tus números, extensiones, colas y menú de voz. Abre el marcador web para llamar desde el navegador.", "Access numbers, extensions, queues and the voice menu. Open the web dialer to make a call from your browser."), alt: t("Inicio de Voice24 con accesos al marcador web, números y configuración de la centralita.", "Voice24 home screen with access to the web dialer, numbers and phone system settings.") },
    { ...voiceImages.numbers, title: t("Tu número o uno nuevo", "Keep your number or get a new one"), description: t("Conecta una línea externa compatible o busca un número virtual por país, prefijo y tipo. Consulta la disponibilidad para tu mercado.", "Connect a compatible external line or find a virtual number by country, area code and type. Check availability in your market."), alt: t("Voice24: búsqueda de números virtuales y conexión de líneas externas o troncales SIP.", "Voice24 search for virtual numbers and connections for external lines or SIP trunks.") },
    { ...voiceImages.pbx, title: t("Cada llamada, a su equipo", "Route every call to the right team"), description: t("Sincroniza los usuarios de Bitrix24 como extensiones. Organiza colas y configura el saludo que orienta al cliente hacia ventas o soporte.", "Sync Bitrix24 users as extensions. Organize queues and set up the greeting that directs callers to sales or support."), alt: t("Centralita PBX de Voice24 con extensiones, colas de timbrado y configuración del menú de voz.", "Voice24 PBX with extensions, ring queues and voice menu settings.") },
    { ...voiceImages.ai, title: t("IA donde tú la elijas", "Use AI on selected lines"), description: t("Un administrador puede activar la atención con IA y asignar un agente a un número. Es una opción para llamadas entrantes, con saldo y tarifa de IA por minuto.", "An administrator can turn on AI call handling and assign an agent to a number. This is an option for incoming calls, using a prepaid balance and a per-minute AI rate."), alt: t("Panel de IA de voz de Voice24 con activación administrativa, saldo y asignación de agentes a números.", "Voice24 voice AI panel with administrator controls, balance and agent assignments by number.") },
    { ...voiceImages.history, title: t("El seguimiento empieza aquí", "Start your follow-up here"), description: t("Filtra las llamadas entrantes y salientes. Consulta origen, destino, estado, duración, fecha y el contacto del CRM cuando esté asociado.", "Filter inbound and outbound calls. See origin, destination, status, duration, date and CRM contact when linked."), alt: t("Historial de llamadas de Voice24 con filtros de entrantes y salientes y campos del registro de comunicaciones.", "Voice24 call history with inbound and outbound filters and call record fields.") },
  ];
}

export function getVoiceFaqs(locale: Locale) {
  const t = translator(locale);
  return [
    [t("¿Puedo conservar mi número?", "Can I keep my number?"), t("Si tu proveedor permite una conexión compatible, puedes vincular tu línea externa mediante su integración o por SIP. Voice24 ofrece opciones para Telnyx, Twilio y Plivo, además de configuración SIP manual. Workflow puede ayudarte a revisar tu caso antes de contratar otro número.", "If your provider supports a compatible connection, link your external line through its integration or via SIP. Voice24 supports Telnyx, Twilio and Plivo as well as manual SIP setup. Workflow can help check compatibility before you rent another number.")],
    [t("¿Necesito un teléfono de escritorio para llamar?", "Do I need a desk phone to make calls?"), t("Voice24 incluye un marcador web que se abre en una ventana independiente del navegador. Elige la línea de salida e introduce el número de destino mientras mantienes a la vista la información del cliente.", "Voice24 includes a web dialer that opens in a separate browser window. Select the outgoing line and enter the destination number while keeping customer information in view.")],
    [t("¿Qué pasa si varios asesores comparten el número de ventas?", "What if several agents share the sales number?"), t("Agrupa sus extensiones en una cola y elige cómo suenan: todos a la vez, por turnos o en una secuencia. Así puedes adaptar la distribución a la forma de trabajar de tu equipo.", "Group their extensions in a queue and choose how they ring: all at once, round robin or in sequence. Choose the routing that fits your team.")],
    [t("¿Es obligatorio activar la IA de voz?", "Do I have to turn on voice AI?"), t("No. Puedes comenzar con extensiones, colas y menús de voz. Un administrador puede activar la IA y asignar un agente solo a los números donde quieras que atienda llamadas entrantes.", "You can start with extensions, queues and voice menus. An administrator can turn on AI and assign an agent only to the numbers where you want it to handle incoming calls.")],
    [t("¿Qué ocurre si se agota el saldo de IA?", "What happens if my AI balance runs out?"), t("El agente de IA deja de atender y las llamadas siguen la ruta habitual que hayas configurado para ese número.", "The AI agent stops answering, and calls follow the usual route you set for that number.")],
    [t("¿Cuánto cuesta Voice24?", "How much does Voice24 cost?"), t("La tarifa del agente de voz es de 0,025 USD por minuto de IA: 100 minutos equivalen a 2,50 USD por ese componente. El alquiler del número y el tráfico telefónico se consultan aparte. Workflow te informa de las condiciones del servicio para tu portal y del coste de tu operación.", "The voice agent costs $0.025 USD per AI minute, or $2.50 USD for 100 AI minutes. Number rental and call charges are separate. Workflow can explain the service terms for your portal and what your setup will cost.")],
    [t("¿Qué información queda después de una llamada?", "What information is kept after a call?"), t("El historial distingue llamadas entrantes y salientes. Muestra origen, destino, estado, duración y fecha, además del contacto del CRM cuando esté asociado.", "The history distinguishes inbound and outbound calls. It shows origin, destination, status, duration and date, plus the CRM contact when linked.")],
  ];
}
