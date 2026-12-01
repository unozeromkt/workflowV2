// Capabilities and base prices checked against the Spanish Marketplace listing.
// See docs/aibot24.md for sources and media details.
export const aibot24 = {
  name: "AIBot24",
  marketplace: "https://www.bitrix24.es/apps/app/workflow.aibot24_prod/?moved_from=US",
  title: "AIBot24 — Agentes de IA para Bitrix24 CRM",
  description: "Automatiza la atención, cualifica prospectos y facilita el agendamiento con AIBot24, el agente de IA para Bitrix24 CRM.",
  video: {
    src: "/products/aibot24/explainer-es.mp4",
    poster: "/products/aibot24/explainer-poster.jpg",
  },
};

export const productSlides = [
  { file: "dashboard-overview", title: "Panel de actividad", description: "Visualiza conversaciones, cualificación y citas en una misma vista.", alt: "Panel real de AIBot24 con filtros de actividad y gráficos de conversaciones y citas." },
  { file: "agent-identity", title: "Identidad del agente", description: "Define el perfil, la especialidad y el horario operativo de tu agente.", alt: "Configuración real de identidad, nombre operativo y horario del agente en AIBot24." },
  { file: "agent-instructions", title: "Instrucciones", description: "Configura su forma de responder y los criterios para pasar la atención a una persona.", alt: "Editor real de instrucciones de AIBot24 y opciones de traspaso humano." },
  { file: "agent-integrations", title: "Integraciones", description: "Gestiona la base de conocimiento y las herramientas conectadas desde el panel del agente.", alt: "Panel real de integraciones de AIBot24 con conocimiento y calendarios." },
  { file: "dashboard-insights", title: "Analítica", description: "Explora etiquetas, información extraída y consultas a la base de conocimiento.", alt: "Pantalla real de analítica de conversaciones, etiquetas y consultas del agente." },
  { file: "conversations-inbox", title: "Conversaciones", description: "Consulta las interacciones y accede al contexto del chat y del CRM.", alt: "Buzón real de AIBot24 con conversaciones y accesos al chat y CRM." },
  { file: "product-console", title: "Tu espacio AIBot24", description: "Accede al portal conectado, a tus agentes y a las herramientas de gestión.", alt: "Pantalla de inicio real de AIBot24 dentro del portal de Bitrix24." },
].map(({ file, ...slide }) => ({ ...slide, src: `/products/aibot24/${file}-demo.webp`, width: 1305, height: 658 }));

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
  ["¿Cuánto cuesta AIBot24?", "Los precios base publicados son 40 USD al mes para un agente y 70 USD al mes para dos. El Marketplace indica compras dentro de la aplicación. Revisa allí las condiciones vigentes y cualquier coste adicional de tu configuración antes de contratar."],
];
