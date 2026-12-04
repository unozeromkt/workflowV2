// Capabilities and AI rate: user-supplied Voice24 brief and screenshots, December 2026.
// Public Marketplace listing is not confirmed; access remains a commercial enquiry.
export const voice24 = {
  title: "Voice24 de Workflow · Centralita telefónica para Bitrix24",
  description: "Conecta tus números a Bitrix24, distribuye llamadas entre ventas y soporte y haz seguimiento desde el navegador. Añade IA de voz a las líneas que elijas.",
  accessUrl: `https://wa.me/573005243896?text=${encodeURIComponent("Hola, quiero solicitar acceso a Voice24 para mi portal de Bitrix24.")}`,
  support: "soporte@weareworkflow.com",
  aiRate: 0.025,
  video: {
    src: "/products/voice24/voice24-explainer-es.mp4",
    poster: "/products/voice24/voice24-video-poster.webp",
  },
};

export const voiceImages = {
  home: { src: "/products/voice24/home.webp", width: 2000, height: 1110 },
  numbers: { src: "/products/voice24/numbers.webp", width: 2000, height: 905 },
  pbx: { src: "/products/voice24/pbx.webp", width: 2000, height: 866 },
  ai: { src: "/products/voice24/voice-ai.webp", width: 2000, height: 933 },
  history: { src: "/products/voice24/history.webp", width: 2000, height: 695 },
};

export const voiceSlides = [
  { ...voiceImages.home, title: "Tu centralita, en una vista", description: "Accede a tus números, extensiones, colas y menú de voz. Abre el marcador web para llamar desde el navegador.", alt: "Inicio de Voice24 con accesos al marcador web, números y configuración de la centralita." },
  { ...voiceImages.numbers, title: "Tu número o uno nuevo", description: "Conecta una línea externa compatible o busca un número virtual por país, prefijo y tipo. Consulta la disponibilidad para tu mercado.", alt: "Voice24: búsqueda de números virtuales y conexión de líneas externas o troncales SIP." },
  { ...voiceImages.pbx, title: "Cada llamada, a su equipo", description: "Sincroniza los usuarios de Bitrix24 como extensiones. Organiza colas y configura el saludo que orienta al cliente hacia ventas o soporte.", alt: "Centralita PBX de Voice24 con extensiones, colas de timbrado y configuración del menú de voz." },
  { ...voiceImages.ai, title: "IA donde tú la elijas", description: "Un administrador puede activar la atención con IA y asignar un agente a un número. Es una opción para llamadas entrantes, con saldo y tarifa de IA por minuto.", alt: "Panel de IA de voz de Voice24 con activación administrativa, saldo y asignación de agentes a números." },
  { ...voiceImages.history, title: "El seguimiento empieza aquí", description: "Filtra las llamadas entrantes y salientes. Consulta origen, destino, estado, duración, fecha y el contacto del CRM cuando esté asociado.", alt: "Historial de llamadas de Voice24 con filtros de entrantes y salientes y campos del registro de comunicaciones." },
];

export const voiceFaqs = [
  ["¿Puedo conservar mi número?", "Si tu proveedor permite una conexión compatible, puedes vincular tu línea externa mediante su integración o por SIP. Voice24 ofrece opciones para Telnyx, Twilio y Plivo, además de configuración SIP manual. Workflow puede ayudarte a revisar tu caso antes de contratar otro número."],
  ["¿Necesito un teléfono de escritorio para llamar?", "Voice24 incluye un marcador web que se abre en una ventana independiente del navegador. Elige la línea de salida e introduce el número de destino mientras mantienes a la vista la información del cliente."],
  ["¿Qué pasa si varios asesores comparten el número de ventas?", "Agrupa sus extensiones en una cola y elige cómo suenan: todos a la vez, por turnos o en una secuencia. Así puedes adaptar la distribución a la forma de trabajar de tu equipo."],
  ["¿Es obligatorio activar la IA de voz?", "No. Puedes comenzar con extensiones, colas y menús de voz. Un administrador puede activar la IA y asignar un agente solo a los números donde quieras que atienda llamadas entrantes."],
  ["¿Qué ocurre si se agota el saldo de IA?", "El agente de IA deja de atender y las llamadas siguen la ruta habitual que hayas configurado para ese número."],
  ["¿Cuánto cuesta Voice24?", "La tarifa del agente de voz es de 0,025 USD por minuto de IA: 100 minutos equivalen a 2,50 USD por ese componente. El alquiler del número y el tráfico telefónico se consultan aparte. Workflow te informa de las condiciones del servicio para tu portal y del coste de tu operación."],
  ["¿Qué información queda después de una llamada?", "El historial distingue llamadas entrantes y salientes. Muestra origen, destino, estado, duración y fecha, además del contacto del CRM cuando esté asociado."],
];
