import { translator, type Locale } from "@/data/locale";

export type ContentGroup = { title: string; items: string[] };
export type ContentSection = {
  title: string;
  subtitle?: string;
  phrase?: string;
  intro?: string;
  groups: ContentGroup[];
};
export type Service = {
  slug: string;
  number: string;
  title: string;
  heroLines?: string[];
  sections: ContentSection[];
};

export function getServices(locale: Locale): Service[] {
  const t = translator(locale);
  return [
    {
      slug: "inteligencia-artificial",
      number: "1.1",
      title: t("INTELIGENCIA ARTIFICIAL", "ARTIFICIAL INTELLIGENCE"),
      heroLines: [t("INTELIGENCIA ARTIFICIAL APLICADA A MODELOS DE NEGOCIO.", "ARTIFICIAL INTELLIGENCE FOR BUSINESS.")],
      sections: [
        {
          title: t("VENTAS & FRONT-OFFICE", "SALES & FRONT OFFICE"),
          subtitle: t("Interacción Omnicanal - IA Conversacional", "Omnichannel engagement and conversational AI"),
          phrase: t("Transformando la relación con el cliente y acelerando el ciclo comercial 24/7", "Transform customer relationships and accelerate the sales cycle around the clock"),
          groups: [
            { title: t("AGENTES DE VOZ AUTÓNOMOS", "AUTONOMOUS VOICE AGENTS"), items: [t("Telefonía inteligente con procesamiento de lenguaje natural (NLP).", "Intelligent telephony with natural language processing (NLP)."), t("Análisis de contexto de la conversación en tiempo real.", "Real-time analysis of conversation context."), t("Resolución automática de situaciones y aprendizaje continuo.", "Automated issue resolution and continuous learning.")] },
            { title: t("ASISTENTES CONVERSACIONALES AVANZADOS", "ADVANCED CONVERSATIONAL ASSISTANTS"), items: [t("iBots multitarea con capacidad de calificar leads y cerrar ventas.", "Multitasking bots that qualify leads and close sales."), t("Autogestión y resolución inmediata de PQRs y trámites complejos.", "Self-service for immediate handling of requests, complaints and complex procedures."), t("Documentación en bases de conocimiento automatizadas.", "Automated documentation in knowledge bases.")] },
          ],
        },
        {
          title: t("RECURSOS HUMANOS (HR-TECH)", "HUMAN RESOURCES (HR TECH)"),
          subtitle: t("Gestión del talento y experiencia del colaborador", "Talent management and employee experience"),
          phrase: t("Maximizando la productividad y el bienestar operativo del equipo humano", "Boost productivity and support workplace well-being"),
          groups: [
            { title: t("RECLUTAMIENTO INTELIGENTE", "INTELLIGENT RECRUITING"), items: [t("Filtrado masivo de hojas de vida y coincidencia de perfiles (profile matching).", "Resume screening at scale and candidate profile matching."), t("Reducción de sesgos y optimización de tiempos de selección.", "Reduced bias and faster hiring.")] },
            { title: t("ONBOARDING Y ASISTENTE AL EMPLEADO", "ONBOARDING AND EMPLOYEE ASSISTANCE"), items: [t("Agentes virtuales 24/7 para consultas de nómina, certificados y políticas.", "Round-the-clock virtual agents for payroll, certificates and policy questions."), t("Capacitación y tutoría adaptativa según el rol de cada colaborador.", "Adaptive training and coaching tailored to each role.")] },
            { title: t("ANALÍTICA DE CLIMA Y RETENCIÓN", "WORKPLACE AND RETENTION ANALYTICS"), items: [t("Modelos predictivos para identificar riesgos de rotación y satisfacción laboral.", "Predictive models to identify turnover risks and understand job satisfaction."), t("Metricas especializadas por cargo.", "Role-specific metrics.")] },
          ],
        },
        {
          title: t("FINANZAS, CONTABILIDAD Y ÁREA LEGAL", "FINANCE, ACCOUNTING & LEGAL"),
          subtitle: t("Eficiencia Back - Office", "Back-office efficiency"),
          phrase: t("Automatización transaccional y mitigación del riesgo operativo", "Automate transactions and mitigate operational risk"),
          groups: [
            { title: t("PROCESAMIENTO INTELIGENTE DE DOCUMENTOS (IDP)", "INTELLIGENT DOCUMENT PROCESSING (IDP)"), items: [t("Lectura, extracción y contabilización automática de facturas y documentos.", "Automated reading, extraction and posting of invoices and documents."), t("Eliminación de la digitación manual y cero margen de error.", "Eliminate manual data entry and its margin for error.")] },
            { title: t("GESTIÓN LEGAL Y CONTRACTUAL", "LEGAL AND CONTRACT MANAGEMENT"), items: [t("Auditoría rápida de contratos, validación de cláusulas de riesgo, fechas de vencimiento y control de versiones.", "Rapid contract audits, flagging risky clauses and deadlines, with version control.")] },
            { title: t("GERENCIA FINANCIERA", "FINANCIAL MANAGEMENT"), items: [t("Gestión contable automatizada y auditoría continua de gastos corporativos.", "Automated accounting and continuous auditing of corporate expenses."), t("Planificación financiera a corto, mediano y largo plazo.", "Short-, medium- and long-term financial planning.")] },
          ],
        },
        {
          title: t("FLUJOS DE TRABAJO INTELIGENTES", "INTELLIGENT WORKFLOWS"),
          subtitle: t("Automatización de procesos internos y externos", "Internal and external process automation"),
          phrase: t("Ecosistemas integrados para eliminar cuellos de botella operativos", "Integrated systems that remove operational bottlenecks"),
          groups: [
            { title: t("WORKFLOWS AUTÓNOMOS (FLUJOS INTELIGENTES)", "AUTONOMOUS WORKFLOWS"), items: [t("Lógica de IA para aprobación de solicitudes, validación de requisitos y escalamiento", "AI logic for request approvals, requirements validation and escalation."), t("Coordinación fluida entre áreas sin intervención humana repetitiva y gestión particularizada de indicadores.", "Smooth coordination across departments with fewer repetitive manual steps and tailored KPI tracking.")] },
            { title: t("CEREBRO CORPORATIVO (GESTIÓN DEL CONOCIMIENTO)", "CORPORATE KNOWLEDGE MANAGEMENT"), items: [t("Buscador de conocimiento interno entrenado con manuales, normativas y procedimientos.", "An internal search tool trained on manuals, policies and procedures."), t("Respuestas precisas e instantáneas para los diferentes equipos de trabajo en la organización.", "Accurate, instant answers for teams across the organization.")] },
          ],
        },
        {
          title: t("OPERACIÓN EN CAMPO Y ENTORNO FÍSICO", "FIELD OPERATIONS AND PHYSICAL ENVIRONMENTS"),
          subtitle: t("Inteligencia de las Cosas (IoT + IA)", "Intelligence of Things (IoT + AI)"),
          phrase: t("Conectando el entorno físico con la toma de decisiones en tiempo real", "Connect physical operations with real-time decision-making"),
          groups: [
            { title: t("REDES DE SENSORES Y MONITOREO (IOT)", "SENSOR NETWORKS AND MONITORING (IOT)"), items: [t("Captura, análisis y actualización automática de variables en tiempo real (ubicación, temperatura, flujos y consumo).", "Automatically capture, analyze and update data in real time, including location, temperature, flows and usage."), t("Visibilidad total de activos e inventarios en campo.", "Full visibility into field assets and inventory.")] },
            { title: t("MANTENIMIENTO Y CONTROL PREDICTIVO", "PREDICTIVE MAINTENANCE AND CONTROL"), items: [t("Algoritmos que previenen fallas en equipos e infraestructura antes de que ocurran.", "Algorithms that predict equipment and infrastructure failures before they happen."), t("Optimización de rutas de logística y cadena de suministro.", "Logistics route and supply chain optimization.")] },
          ],
        },
        {
          title: t("ALTA GERENCIA Y ANALÍTICA PREDICTIVA", "EXECUTIVE MANAGEMENT AND PREDICTIVE ANALYTICS"),
          subtitle: t("Estrategia e inteligencia de negocio", "Strategy and business intelligence"),
          phrase: t("Decisiones respaldadas por datos consolidando una empresa AI-First", "Data-backed decisions for an AI-first business"),
          groups: [
            { title: t("PREDICCIÓN DE DEMANDA", "DEMAND FORECASTING"), items: [t("Evaluación de mercado, basada en datos actualizados en tiempo real.", "Market analysis informed by real-time data."), t("Proyección de ventas, tendencias de consumo y necesidades de stock.", "Forecasts for sales, consumer trends and inventory needs.")] },
            { title: t("DETECCIÓN DE ANOMALÍAS Y PREVENCIÓN DE FRAUDE", "ANOMALY DETECTION AND FRAUD PREVENTION"), items: [t("Monitoreo transaccional continuo para evitar fugas de capital y controlar KPIs corporativos.", "Continuous transaction monitoring to prevent losses and track corporate KPIs.")] },
            { title: t("SIMULACIÓN DE ESCENARIOS ESTRATÉGICOS", "STRATEGIC SCENARIO SIMULATION"), items: [t("Modelado predictivo para evaluar el impacto de decisiones financieras y comerciales previas a la ejecución.", "Predictive models to assess financial and commercial decisions before putting them into action.")] },
          ],
        },
      ],
    },
    {
      slug: "crm-software-rpa",
      number: "1.2",
      title: t("CRM, DESARROLLO DE SOFTWARE & RPA", "CRM, SOFTWARE DEVELOPMENT & RPA"),
      heroLines: [t("CRM, DESARROLLO DE SOFTWARE Y RPA", "CRM, SOFTWARE DEVELOPMENT AND RPA")],
      sections: [
        {
          title: t("CRM DEL FUTURO", "THE FUTURE OF CRM"),
          subtitle: t("Administración comercial inteligente", "Intelligent sales management"),
          phrase: t("Sistemas de gestión que automatizan, venden y fidelizan por ti", "Management systems that automate sales and customer retention"),
          intro: t("Evolucionamos la gestión de clientes desde un simple registro de contactos hacia un motor analítico y autónomo. Integramos IA para predecir comportamientos, priorizar oportunidades y acelerar el cierre de ventas.", "We turn your CRM from a contact directory into an automated analytics platform. AI helps predict behavior, prioritize opportunities and close deals faster."),
          groups: [
            { title: t("Gestión & Analítica Predictiva", "Predictive Management & Analytics"), items: [t("Análisis en tiempo real de interacciones y comportamientos de compra para anticipar necesidades y maximizar la tasa de conversión.", "Analyze interactions and purchase behavior in real time to anticipate needs and improve conversion rates.")] },
            { title: t("Automatización del Embudo de Ventas", "Sales Funnel Automation"), items: [t("Asignación automática de leads, seguimiento sin fricción y nutrición personalizada de prospectos sin carga operativa manual.", "Automated lead assignment, smooth follow-up and personalized lead nurturing with less manual work.")] },
            { title: t("Visión 360° e Interoperabilidad", "360° View and Interoperability"), items: [t("Centralización de canales de atención, historial de clientes e integración total con ERPs, pasarelas de pago y sistemas de facturación.", "Centralized customer channels and history, with full integration of ERPs, payment gateways and invoicing systems.")] },
          ],
        },
        {
          title: t("SOLUCIONES A LA MEDIDA", "TAILORED SOLUTIONS"),
          subtitle: t("Desarrollo de software", "Software development"),
          phrase: t("Plataformas creadas para responder a la lógica de su negocio", "Platforms designed around your business needs"),
          intro: t("Diseñamos y construimos sistemas tecnológicos que no imponen restricciones ni obligan a su empresa a adaptarse a un software rígido. Creamos plataformas escalables, seguras y alineadas con sus objetivos estratégicos.", "We design systems around the way your company works. We build scalable, secure platforms aligned with your strategic goals."),
          groups: [
            { title: t("Desarrollo Web & Móvil Avanzado", "Advanced Web & Mobile Development"), items: [t("Aplicaciones de alto rendimiento diseñadas con arquitecturas modernas y enfocadas en la experiencia de usuario (UX/UI).", "High-performance applications built with modern architectures and designed for a strong user experience (UX/UI).")] },
            { title: t("Sistemas Empresariales Especializados", "Specialized Enterprise Systems"), items: [t("Portales de clientes, paneles operativos y motores de gestión a la medida para procesos críticos de negocio.", "Customer portals, operations dashboards and custom management tools for critical business processes.")] },
            { title: t("Escalabilidad y Seguridad", "Scalability and Security"), items: [t("Código limpio con infraestructura en la nube preparada para crecer en volumen de usuarios y datos sin perder velocidad.", "Clean code and cloud infrastructure that handle growing user and data volumes without slowing down.")] },
          ],
        },
        {
          title: t("AUTOMATIZACIÓN ROBÓTICA (RPA + IA)", "ROBOTIC PROCESS AUTOMATION (RPA + AI)"),
          subtitle: t("Estandarización inteligente de negocios", "Intelligent process standardization"),
          phrase: t("Fuerza de trabajo digital para eliminar la carga operativa repetitiva", "A digital workforce that handles routine operations"),
          intro: t("Desplegamos bots de software con capacidad de integración inteligente para ejecutar tareas estructuradas de alto volumen a máxima velocidad, liberando a su equipo de la digitación y el trabajo operativo manual.", "We deploy integrated software bots to run structured, high-volume tasks quickly, freeing your team from data entry and manual operations."),
          groups: [
            { title: t("Ejecución Digital 24/7", "Round-the-Clock Digital Operations"), items: [t("Procesamiento continuo de datos, conciliaciones, migración de archivos y reportes sin interrupción.", "Uninterrupted data processing, reconciliation, file migration and reporting.")] },
            { title: t("Eliminación del Error Humano", "Elimination of Human Error"), items: [t("Precisión del 100% en tareas críticas y repetitivas, garantizando un cumplimiento normativo impecable.", "100% precision on critical, repetitive tasks to ensure regulatory compliance.")] },
            { title: t("Automatización Inteligente (IPA)", "Intelligent Process Automation (IPA)"), items: [t("Combinación de bots con Inteligencia Artificial para la toma de decisiones en flujos de trabajo semiestructurados.", "Combine bots with AI to make decisions in semi-structured workflows.")] },
          ],
        },
        {
          title: t("INTEGRACIÓN DE SISTEMAS", "SYSTEMS INTEGRATION"),
          subtitle: t("Interoperabilidad", "Interoperability"),
          phrase: t("Conectando sus herramientas para garantizar un flujo de información unificado y sin fricción", "Connect your tools so information flows smoothly across systems"),
          intro: t("Eliminamos los silos de información conectando sus sistemas existentes (ERP, CRM, bases de datos y plataformas ligadas) para lograr una operación interconectada en tiempo real.", "We break down data silos by connecting your ERPs, CRMs, databases and other platforms so they work together in real time."),
          groups: [
            { title: t("Desarrollo e Integración de APIs", "API Development and Integration"), items: [t("Conexión fluida y segura de datos entre herramientas propias y de terceros.", "Smooth, secure data exchange across in-house and third-party tools.")] },
            { title: t("Middleware y Unificación de Datos", "Middleware and Data Unification"), items: [t("Orquestación de flujos de trabajo transaccionales para evitar la duplicidad de información o el reingreso de datos.", "Coordinate transactional workflows to avoid duplicate records and data re-entry.")] },
            { title: t("Modernización de Sistemas Legados", "Legacy System Modernization"), items: [t("Conectamos plataformas heredadas o antiguas con nuevas tecnologías sin necesidad de reemplazar su infraestructura actual.", "We connect older platforms to new technologies while keeping your existing infrastructure in place.")] },
          ],
        },
      ],
    },
    {
      slug: "ai-websites-ecommerce",
      number: "1.3",
      title: t("AI WEBSITES E - COMMERCE", "AI WEBSITES & E-COMMERCE"),
      heroLines: ["AI WEBSITES", t("E - COMMERCE", "E-COMMERCE")],
      sections: [
        {
          title: t("VENTAS AUTÓNOMAS", "AUTONOMOUS SALES"),
          subtitle: t("E-commerce con IA", "AI-powered e-commerce"),
          intro: t("Transformamos los sitios web y tiendas virtuales tradicionales en canales transaccionales autónomos. Implementamos Inteligencia Artificial para personalizar la experiencia de compra, automatizar la gestión de productos y elevar la tasa de conversión.", "We turn traditional websites and online stores into sales channels that handle transactions automatically. We use AI to personalize shopping, automate product management and improve conversion rates."),
          groups: [
            { title: t("RECOMENDACIÓN DINÁMICA DE PRODUCTOS", "DYNAMIC PRODUCT RECOMMENDATIONS"), items: [t("Algoritmos predictivos que sugieren productos según el historial, comportamiento e intención del comprador.", "Predictive algorithms recommend products based on shoppers' history, behavior and intent.")] },
            { title: t("GESTIÓN AUTÓNOMA DE INVENTARIO", "AUTONOMOUS INVENTORY MANAGEMENT"), items: [t("Actualización y sincronización de existencias en tiempo real para evitar quiebres de stock o sobreventas.", "Real-time inventory updates and synchronization help prevent stockouts and overselling.")] },
            { title: t("ASISTENTES DE VENTA VIRTUALES", "VIRTUAL SALES ASSISTANTS"), items: [t("Agentes inteligentes capaces de resolver dudas de clientes, guiarlos hasta el checkout y recuperar todos los carritos abandonados 24/7.", "Intelligent agents answer customer questions, guide shoppers through checkout and recover abandoned carts around the clock.")] },
          ],
        },
        {
          title: t("LOGÍSTICA INTELIGENTE", "INTELLIGENT LOGISTICS"),
          subtitle: t("Operación y checkout", "Operations and checkout"),
          intro: t("Conectamos su tienda en línea con un ecosistema transaccional completo, integrando de forma transparente pasarelas de pago y sistemas de envío para una experiencia de compra sin fricción.", "We connect your online store with payment gateways and shipping systems to make checkout and fulfillment seamless."),
          groups: [
            { title: t("INTEGRACIÓN CON PASARELAS DE PAGO", "PAYMENT GATEWAY INTEGRATION"), items: [t("Soporte multipago (tarjetas, transferencias, billeteras digitales y otros medios de pago) con validación IA antifraude.", "Support for cards, transfers, digital wallets and other methods, with AI-powered fraud screening.")] },
            { title: t("AUTOMATIZACIÓN DE ENVÍOS Y GUÍAS", "SHIPPING AND LABEL AUTOMATION"), items: [t("Generación e integración automática de guías logísticas con transportadoras locales e internacionales en el proceso final de compra.", "Automatically generate shipping labels and connect local and international carriers during checkout.")] },
            { title: t("TRAZABILIDAD EN TIEMPO REAL", "REAL-TIME ORDER TRACKING"), items: [t("Notificaciones automatizadas por diferentes canales conversacionales (WhatsApp/Email/SMS/otros) para mantener comunicación permanente con el cliente e informarle sobre el estado de su pedido.", "Automated notifications via WhatsApp, email, SMS and other channels keep customers informed about their orders.")] },
          ],
        },
        {
          title: t("WEB PERFORMANCE & OPTIMIZACIÓN", "WEB PERFORMANCE & OPTIMIZATION"),
          subtitle: t("Crecimiento digital", "Digital growth"),
          intro: t("Optimizamos la infraestructura técnica y el rendimiento de sus plataformas web mediante analítica predictiva, garantizando cargas eficientes e implementando estrategias de adquisición de tráfico de alta precisión.", "We use predictive analytics to improve website infrastructure and performance, speed up loading and target traffic acquisition more precisely."),
          groups: [
            { title: t("SEO & SEM POTENCIADO POR IA", "AI-POWERED SEO & SEM"), items: [t("Optimización continua de contenidos, palabras clave e inversión publicitaria basada en patrones reales de búsqueda.", "Continuously optimize content, keywords and ad spend based on actual search behavior.")] },
            { title: t("ANÁLISIS DE COMPORTAMIENTO DE USUARIO", "USER BEHAVIOR ANALYSIS"), items: [t("Monitoreo con mapas de calor y patrones de navegación para eliminar puntos de fuga dentro del embudo de ventas.", "Use heatmaps and browsing patterns to identify where shoppers leave the sales funnel.")] },
            { title: t("VELOCIDAD Y RENDIMIENTO TÉCNICO (CORE WEB VITALS)", "SPEED AND TECHNICAL PERFORMANCE (CORE WEB VITALS)"), items: [t("Infraestructura optimizada para garantizar cargas instantáneas, mayor posicionamiento orgánico y mejor experiencia móvil.", "Optimized infrastructure for faster loading, stronger organic visibility and a better mobile experience.")] },
          ],
        },
      ],
    },
    {
      slug: "smart-bpo",
      number: "1.4",
      title: "SMART BPO",
      heroLines: ["SMART BPO", "(Business Process Outsourcing)"],
      sections: [
        {
          title: t("ESPECIALISTAS EN OUTSOURCING", "OUTSOURCING SPECIALISTS"),
          subtitle: t("Tecnología y talento especializado para potencializar tu productividad.", "Technology and specialized talent to boost your productivity."),
          phrase: t("Lideramos y controlamos tus áreas de negocio", "We lead and manage your business functions"),
          groups: [
            { title: "CONTACT CENTER", items: [t("Omnicanalidad", "Omnichannel support"), t("Especialistas en CX", "Customer experience specialists"), t("Atención 24/7", "24/7 support"), t("Retención y fidelización.", "Customer retention and loyalty."), t("Trazabilidad y métricas", "Tracking and metrics")] },
            { title: "SALES", items: [t("Ventas Especializadas", "Specialized sales"), t("Prospección y Calificación de Leads", "Prospecting and lead qualification"), t("Estrategias Outbound e Inbound", "Inbound and outbound strategies"), t("Integración de CRM", "CRM integration")] },
            { title: "MARKETING", items: ["Growth Marketing", t("Generación de Leads", "Lead generation"), t("Conversión y Ventas", "Conversion and sales"), t("Posicionamiento de Marca", "Brand positioning")] },
            { title: t("TECNOLOGÍA", "TECHNOLOGY"), items: [t("Infraestructura y Redes", "Infrastructure and networking"), t("Automatización de tareas", "Task automation"), t("Ciberseguridad", "Cybersecurity"), t("Mantenimiento Preventivo y Correctivo", "Preventive and corrective maintenance")] },
            { title: t("I+D", "R&D"), items: [t("Desarrollo de producto", "Product development"), t("Estudio de mercado especializado", "Specialized market research"), t("Colaboración interdisciplinar", "Cross-functional collaboration"), t("Proyección estratégica", "Strategic planning")] },
            { title: t("TRANSFORMACIÓN DIGITAL", "DIGITAL TRANSFORMATION"), items: [t("Automatización Especializada de Procesos", "Specialized process automation"), "Machine Learning", t("Flujos de Trabajo Digitales", "Digital workflows"), t("Agilidad Organizacional", "Organizational agility")] },
          ],
        },
      ],
    },
    {
      slug: "consultoria-interdisciplinar",
      number: "1.5",
      title: t("CONSULTORÍA INTERDISCIPLINAR", "CROSS-FUNCTIONAL CONSULTING"),
      heroLines: [t("CONSULTORÍA INTERDISCIPLINAR", "CROSS-FUNCTIONAL CONSULTING")],
      sections: [
        {
          title: t("CRECIMIENTO EMPRESARIAL", "BUSINESS GROWTH"),
          subtitle: t("Expertos en potencializar habilidades", "Experts in skills development"),
          phrase: t("Formación especializada para profesionales", "Specialized training for professionals"),
          groups: [
            { title: t("ALTA GERENCIA", "EXECUTIVE MANAGEMENT"), items: [t("Direccionamiento Estratégico y Gobierno Corporativo", "Strategic direction and corporate governance")] },
            { title: t("VENTAS", "SALES"), items: [t("Estrategia Comercial y Conversión", "Sales strategy and conversion")] },
            { title: "MARKETING", items: [t("Posicionamiento y Generación de Demanda", "Positioning and demand generation")] },
            { title: "IT", items: [t("(Tecnologías de la Información) Transformación Digital e Infraestructura", "(Information technology) Digital transformation and infrastructure")] },
            { title: t("PRODUCCIÓN", "PRODUCTION"), items: [t("Excelencia Operativa y Eficiencia Industrial", "Operational excellence and industrial efficiency")] },
            { title: t("LOGÍSTICA", "LOGISTICS"), items: [t("Cadena de Suministro y Gestión Operativa", "Supply chain and operations management")] },
            { title: t("CONTABILIDAD", "ACCOUNTING"), items: [t("Cumplimiento, Control y estandarización", "Compliance, control and standardization")] },
            { title: t("FINANZAS", "FINANCE"), items: [t("Estrategia Financiera y Maximización del Valor", "Financial strategy and value creation")] },
            { title: t("I+D", "R&D"), items: [t("(Investigación y Desarrollo) Innovación y Creación de Valor Futuro", "(Research and development) Innovation and long-term value creation")] },
          ],
        },
      ],
    },
  ];
}

