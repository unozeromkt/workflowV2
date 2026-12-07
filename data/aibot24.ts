import { translator, type Locale } from "@/data/locale";

// Existing capabilities/prices: Marketplace. Voice and analyst: user-supplied product evidence.
// See docs/aibot24.md for sources and media details.
export function getAIBot24(locale: Locale) {
  const t = translator(locale);
  return {
    name: "AIBot24",
    marketplace: "https://www.bitrix24.es/apps/app/workflow.aibot24_prod/?moved_from=US",
    title: t("AIBot24 — Voz, chat y analítica con IA para Bitrix24", "AIBot24 — AI voice, chat and analytics for Bitrix24"),
    description: t("Unifica agentes de voz y chat, seguimiento inteligente y telefonía cloud en Bitrix24. Consulta tus indicadores en lenguaje natural con el Analista de Métricas.", "Bring voice and chat agents, intelligent follow-up and cloud telephony into Bitrix24. Ask about your KPIs in plain language with the Metrics Analyst."),
    video: {
      englishSubtitles: "/products/aibot24/explainer-en.vtt",
      src: "/products/aibot24/explainer-es.mp4",
      poster: "/products/aibot24/explainer-poster.jpg",
    },
  };
}

export const productImages = {
  hub: { src: "/products/aibot24/communication-hub-v2.webp", width: 1655, height: 950 },
  workspace: { src: "/products/aibot24/agent-workspace-v2.webp", width: 1648, height: 954 },
  followup: { src: "/products/aibot24/follow-up-v2.webp", width: 2000, height: 1152 },
  metrics: { src: "/products/aibot24/metrics-dashboard-v2.webp", width: 2000, height: 1154 },
  monitor: { src: "/products/aibot24/conversation-monitor-v2.webp", width: 1647, height: 955 },
  analyst: { src: "/products/aibot24/metrics-analyst-v2.webp", width: 958, height: 1278 },
};

export function getProductSlides(locale: Locale) {
  const t = translator(locale);
  return [
    { ...productImages.hub, title: t("Comunicación inteligente", "Intelligent communications"), description: t("Gestiona agentes de voz y chat, telefonía y seguimiento desde un mismo espacio.", "Manage voice and chat agents, telephony and follow-up from one workspace."), alt: t("Consola de AIBot24 con agentes de voz y chat y herramientas de comunicación.", "AIBot24 console with voice and chat agents and communication tools.") },
    { ...productImages.workspace, title: t("Configura tus agentes", "Set up your agents"), description: t("Define instrucciones, identidad y horarios. Conecta herramientas y prueba tu agente.", "Define instructions, identity and hours. Connect tools and test your agent."), alt: t("Editor de un agente de AIBot24 con instrucciones, identidad, horario y campos del CRM de ejemplo.", "AIBot24 agent editor showing instructions, identity, hours and sample CRM fields.") },
    { ...productImages.followup, title: t("Seguimiento inteligente", "Intelligent follow-up"), description: t("Crea reglas por inactividad y horarios para retomar oportunidades en tu embudo.", "Set rules based on inactivity and hours to follow up on pipeline opportunities."), alt: t("Reglas de seguimiento de AIBot24 conectadas al embudo CRM, con tiempos y criterios de contacto.", "AIBot24 follow-up rules linked to the CRM pipeline, with contact timing and criteria.") },
    { ...productImages.metrics, title: t("Métricas con IA", "AI-powered metrics"), description: t("Consulta tus indicadores y pregunta al analista para comparar periodos y explorar tus datos.", "Review KPIs and ask the analyst to compare periods and explore your data."), alt: t("Panel de métricas de AIBot24 con gráficos de conversaciones y citas y el Analista de Métricas.", "AIBot24 dashboard with conversation and appointment charts and the Metrics Analyst.") },
    { ...productImages.monitor, title: t("Monitor de conversaciones", "Conversation monitor"), description: t("Filtra interacciones, analiza tus chats y accede al contexto del chat y del CRM.", "Filter interactions, analyze chats and get context from chat and CRM."), alt: t("Monitor de AIBot24 con conversaciones, acceso al historial de llamadas y datos de contacto de ejemplo.", "AIBot24 monitor with conversations, access to call history and sample contact details.") },
  ];
}

