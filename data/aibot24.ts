// Existing capabilities/prices: Marketplace. Voice and analyst: user-supplied product evidence.
// See docs/aibot24.md for sources and media details.
export const aibot24 = {
  name: "AIBot24",
  marketplace: "https://www.bitrix24.es/apps/app/workflow.aibot24_prod/?moved_from=US",
  title: "AIBot24 — Voz, chat y analítica con IA para Bitrix24",
  description: "Unifica agentes de voz y chat, seguimiento inteligente y telefonía cloud en Bitrix24. Consulta tus indicadores en lenguaje natural con el Analista de Métricas.",
  video: {
    src: "/products/aibot24/explainer-es.mp4",
    poster: "/products/aibot24/explainer-poster.jpg",
  },
};

export const productImages = {
  hub: { src: "/products/aibot24/communication-hub-v2.webp", width: 1655, height: 950 },
  workspace: { src: "/products/aibot24/agent-workspace-v2.webp", width: 1648, height: 954 },
  followup: { src: "/products/aibot24/follow-up-v2.webp", width: 2000, height: 1152 },
  metrics: { src: "/products/aibot24/metrics-dashboard-v2.webp", width: 2000, height: 1154 },
  monitor: { src: "/products/aibot24/conversation-monitor-v2.webp", width: 1647, height: 955 },
  analyst: { src: "/products/aibot24/metrics-analyst-v2.webp", width: 958, height: 1278 },
};

export const productSlides = [
  { ...productImages.hub, title: "Comunicación inteligente", description: "Gestiona agentes de voz y chat, telefonía y seguimiento desde un mismo espacio.", alt: "Consola de AIBot24 con agentes de voz y chat y herramientas de comunicación." },
  { ...productImages.workspace, title: "Configura tus agentes", description: "Define instrucciones, identidad y horarios. Conecta herramientas y prueba tu agente.", alt: "Editor de un agente de AIBot24 con instrucciones, identidad, horario y campos del CRM de ejemplo." },
  { ...productImages.followup, title: "Seguimiento inteligente", description: "Crea reglas por inactividad y horarios para retomar oportunidades en tu embudo.", alt: "Reglas de seguimiento de AIBot24 conectadas al embudo CRM, con tiempos y criterios de contacto." },
  { ...productImages.metrics, title: "Métricas con IA", description: "Consulta tus indicadores y pregunta al analista para comparar periodos y explorar tus datos.", alt: "Panel de métricas de AIBot24 con gráficos de conversaciones y citas y el Analista de Métricas." },
  { ...productImages.monitor, title: "Monitor de conversaciones", description: "Filtra interacciones, analiza tus chats y accede al contexto del chat y del CRM.", alt: "Monitor de AIBot24 con conversaciones, acceso al historial de llamadas y datos de contacto de ejemplo." },
];

export const agentSteps = [
  {
    title: "Atiende automáticamente",
    description: "Responde consultas a cualquier hora utilizando el conocimiento de tu negocio.",
    label: "Una respuesta, incluso fuera de horario",
    customer: "Hola, ¿pueden ayudarme a elegir una solución para mi empresa?",
    agent: "¡Claro! Cuéntame qué necesitas y te ayudo a encontrar la mejor opción.",
    field: "Base de conocimiento",
    value: "Información de tu negocio",
    result: "Conversación atendida",
  },
  {
    title: "Identifica oportunidades",
    description: "Recopila necesidades, presupuesto e intención de compra para cualificar a tus prospectos.",
    label: "La información que tu equipo necesita",
    customer: "Somos un equipo de 12 personas y queremos mejorar nuestro proceso de ventas.",
    agent: "Entendido. ¿Qué tareas quieres automatizar y qué presupuesto tienes previsto?",
    field: "Necesidad identificada",
    value: "Automatización comercial",
    result: "Prospecto en cualificación",
  },
  {
    title: "Agenda reuniones",
    description: "Consulta disponibilidad y facilita reservas con Google Calendar o el calendario de Bitrix24.",
    label: "Menos mensajes para coordinar una cita",
    customer: "Me gustaría hablar con un asesor mañana por la mañana.",
    agent: "Hay disponibilidad a las 10:00. ¿Te gustaría reservar ese horario?",
    field: "Siguiente paso",
    value: "Confirmar reunión · 10:00",
    result: "Disponibilidad consultada",
  },
  {
    title: "Conecta con tu CRM",
    description: "Registra información comercial en Bitrix24 y facilita la intervención de tu equipo.",
    label: "El contexto acompaña a la oportunidad",
    customer: "Sí, perfecto. Quiero que el asesor conozca lo que hemos conversado.",
    agent: "Tu equipo podrá continuar la conversación con la información registrada en el CRM.",
    field: "Información comercial",
    value: "Disponible en Bitrix24 CRM",
    result: "Lista para tu equipo",
  },
];

export const faqs = [
  ["¿Necesito tener Bitrix24?", "Sí. AIBot24 está desarrollado para el ecosistema Bitrix24 y se conecta a su CRM y canales abiertos. Revisa en el Marketplace la compatibilidad y los permisos requeridos para tu cuenta antes de instalar."],
  ["¿Puedo utilizar información de mi empresa?", "Sí. La base de conocimiento admite documentos PDF, Word y Excel, además del contenido de tu página web. Configura y revisa la información que utilizará tu agente para responder a tus clientes."],
  ["¿Puede agendar citas?", "Sí. La ficha oficial confirma la conexión con Google Calendar y el calendario de Bitrix24 para consultar disponibilidad y reservar reuniones. Debes conectar y autorizar los calendarios correspondientes."],
  ["¿Qué pasa si un cliente necesita hablar con una persona?", "AIBot24 permite derivar oportunidades al equipo comercial. Configura los criterios de cualificación y derivación para que una persona continúe la atención cuando sea necesario."],
  ["¿Puedo configurar varios agentes?", "La ficha oficial ofrece planes de uno o dos agentes de IA. El plan de dos permite operar agentes independientes, por ejemplo, uno para ventas y otro para soporte o para una segunda línea de negocio."],
  ["¿AIBot24 también permite gestionar llamadas?", "Sí. Reúne agentes de voz y chat, telefonía cloud y softphone conectados a Bitrix24. Gestiona llamadas entrantes y salientes con PBX, colas y extensiones, además de grabaciones y registro en tiempo real. Los agentes de voz y la telefonía se cobran aparte; consulta las tarifas para tu configuración."],
  ["¿Qué puedo preguntarle al Analista de Métricas?", "Puedes consultar tus KPIs, analizar la conversión, comparar periodos y revisar citas, seguimientos y leads sin conversión. El analista responde en lenguaje natural y puede generar gráficos y tablas interactivas a partir de los datos disponibles."],
  ["¿Cuánto cuesta AIBot24?", "Los precios base publicados son 40 USD al mes para un agente y 70 USD al mes para dos. Los agentes de voz y la telefonía se cobran aparte. El Marketplace indica compras dentro de la aplicación; revisa allí las condiciones vigentes antes de contratar."],
];