export function getMethodology(locale: Locale) {
  const t = translator(locale);
  return [
    { phase: t("FASE 1", "PHASE 1"), title: t("Levantamiento", "Discovery"), text: t("Análisis profundo de procesos y datos.", "In-depth analysis of processes and data.") },
    { phase: t("FASE 2", "PHASE 2"), title: t("Diseño", "Design"), text: t("Arquitectura de IA y Workflows personalizados", "AI architecture and custom workflows") },
    { phase: t("FASE 3", "PHASE 3"), title: t("Despliegue", "Deployment"), text: t("Implementación técnica y entrenamiento de equipos", "Technical implementation and team training") },
    { phase: t("FASE 4", "PHASE 4"), title: t("Optimización", "Optimization"), text: t("Monitoreo continuo y escalabilidad", "Continuous monitoring and scaling") },
  ];
}

export type Client = {
  name: string;
  logo: string;
  width: number;
  focus?: "left" | "right";
  surface?: "dark";
  scale?: number;
};

export const clients: Client[] = [
  // Orden prioritario solicitado por el cliente para el carrusel de inicio.
  { name: "EPM", logo: "/clients/2026/epm.webp", width: 228 },
  { name: "Confía", logo: "/clients/2026/confia.webp", width: 276, surface: "dark" },
  { name: "Alcaldía de Medellín", logo: "/clients/2026/alcaldia-medellin.webp", width: 278, surface: "dark" },
  { name: "Comfacundi", logo: "/clients/2026/comfacundi.webp", width: 236, scale: 0.62 },
  { name: "Cajamag", logo: "/clients/2026/cajamag.webp", width: 270 },
  { name: "Universidad Autónoma de Manizales", logo: "/clients/2026/uam.svg", width: 248, surface: "dark" },
  { name: "Greater Medellín Convention & Visitors Bureau", logo: "/clients/2026/greater-medellin.webp", width: 278 },
  { name: "Auros", logo: "/clients/2026/auros.webp", width: 270 },
  { name: "Grupo Sura", logo: "/clients/2026/grupo-sura.webp", width: 260 },
  { name: "Comfaboy", logo: "/clients/2026/comfaboy.webp", width: 270 },
  { name: "Imcolmédica", logo: "/clients/2026/imcolmedica.webp", width: 286 },
  { name: "Alcaldía Mayor de Tunja", logo: "/clients/2026/alcaldia-tunja.webp", width: 270, surface: "dark" },
  { name: "Comfenalco Antioquia", logo: "/clients/2026/comfenalco-antioquia.webp", width: 268 },
  { name: "Suplemédicos", logo: "/clients/2026/suplemedicos.webp", width: 286 },
  { name: "Guillermo Rhenals", logo: "/clients/2026/guillermo-rhenals.webp", width: 150 },
  { name: "Bogotá", logo: "/clients/2026/bogota.webp", width: 278, surface: "dark" },
  { name: "Comfandi", logo: "/clients/2026/comfandi.webp", width: 276 },
  { name: "AmCham Colombia", logo: "/clients/2026/amcham-colombia.webp", width: 270, surface: "dark" },
];