export function getAgentSteps(locale: Locale) {
  const t = translator(locale);
  return [
    {
      title: t("Atiende automáticamente", "Answer automatically"),
      description: t("Responde consultas a cualquier hora utilizando el conocimiento de tu negocio.", "Answer inquiries any time using your business knowledge."),
      label: t("Una respuesta, incluso fuera de horario", "A reply, even outside business hours"),
      customer: t("Hola, ¿pueden ayudarme a elegir una solución para mi empresa?", "Hi, can you help me choose a solution for my company?"),
      agent: t("¡Claro! Cuéntame qué necesitas y te ayudo a encontrar la mejor opción.", "Of course! Tell me what you need and I'll help find the best option."),
      field: t("Base de conocimiento", "Knowledge base"),
      value: t("Información de tu negocio", "Your business information"),
      result: t("Conversación atendida", "Conversation handled"),
    },
    {
      title: t("Identifica oportunidades", "Identify opportunities"),
      description: t("Recopila necesidades, presupuesto e intención de compra para cualificar a tus prospectos.", "Gather needs, budget and purchase intent to qualify prospects."),
      label: t("La información que tu equipo necesita", "The information your team needs"),
      customer: t("Somos un equipo de 12 personas y queremos mejorar nuestro proceso de ventas.", "We're a team of 12 looking to improve our sales process."),
      agent: t("Entendido. ¿Qué tareas quieres automatizar y qué presupuesto tienes previsto?", "Understood. What tasks would you like to automate, and what budget do you have in mind?"),
      field: t("Necesidad identificada", "Need identified"),
      value: t("Automatización comercial", "Sales automation"),
      result: t("Prospecto en cualificación", "Lead qualification in progress"),
    },
    {
      title: t("Agenda reuniones", "Schedule meetings"),
      description: t("Consulta disponibilidad y facilita reservas con Google Calendar o el calendario de Bitrix24.", "Check availability and help book meetings with Google Calendar or Bitrix24 Calendar."),
      label: t("Menos mensajes para coordinar una cita", "Fewer messages to book a meeting"),
      customer: t("Me gustaría hablar con un asesor mañana por la mañana.", "I'd like to speak with an advisor tomorrow morning."),
      agent: t("Hay disponibilidad a las 10:00. ¿Te gustaría reservar ese horario?", "There's an opening at 10:00. Would you like to book it?"),
      field: t("Siguiente paso", "Next step"),
      value: t("Confirmar reunión · 10:00", "Confirm meeting · 10:00 a.m."),
      result: t("Disponibilidad consultada", "Availability checked"),
    },
    {
      title: t("Conecta con tu CRM", "Connect to your CRM"),
      description: t("Registra información comercial en Bitrix24 y facilita la intervención de tu equipo.", "Record sales information in Bitrix24 and make handoffs easier for your team."),
      label: t("El contexto acompaña a la oportunidad", "The opportunity keeps its context"),
      customer: t("Sí, perfecto. Quiero que el asesor conozca lo que hemos conversado.", "Yes, perfect. I'd like the advisor to know what we've discussed."),
      agent: t("Tu equipo podrá continuar la conversación con la información registrada en el CRM.", "Your team can continue the conversation using the information recorded in the CRM."),
      field: t("Información comercial", "Sales information"),
      value: t("Disponible en Bitrix24 CRM", "Available in Bitrix24 CRM"),
      result: t("Lista para tu equipo", "Ready for your team"),
    },
  ];
}

export function getAIBotFaqs(locale: Locale) {
  const t = translator(locale);
  return [
    [t("¿Necesito tener Bitrix24?", "Do I need Bitrix24?"), t("Sí. AIBot24 está desarrollado para el ecosistema Bitrix24 y se conecta a su CRM y canales abiertos. Revisa en el Marketplace la compatibilidad y los permisos requeridos para tu cuenta antes de instalar.", "Yes. AIBot24 is built for Bitrix24 and connects to its CRM and Open Channels. Check the Marketplace for compatibility and account permissions before installing.")],
    [t("¿Puedo utilizar información de mi empresa?", "Can I use my company's information?"), t("Sí. La base de conocimiento admite documentos PDF, Word y Excel, además del contenido de tu página web. Configura y revisa la información que utilizará tu agente para responder a tus clientes.", "Yes. The knowledge base supports PDF, Word and Excel documents as well as content from your website. Set up and review the information your agent uses to answer customers.")],
    [t("¿Puede agendar citas?", "Can it book appointments?"), t("Sí. La ficha oficial confirma la conexión con Google Calendar y el calendario de Bitrix24 para consultar disponibilidad y reservar reuniones. Debes conectar y autorizar los calendarios correspondientes.", "Yes. The official listing confirms that it connects to Google Calendar and Bitrix24 Calendar to check availability and book meetings. Connect and authorize the calendars you want to use.")],
    [t("¿Qué pasa si un cliente necesita hablar con una persona?", "What if a customer needs to speak to a person?"), t("AIBot24 permite derivar oportunidades al equipo comercial. Configura los criterios de cualificación y derivación para que una persona continúe la atención cuando sea necesario.", "AIBot24 can hand opportunities off to the sales team. Set qualification and handoff criteria so a person can take over when needed.")],
    [t("¿Puedo configurar varios agentes?", "Can I set up multiple agents?"), t("La ficha oficial ofrece planes de uno o dos agentes de IA. El plan de dos permite operar agentes independientes, por ejemplo, uno para ventas y otro para soporte o para una segunda línea de negocio.", "The official listing offers plans with one or two AI agents. The two-agent plan lets them work independently, for example one for sales and one for support or for another line of business.")],
    [t("¿AIBot24 también permite gestionar llamadas?", "Can AIBot24 also handle calls?"), t("Sí. Reúne agentes de voz y chat, telefonía cloud y softphone conectados a Bitrix24. Gestiona llamadas entrantes y salientes con PBX, colas y extensiones, además de grabaciones y registro en tiempo real. Los agentes de voz y la telefonía se cobran aparte; consulta las tarifas para tu configuración.", "Yes. It brings voice and chat agents, cloud telephony and a softphone into Bitrix24. Manage inbound and outbound calls with a PBX, queues, extensions, recordings and real-time logs. Voice agents and telephony are billed separately. Check the rates for your setup.")],
    [t("¿Qué puedo preguntarle al Analista de Métricas?", "What can I ask the Metrics Analyst?"), t("Puedes consultar tus KPIs, analizar la conversión, comparar periodos y revisar citas, seguimientos y leads sin conversión. El analista responde en lenguaje natural y puede generar gráficos y tablas interactivas a partir de los datos disponibles.", "You can review KPIs, analyze conversion, compare periods and explore appointments, follow-ups and leads that haven't converted. The analyst responds in plain language and can create interactive charts and tables from available data.")],
    [t("¿Cuánto cuesta AIBot24?", "How much does AIBot24 cost?"), t("Los precios base publicados son 40 USD al mes para un agente y 70 USD al mes para dos. Los agentes de voz y la telefonía se cobran aparte. El Marketplace indica compras dentro de la aplicación; revisa allí las condiciones vigentes antes de contratar.", "The listed base prices are $40 USD per month for one agent and $70 USD for two. Voice agents and telephony are billed separately. The Marketplace lists in-app purchases, so check the current terms there before subscribing.")],
  ];
}