const experienceClients: Client[] = [
  { name: "Guillermo Rhenals", logo: "/experience-logos/salud/01.webp", width: 220 },
  { name: "Grupo Sura", logo: "/experience-logos/salud/02.webp", width: 220 },
  { name: "Imcolmédica", logo: "/experience-logos/salud/03.webp", width: 220 },
  { name: "Suplemédicos", logo: "/experience-logos/salud/04.webp", width: 220 },
  { name: "Atenea", logo: "/experience-logos/salud/05.webp", width: 220, surface: "dark" },
  { name: "Comfaboy", logo: "/experience-logos/cajas-compensacion/01.webp", width: 220 },
  { name: "Cajamag", logo: "/experience-logos/cajas-compensacion/02.webp", width: 220 },
  { name: "Comfenalco Antioquia", logo: "/experience-logos/cajas-compensacion/03.webp", width: 220 },
  { name: "Comfandi", logo: "/experience-logos/cajas-compensacion/04.webp", width: 220 },
  { name: "Comfacundi", logo: "/experience-logos/cajas-compensacion/05.webp", width: 220 },
  { name: "AmCham Colombia", logo: "/experience-logos/sector-publico/01.webp", width: 220, surface: "dark" },
  { name: "Alcaldía de Medellín", logo: "/experience-logos/sector-publico/02.webp", width: 220, surface: "dark" },
  { name: "Alcaldía Mayor de Tunja", logo: "/experience-logos/sector-publico/03.webp", width: 220, surface: "dark" },
  { name: "Alcaldía Mayor de Bogotá", logo: "/experience-logos/sector-publico/04.webp", width: 220, surface: "dark" },
  { name: "Sixteen Travel", logo: "/experience-logos/turismo/01.webp", width: 220, surface: "dark" },
  { name: "Viajes y Viajes", logo: "/experience-logos/turismo/02.webp", width: 220, surface: "dark" },
  { name: "Reserve Ahora", logo: "/experience-logos/turismo/03.webp", width: 220 },
  { name: "Geoser", logo: "/experience-logos/turismo/04.webp", width: 220, surface: "dark" },
  { name: "StudyNow", logo: "/experience-logos/educacion/01.webp", width: 220 },
  { name: "Universidad de Antioquia", logo: "/experience-logos/educacion/02.webp", width: 220, surface: "dark" },
  { name: "Universidad Nacional de Colombia", logo: "/experience-logos/educacion/03.webp", width: 220, surface: "dark" },
  { name: "Tecnológico de Artes Débora Arango", logo: "/experience-logos/educacion/04.webp", width: 220 },
  { name: "Universidad Autónoma de Manizales", logo: "/experience-logos/educacion/05.webp", width: 220 },
  { name: "Politécnico PIO", logo: "/experience-logos/educacion/06.webp", width: 220 },
  { name: "AKUO Operación de Equipos", logo: "/experience-logos/servicios/01.webp", width: 220, surface: "dark" },
  { name: "ZG Mayoristas", logo: "/experience-logos/servicios/02.webp", width: 220 },
  { name: "GreenLink Tecnología y Seguridad", logo: "/experience-logos/servicios/03.webp", width: 220, surface: "dark" },
  { name: "Termotécnica Industrial", logo: "/experience-logos/servicios/04.webp", width: 220, surface: "dark" },
  { name: "Primer", logo: "/experience-logos/servicios/05.webp", width: 220, surface: "dark" },
  { name: "Greater Medellín Convention & Visitors Bureau", logo: "/experience-logos/servicios-publicos/01.webp", width: 220 },
  { name: "Gaz", logo: "/experience-logos/servicios-publicos/02.webp", width: 220 },
  { name: "Llanogas", logo: "/experience-logos/servicios-publicos/03.webp", width: 220, surface: "dark" },
  { name: "Cusianagas", logo: "/experience-logos/servicios-publicos/04.webp", width: 220, surface: "dark" },
  { name: "EPM", logo: "/experience-logos/servicios-publicos/05.webp", width: 220 },
  { name: "Biogás", logo: "/experience-logos/servicios-publicos/06.webp", width: 220 },
  { name: "Green Services and Solutions", logo: "/experience-logos/construccion/01.webp", width: 220, surface: "dark" },
  { name: "DKO", logo: "/experience-logos/construccion/02.webp", width: 220 },
  { name: "S2 Solpak", logo: "/experience-logos/construccion/03.webp", width: 220, surface: "dark" },
  { name: "López Grupo Constructor", logo: "/experience-logos/construccion/04.webp", width: 220, surface: "dark" },
  { name: "Prinza", logo: "/experience-logos/construccion/05.webp", width: 220, surface: "dark" },
  { name: "LBI", logo: "/experience-logos/bienes-raices/01.webp", width: 220 },
  { name: "Century 21", logo: "/experience-logos/bienes-raices/02.webp", width: 220 },
  { name: "Maxibienes", logo: "/experience-logos/bienes-raices/03.webp", width: 220 },
  { name: "Alquiler Argentina", logo: "/experience-logos/bienes-raices/04.webp", width: 220 },
  { name: "Sumeria Premium Homes", logo: "/experience-logos/bienes-raices/05.webp", width: 220, surface: "dark" },
  { name: "Grupo UMA", logo: "/experience-logos/automotriz/01.webp", width: 220 },
  { name: "Grupo Mayesa", logo: "/experience-logos/automotriz/02.webp", width: 220 },
  { name: "Autocor", logo: "/experience-logos/automotriz/03.webp", width: 220 },
  { name: "Autoland", logo: "/experience-logos/automotriz/04.webp", width: 220, surface: "dark" },
  { name: "Divemotor", logo: "/experience-logos/automotriz/05.webp", width: 220, surface: "dark" },
  { name: "Ambacar", logo: "/experience-logos/automotriz/06.webp", width: 220, surface: "dark" },
  { name: "Root+Co", logo: "/experience-logos/ecommerce/01.webp", width: 220, surface: "dark" },
  { name: "Fajitex", logo: "/experience-logos/ecommerce/02.webp", width: 220, surface: "dark" },
  { name: "PPA", logo: "/experience-logos/ecommerce/03.webp", width: 220 },
  { name: "Finca Urbana", logo: "/experience-logos/ecommerce/04.webp", width: 220 },
  { name: "Auros", logo: "/experience-logos/comercio/01.webp", width: 220 },
  { name: "Vanguard Logistics", logo: "/experience-logos/comercio/02.webp", width: 220 },
  { name: "Artesa", logo: "/experience-logos/comercio/03.webp", width: 220, surface: "dark" },
  { name: "PM Mayorista", logo: "/experience-logos/comercio/04.webp", width: 220 },
  { name: "NCredit", logo: "/experience-logos/servicios-financieros/01.webp", width: 220 },
  { name: "Servicios de Crédito", logo: "/experience-logos/servicios-financieros/02.webp", width: 220 },
  { name: "CrediNómina", logo: "/experience-logos/servicios-financieros/03.webp", width: 220 },
  { name: "ConSuerte", logo: "/experience-logos/servicios-financieros/04.webp", width: 220, surface: "dark" },
  { name: "Apoyo Crediticio", logo: "/experience-logos/servicios-financieros/05.webp", width: 220 },
  { name: "SCS Agency Insurance", logo: "/experience-logos/servicios-financieros/06.webp", width: 220 },
  { name: "Perseo", logo: "/experience-logos/software/01.webp", width: 220, surface: "dark" },
  { name: "Validatech", logo: "/experience-logos/software/02.webp", width: 220 },
  { name: "Globaltec", logo: "/experience-logos/software/03.webp", width: 220 },
  { name: "Prevsis", logo: "/experience-logos/software/04.webp", width: 220 },
  { name: "Bismark", logo: "/experience-logos/software/05.webp", width: 220, surface: "dark" },
  { name: "Fadesa", logo: "/experience-logos/manufactura/01.webp", width: 220 },
  { name: "902", logo: "/experience-logos/manufactura/02.webp", width: 220 },
  { name: "Algamar", logo: "/experience-logos/manufactura/03.webp", width: 220 },
  { name: "Link & Paper", logo: "/experience-logos/manufactura/04.webp", width: 220 },
  { name: "Forma", logo: "/experience-logos/manufactura/05.webp", width: 220, surface: "dark" },
  { name: "Sierras y Equipos", logo: "/experience-logos/manufactura/06.webp", width: 220 },
];

const experienceClient = (...names: string[]) => names.map((name) => experienceClients.find((item) => item.name === name)).filter((item): item is Client => Boolean(item));

export function getIndustries(locale: Locale) {
  const t = translator(locale);
  return [
    { title: t("SALUD", "HEALTHCARE"), text: t("Historia clínica, agendamiento médico, seguimiento y control de pacientes estandarizado.", "Medical records, appointment scheduling, standardized patient follow-up and monitoring."), clients: experienceClient("Guillermo Rhenals", "Grupo Sura", "Imcolmédica", "Suplemédicos", "Atenea") },
    { title: t("CAJAS DE COMPENSACIÓN", "FAMILY BENEFITS FUNDS"), text: t("Automatizamos la carga operativa de afiliaciones, espacios, subsidios y atención al afiliado.", "We automate enrollment, facility management, benefits and member support."), clients: experienceClient("Comfaboy", "Cajamag", "Comfenalco Antioquia", "Comfandi", "Comfacundi") },
    { title: t("SECTOR PÚBLICO", "PUBLIC SECTOR"), text: t("Gestionamos asertivamente gobierno corporativo y atención integral al ciudadano.", "We streamline governance and services for citizens."), clients: experienceClient("AmCham Colombia", "Alcaldía de Medellín", "Alcaldía Mayor de Tunja", "Alcaldía Mayor de Bogotá") },
    { title: t("TURISMO", "TRAVEL & TOURISM"), text: t("Atención, reserva inteligente y gestión al viajero de manera autónoma.", "Automated traveler support and intelligent booking management."), clients: experienceClient("Sixteen Travel", "Viajes y Viajes", "Reserve Ahora", "Geoser") },
    { title: t("EDUCACIÓN", "EDUCATION"), text: t("Procesos académicos estándar, matrícula digital y programas de extensión.", "Standardized academic processes, digital enrollment and outreach programs."), clients: experienceClient("StudyNow", "Universidad de Antioquia", "Universidad Nacional de Colombia", "Tecnológico de Artes Débora Arango", "Universidad Autónoma de Manizales", "Politécnico PIO") },
    { title: t("SERVICIOS", "SERVICES"), text: t("Coordinamos operaciones, mantenimiento, soporte técnico y atención especializada con procesos conectados y medibles.", "We coordinate operations, maintenance, technical support and specialized service through connected, measurable processes."), clients: experienceClient("AKUO Operación de Equipos", "ZG Mayoristas", "GreenLink Tecnología y Seguridad", "Termotécnica Industrial", "Primer") },
    { title: t("SERVICIOS PÚBLICOS", "UTILITIES"), text: t("Gestión inteligente de PQRs, facturación, proyectos especiales y trámites de usuarios.", "Intelligent handling of requests and complaints, billing, special projects and customer processes."), clients: experienceClient("Greater Medellín Convention & Visitors Bureau", "Gaz", "Llanogas", "Cusianagas", "EPM", "Biogás") },
    { title: t("CONSTRUCCIÓN", "CONSTRUCTION"), text: t("Implementaciones BIM, seguimiento de obra y administración de especialidades.", "BIM implementation, project tracking and coordination across trades."), clients: experienceClient("Green Services and Solutions", "DKO", "S2 Solpak", "López Grupo Constructor", "Prinza") },
    { title: t("BIENES RAÍCES", "REAL ESTATE"), text: t("Gestión de prospectos e inmuebles impulsados por pipelines inteligentes.", "Manage prospects and properties with intelligent sales pipelines."), clients: experienceClient("LBI", "Century 21", "Maxibienes", "Alquiler Argentina", "Sumeria Premium Homes") },
    { title: t("AUTOMOTRIZ", "AUTOMOTIVE"), text: t("Exhibición, tratamiento de prospectos, seguimiento, venta y posventa centralizada.", "Centralized vehicle listings, leads, follow-up, sales and after-sales service."), clients: experienceClient("Grupo UMA", "Grupo Mayesa", "Autocor", "Autoland", "Divemotor", "Ambacar") },
    { title: "E-COMMERCE", text: t("Omnicanalidad, ventas masivas, carritos abandonados gestionados autónomamente, pasarelas de pago y control logístico.", "Omnichannel sales, high-volume transactions, automated cart recovery, payment gateways and logistics management."), clients: experienceClient("Root+Co", "Fajitex", "PPA", "Finca Urbana") },
    { title: t("COMERCIO", "RETAIL & COMMERCE"), text: t("Gestión de inventarios, puntos de venta digitales, administración estandarizada de despachos y exportaciones.", "Inventory management, digital points of sale, standardized dispatch and export operations."), clients: experienceClient("Auros", "Vanguard Logistics", "Artesa", "PM Mayorista") },
    { title: t("SERVICIOS FINANCIEROS", "FINANCIAL SERVICES"), text: t("Verificación de identidad, gestión transaccional, programas de fidelización y atención en redes multiservicio.", "Identity verification, transaction management, loyalty programs and support across service networks."), clients: experienceClient("NCredit", "Servicios de Crédito", "CrediNómina", "ConSuerte", "Apoyo Crediticio", "SCS Agency Insurance") },
    { title: "SOFTWARE", text: t("Gestión de clientes, administración de proyectos, integración de servicios y desarrollo ágil asistido.", "Customer and project management, service integration and AI-assisted agile development."), clients: experienceClient("Perseo", "Validatech", "Globaltec", "Prevsis", "Bismark") },
    { title: t("MANUFACTURA", "MANUFACTURING"), text: t("Optimización de la cadena de suministro y administración de oportunidades de negocio mediante implementaciones potencializadas con IA.", "Optimize supply chains and manage sales opportunities with AI-powered solutions."), clients: experienceClient("Fadesa", "902", "Algamar", "Link & Paper", "Forma", "Sierras y Equipos") },
  ];
}

export function getLocations(locale: Locale) {
  const t = translator(locale);
  return [
    { city: "Medellín", country: "Colombia", flag: "🇨🇴" },
    { city: "Buenos Aires", country: "Argentina", flag: "🇦🇷" },
    { city: "Quito", country: "Ecuador", flag: "🇪🇨" },
    { city: "Madrid", country: t("España", "Spain"), flag: "🇪🇸" },
    { city: "Miami", country: t("Estados Unidos", "United States"), flag: "🇺🇸" },
    { city: "Lima", country: t("Perú", "Peru"), flag: "🇵🇪" },
    { city: "San Salvador", country: "El Salvador", flag: "🇸🇻" },
    { city: "Berlín", country: t("Alemania", "Germany"), flag: "🇩🇪" },
  ];
}
export const technologyNames = ["OpenAI", "deepseek", "AWS", "IBM Watson", "Bitrix24", "Microsoft Azure", "Google Cloud", "Anthropic", "Zapier", "GitHub"];
