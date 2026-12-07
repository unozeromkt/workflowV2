import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Check, CheckCheck, ChevronDown, Clock3, Database, FileText, Globe2, Layers3, MessageCircle, MessagesSquare, QrCode, Send, ShieldCheck, SlidersHorizontal, Smartphone, Sparkles, Users } from "lucide-react";
import { MarketplaceLink, SectionHeading } from "@/components/products/ProductPrimitives";
import { ProductMockup } from "@/components/products/ProductMockup";
import { ProductGallery } from "@/components/products/ProductGallery";
import { HeroVideo } from "@/components/products/HeroVideo";
import { WAppPricing } from "@/components/products/wapp24/WAppPricing";
import { getWApp24, wappImages, getWAppSlides, getWAppFaqs } from "@/data/wapp24";
import shared from "@/components/products/ProductLanding.module.css";
import styles from "@/components/products/wapp24/WAppLanding.module.css";
import { translator, localizedPath, languageAlternates, alternateLocale, openGraphLocale, type Locale } from "@/data/locale";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const pagePath = "/productos/wapp24";

export function getMetadata(locale: Locale): Metadata {
  const t = translator(locale);
  const wapp24 = getWApp24(locale);
  return {
    title: wapp24.title,
    description: wapp24.description,
    alternates: languageAlternates(locale, pagePath),
    openGraph: { title: wapp24.title, description: wapp24.description, url: localizedPath(locale, pagePath), locale: openGraphLocale(locale), alternateLocale: [openGraphLocale(alternateLocale[locale])], type: "website", images: [{ url: wappImages.connections.src, width: 2000, height: 906, alt: t("WApp24: WhatsApp conectado a Bitrix24", "WApp24: WhatsApp connected to Bitrix24") }] },
    twitter: { card: "summary_large_image", title: wapp24.title, description: wapp24.description, images: [wappImages.connections.src] },
  };
}

function WAppMark() {
  return <span className={styles.wordmark} aria-label="WApp24"><span>WApp</span><b>24</b></span>;
}

function Divider({ reverse = false }: { reverse?: boolean }) {
  return <svg className={`${shared.shapeDivider} ${reverse ? shared.shapeDividerReverse : ""}`} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C350 0 330 82 720 82H1440V100H0Z" fill="currentColor" /></svg>;
}

function InstallLink({ locale, section, marketplace }: { locale: Locale; section: string; marketplace: string }) {
  return <MarketplaceLink locale={locale} href={marketplace} section={section} product="wapp24" />;
}

export function WApp24Page({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const wapp24 = getWApp24(locale);
  return (
    <main className={`${shared.page} ${styles.page}`} id="wapp24">
      <nav className={`${shared.productNav} ${styles.nav}`} aria-label={t("Navegación de WApp24", "WApp24 navigation")}>
        <div className={shared.navBrand}>
          <a href="#wapp24" aria-label={t("WApp24, inicio de la página", "WApp24, top of page")}><WAppMark /></a>
          <span className={shared.brandEndorsement}>{t("UNA HERRAMIENTA DE", "BUILT BY")}<strong>WORKFLOW</strong></span>
        </div>
        <div className={shared.productNavLinks}><a href="#producto">{t("El producto", "Product")}</a><a href="#conexiones">{t("Conexiones", "Connections")}</a><a href="#campanas">{t("Campañas", "Campaigns")}</a><a href="#planes">{t("Planes", "Plans")}</a></div>
        <InstallLink locale={locale} marketplace={wapp24.marketplace} section="navegacion" />
        <LanguageSwitcher locale={locale} path={pagePath} />
      </nav>

      <section className={`${shared.hero} ${styles.hero}`} aria-labelledby="wapp-title">
        <div className={shared.container}>
          <div className={styles.heroGrid}>
            <div className={shared.heroCopy}>
              <p className={`${shared.eyebrow} ${styles.heroEyebrow}`}><span className={shared.labelLine} />{t("WHATSAPP + BITRIX24, CONECTADOS", "WHATSAPP AND BITRIX24, CONNECTED")}</p>
              <h1 id="wapp-title">{t("Tus clientes,", "Your customers")}<br />{t("en WhatsApp.", "on WhatsApp.")}<br /><span>{t("Tu equipo,", "Your team")}<br />{t("en Bitrix24.", "in Bitrix24.")}</span></h1>
              <p className={shared.heroLead}>{t("Conecta tus líneas de ventas y soporte al Contact Center. ", "Connect your sales and support lines to the Contact Center. ")}<strong>{t("Responde con el historial del cliente a mano", "Reply with the customer history at hand")}</strong>{t(" y descubre dónde se acumula la espera.", " and see where wait times are building up.")}</p>
              <div className={shared.actions}><InstallLink locale={locale} marketplace={wapp24.marketplace} section="hero" /><a className={`${shared.button} ${shared.buttonSecondary}`} href="#producto">{t("Explorar la herramienta ", "Explore the product ")}<ArrowDown size={17} aria-hidden="true" /></a></div>
              <p className={shared.heroPrice}>{t("Pago mensual desde ", "Monthly pricing from ")}<strong>{t("$50 USD por portal.", "$50 USD per portal.")}</strong><br />{t("Elige conexión QR o Meta Cloud API.", "Choose a QR or Meta Cloud API connection.")}</p>
            </div>
            <figure className={styles.heroVisual}>
              <div className={styles.connectionLabel}><span /><span>{t("DESCUBRE WAPP24 EN ACCIÓN", "SEE WAPP24 IN ACTION")}</span></div>
              <HeroVideo locale={locale} {...wapp24.video} productName="WApp24" />
              <div className={styles.connectionRoutes}>
                <span><Globe2 aria-hidden="true" /><span><strong>Meta Cloud API</strong>{t("Conexión oficial", "Official connection")}</span></span>
                <span><QrCode aria-hidden="true" /><span><strong>WhatsApp QR</strong>{t("Vincula desde tu móvil", "Link from your phone")}</span></span>
              </div>
              <figcaption>{t("Una vista para tus conexiones. El contexto, en Bitrix24.", "Manage connections in one place and keep customer context in Bitrix24.")}</figcaption>
            </figure>
          </div>
          <div className={`${shared.heroTrust} ${styles.trust}`}>
            <span><MessagesSquare size={20} aria-hidden="true" /><span>{t("Atención desde ", "Respond from ")}<strong>Contact Center</strong></span></span>
            <span><Layers3 size={20} aria-hidden="true" /><span>{t("Varias líneas. ", "Multiple lines. ")}<strong>{t("Un mismo portal.", "One portal.")}</strong></span></span>
            <span><ShieldCheck size={20} aria-hidden="true" /><span>{t("Disponible en ", "Available on ")}<strong>Bitrix24 Marketplace</strong></span></span>
          </div>
        </div>
        <Divider />
      </section>

      <section className={`${shared.section} ${shared.gallerySection}`} id="producto" aria-labelledby="gallery-title">
        <div className={shared.container}>
          <div className={shared.headingRow}>
            <SectionHeading eyebrow={t("WAPP24, POR DENTRO", "INSIDE WAPP24")} title={t("Tu operación de WhatsApp, a la vista.", "See how WhatsApp works in your CRM.")} id="gallery-title" />
            <p>{t("Conexiones, campañas y métricas. Explora las pantallas y amplía cada captura para ver los detalles.", "Explore connections, campaigns and metrics. Enlarge each screenshot to see the details.")}</p>
          </div>
          <ProductGallery locale={locale} slides={getWAppSlides(locale)} productName="WApp24" compact />
          <p className={shared.sourceNote}>{t("Vistas del producto con datos ilustrativos y nombres de ejemplo.", "Product screenshots with illustrative data and sample names.")}</p>
        </div>
      </section>

      <section className={`${shared.section} ${styles.contextSection}`} aria-labelledby="context-title">
        <div className={shared.container}>
          <div className={styles.contextGrid}>
            <div>
              <SectionHeading eyebrow={t("LA CONVERSACIÓN CONTINÚA", "KEEP THE CONVERSATION GOING")} title={t("El contexto también.", "Keep the context with it.")} id="context-title">{t("Retoma la conversación donde la dejó tu compañero. Tu cliente no tiene que volver a empezar.", "Pick up the conversation where a teammate left off so your customer can continue from there.")}</SectionHeading>
              <ol className={styles.contextSteps}>
                <li><span>01</span><div><h3>{t("El cliente escribe por WhatsApp", "The customer messages you on WhatsApp")}</h3><p>{t("La consulta llega al canal de Bitrix24 asociado a tu línea de ventas o soporte.", "The inquiry goes to the Bitrix24 channel linked to your sales or support line.")}</p></div></li>
                <li><span>02</span><div><h3>{t("Tu equipo responde con contexto", "Your team replies with context")}</h3><p>{t("Atiende desde el Contact Center, con conversaciones y archivos vinculados al CRM según la configuración del portal.", "Respond from the Contact Center, with conversations and files linked to the CRM according to your portal settings.")}</p></div></li>
                <li><span>03</span><div><h3>{t("Tú ves cómo se está atendiendo", "See how your team handles inquiries")}</h3><p>{t("Filtra por línea, asesor o periodo para revisar tiempos de respuesta y conversaciones pendientes.", "Filter by line, agent or date range to review response times and pending conversations.")}</p></div></li>
              </ol>
            </div>
            <div className={styles.contextVisual}>
              <div className={styles.chatExample}>
                <div className={styles.chatHeader}><span><MessageCircle size={22} aria-hidden="true" /></span><div><strong>{t("Línea de ventas", "Sales line")}</strong><small>WhatsApp · Contact Center</small></div><span className={styles.exampleLabel}>{t("EJEMPLO", "EXAMPLE")}</span></div>
                <p className={styles.incoming}>{t("Hola, ¿podemos retomar la cotización que me enviaron ayer?", "Hi, can we go over the quote you sent me yesterday?")}<small>{t("Cliente · 10:24", "Customer · 10:24")}</small></p>
                <p className={styles.outgoing}>{t("¡Claro! Tengo aquí tu solicitud. Revisemos los detalles juntos.", "Of course! I have your request here. Let's go through the details together.")}<small>{t("Asesora · 10:25 ", "Agent · 10:25 ")}<CheckCheck size={15} aria-hidden="true" /></small></p>
                <div className={styles.file}><FileText aria-hidden="true" /><div><strong>{t("Cotización comercial.pdf", "Sales quote.pdf")}</strong><span>{t("Disponible en el historial", "Available in the conversation history")}</span></div></div>
              </div>
              <div className={styles.contextBridge} aria-hidden="true"><span /><ArrowDown size={18} /><span /></div>
              <div className={styles.crmContext}><Database size={26} aria-hidden="true" /><div><span>BITRIX24 CRM</span><strong>{t("La oportunidad sigue su curso.", "The opportunity moves forward.")}</strong><p>{t("Cliente · Historial · Archivos · Responsable", "Customer · History · Files · Owner")}</p></div><Check size={21} aria-hidden="true" /></div>
              <p className={styles.exampleCaption}>{t("Recorrido ilustrativo de una conversación atendida por tu equipo.", "Example of how your team can handle a conversation.")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={shared.section} id="conexiones" aria-labelledby="connections-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow={t("ELIGE CÓMO CONECTAR", "CHOOSE HOW TO CONNECT")} title={t("Dos caminos. Tu mismo equipo.", "Two ways to connect your team.")} id="connections-title" /><p>{t("¿QR o Meta API? Elige según tu forma de atender y el tipo de mensajes que necesitas enviar.", "Choose QR or Meta API based on how you respond to customers and what messages you need to send.")}</p></div>
          <div className={styles.modeGrid}>
            <article className={`${styles.mode} ${styles.qrMode}`}>
              <div className={styles.modeTop}><span className={styles.modeIcon}><QrCode size={30} aria-hidden="true" /></span><span>{t("VINCULA TU NÚMERO", "LINK YOUR NUMBER")}</span><span className={styles.modeIndex}>01</span></div>
              <h3>{t("Empieza con", "Start with")}<br />WhatsApp QR.</h3><p>{t("Conecta el número que ya usas escaneando un código desde tu teléfono. Lleva la atención diaria al Contact Center.", "Connect your existing number by scanning a code from your phone. Handle day-to-day inquiries in the Contact Center.")}</p>
              <div className={styles.modeFlow} aria-hidden="true"><Smartphone /><span>{t("Escanea", "Scan")}</span><ArrowRight /><Database /><span>{t("Atiende", "Reply")}</span></div>
              <ul><li><Check aria-hidden="true" />{t("Conexión desde WhatsApp en tu móvil.", "Connect from WhatsApp on your phone.")}</li><li><Check aria-hidden="true" />{t("Mensajes, notas de voz, imágenes y documentos.", "Messages, voice notes, images and documents.")}</li><li><Check aria-hidden="true" />{t("Sincronización con Bitrix24.", "Sync with Bitrix24.")}</li></ul>
              <a href="#planes">{t("Ver plan QR ", "View QR plan ")}<ArrowUpRight size={18} aria-hidden="true" /></a>
            </article>
            <article className={`${styles.mode} ${styles.metaMode}`}>
              <div className={styles.modeTop}><span className={styles.modeIcon}><Globe2 size={30} aria-hidden="true" /></span><span>{t("CONEXIÓN OFICIAL", "OFFICIAL CONNECTION")}</span><span className={styles.modeIndex}>02</span></div>
              <h3>{t("Abre el camino", "Send campaigns with")}<br />{t("con Meta Cloud API.", "Meta Cloud API.")}</h3><p>{t("Conecta WhatsApp con la API oficial de Meta. Trabaja con plantillas aprobadas para notificaciones y campañas.", "Connect WhatsApp to the official Meta API. Use approved templates for notifications and campaigns.")}</p>
              <div className={styles.modeFlow} aria-hidden="true"><FileText /><span>{t("Plantilla", "Template")}</span><ArrowRight /><Send /><span>{t("Campaña", "Campaign")}</span></div>
              <ul><li><Check aria-hidden="true" />{t("Integración oficial Meta Cloud API (WABA).", "Official Meta Cloud API integration (WABA).")}</li><li><Check aria-hidden="true" />{t("Campañas segmentadas con datos de tu CRM.", "Targeted campaigns using CRM data.")}</li><li><Check aria-hidden="true" />{t("Seguimiento de entregas y lecturas.", "Track deliveries and reads.")}</li></ul>
              <a href="#planes">{t("Ver plan Meta API ", "View Meta API plan ")}<ArrowUpRight size={18} aria-hidden="true" /></a>
            </article>
          </div>
          <div className={styles.sharedCapabilities}><strong>{t("EN AMBAS MODALIDADES", "INCLUDED WITH BOTH OPTIONS")}</strong><span><Layers3 size={18} aria-hidden="true" />{t("Varias líneas por portal", "Multiple lines per portal")}</span><span><Users size={18} aria-hidden="true" />Contact Center + CRM</span><span><SlidersHorizontal size={18} aria-hidden="true" />{t("Automatizaciones de Bitrix24", "Bitrix24 automations")}</span></div>
        </div>
      </section>

      <section className={`${shared.section} ${styles.campaignSection}`} id="campanas" aria-labelledby="campaign-title">
        <div className={shared.container}>
          <div className={styles.campaignGrid}>
            <div className={styles.campaignCopy}>
              <p className={styles.darkEyebrow}><Send size={17} aria-hidden="true" />{t("CAMPAÑAS · META CLOUD API", "CAMPAIGNS · META CLOUD API")}</p>
              <h2 id="campaign-title">{t("El siguiente mensaje,", "Send your next message")}<br /><span>{t("para el cliente indicado.", "to the right customer.")}</span></h2>
              <p>{t("Retoma el contacto con quienes ya recibieron una cotización. Selecciona una línea Meta, elige una plantilla aprobada y construye la audiencia con los datos de tu CRM.", "Follow up with customers who already received a quote. Select a Meta line, choose an approved template and build the audience with CRM data.")}</p>
              <div className={styles.audienceExample}><span>{t("EJEMPLO DE AUDIENCIA", "AUDIENCE EXAMPLE")}</span><strong><Layers3 size={18} aria-hidden="true" />{t("Ventas ", "Sales ")}<ArrowRight size={16} aria-hidden="true" />{t("Cotización enviada", "Quote sent")}</strong></div>
              <InstallLink locale={locale} marketplace={wapp24.marketplace} section="campanas" />
            </div>
            <figure className={styles.campaignVisual}>
              <ProductMockup {...wappImages.builder} productName="WApp24" label={t("Crear campaña", "Create campaign")} alt={t("Editor WApp24 con plantilla aprobada y vista previa de un seguimiento comercial de Empresa Demo.", "WApp24 editor with an approved template and a sample company's sales follow-up preview.")} />
              <figcaption>{t("Prepara el contenido y revisa el mensaje que recibirá tu cliente.", "Prepare your content and review the message your customer will receive.")}</figcaption>
            </figure>
          </div>
          <div className={styles.campaignDetails}>
            <article><SlidersHorizontal aria-hidden="true" /><h3>{t("Una audiencia bien definida", "Define your audience")}</h3><p>{t("Filtra por embudo, etapa y campos personalizados. Reutiliza segmentos o importa contactos desde CSV y Excel.", "Filter by pipeline, stage and custom fields. Reuse segments or import contacts from CSV and Excel.")}</p></article>
            <article><Clock3 aria-hidden="true" /><h3>{t("En el horario que decides", "Send on your schedule")}</h3><p>{t("Programa el inicio y las franjas de envío. Pausa al llegar al corte y continúa en la siguiente ventana.", "Schedule the start and delivery windows. Pause at the cutoff and pick up in the next window.")}</p></article>
            <article><BarChart3 aria-hidden="true" /><h3>{t("Del envío al resultado", "Track results")}</h3><p>{t("Consulta el progreso, las entregas y las lecturas; cuando corresponda, también respuestas y clics en botones. Exporta el reporte.", "Review progress, deliveries and reads, plus replies and button clicks when available. Export the report.")}</p></article>
          </div>
          <p className={styles.campaignNote}>{t("Antes de programar, revisa duplicados y exclusiones. Envía a contactos que aceptaron recibir ese tipo de mensaje.", "Before scheduling, check for duplicates and exclusions. Send only to contacts who agreed to receive that type of message.")}</p>
        </div>
        <Divider reverse />
      </section>

      <section className={`${shared.section} ${styles.metricsSection}`} id="metricas" aria-labelledby="metrics-title">
        <div className={`${shared.container} ${styles.metricsGrid}`}>
          <div className={styles.metricsCopy}>
            <SectionHeading eyebrow={t("MÉTRICAS QUE AYUDAN A DECIDIR", "METRICS FOR BETTER DECISIONS")} title={t("¿Cuánto espera un cliente para que lo atiendan?", "How long do your customers wait for a reply?")} id="metrics-title">{t("Mira más allá del volumen de mensajes. Detecta dónde se acumula la atención y compara el desempeño de tus líneas y asesores.", "Go beyond message volume. See where inquiries are piling up and compare performance across lines and agents.")}</SectionHeading>
            <div className={styles.metricPoints}>
              <div><Clock3 aria-hidden="true" /><div><h3>{t("Tiempo para responder", "Response time")}</h3><p>{t("Compara la primera respuesta y el tiempo medio por asesor, línea o periodo.", "Compare first-response and average response times by agent, line or date range.")}</p></div></div>
              <div><Users aria-hidden="true" /><div><h3>{t("Carga y horas de atención", "Workload and service hours")}</h3><p>{t("Revisa chats sin asignar, actividad por hora y carga del equipo para organizar la atención.", "Review unassigned chats, hourly activity and team workload to organize coverage.")}</p></div></div>
              <div><Database aria-hidden="true" /><div><h3>{t("La conversación y el CRM", "Conversations and CRM")}</h3><p>{t("Consulta leads, negociaciones y conversiones. Exporta a Excel para continuar el análisis.", "Review leads, deals and conversions. Export to Excel to continue your analysis.")}</p></div></div>
            </div>
            <div className={styles.analystNote}><Sparkles size={22} aria-hidden="true" /><div><h3>{t("Ahora también puedes preguntarle a tus datos.", "Now you can ask questions about your data.")}</h3><p>{t("El asistente explica tus KPIs en lenguaje natural, compara periodos y genera gráficos y tablas interactivas.", "The assistant explains KPIs in plain language, compares periods and generates interactive charts and tables.")}</p></div></div>
          </div>
          <figure className={styles.analystVisual}>
            <span className={styles.analystLabel}><Sparkles size={16} aria-hidden="true" />{t("ASISTENTE DE MÉTRICAS", "METRICS ASSISTANT")}</span>
            <img {...wappImages.analyst} alt={t("Asistente de métricas WApp24: consultas sobre entrega, lectura, horas pico, asesores y conversiones del CRM.", "WApp24 metrics assistant showing questions about delivery, reads, peak hours, agents and CRM conversions.")} loading="lazy" decoding="async" />
            <figcaption>{t("Preguntas claras. Indicadores de tu operación.", "Ask a question and explore your metrics.")}</figcaption>
          </figure>
        </div>
      </section>

      <section className={`${shared.section} ${styles.pricingSection}`} id="planes" aria-labelledby="pricing-title">
        <div className={shared.container}>
          <SectionHeading eyebrow={t("PLANES POR PORTAL", "PER-PORTAL PLANS")} title={t("Un plan para tu portal. Espacio para tus líneas.", "One plan for all your lines.")} id="pricing-title" centered>{t("El precio de la modalidad elegida no aumenta por la cantidad de líneas conectadas.", "The price of your plan stays the same as you connect more lines.")}</SectionHeading>
          <WAppPricing locale={locale} marketplace={wapp24.marketplace} />
        </div>
      </section>

      <section className={`${shared.section} ${shared.installSection}`} id="instalacion" aria-labelledby="install-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow={t("DE LA INSTALACIÓN A LA ATENCIÓN", "FROM INSTALLATION TO CUSTOMER SUPPORT")} title={t("Conecta. Configura. Conversa.", "Connect, configure and start chatting.")} id="install-title" /><InstallLink locale={locale} marketplace={wapp24.marketplace} section="instalacion" /></div>
          <ol className={shared.installSteps}>
            <li><span>01</span><h3>{t("Instala en tu portal", "Install in your portal")}</h3><p>{t("Abre WApp24 en el Marketplace de Bitrix24. Necesitarás permisos de administrador.", "Open WApp24 in the Bitrix24 Marketplace. You will need administrator permissions.")}</p></li>
            <li><span>02</span><h3>{t("Elige tu conexión", "Choose how to connect")}</h3><p>{t("En Conexiones, crea una línea QR o Meta API y sigue las indicaciones de la modalidad.", "In Connections, create a QR or Meta API line and follow the setup instructions.")}</p></li>
            <li><span>03</span><h3>{t("Asigna la atención", "Assign your team")}</h3><p>{t("Asocia la línea a un canal y configura quién responde en el Contact Center.", "Link the line to a channel and define who replies in the Contact Center.")}</p></li>
            <li><span>04</span><h3>{t("Sincroniza tu operación", "Sync your setup")}</h3><p>{t("Revisa el estado de los widgets y robots de automatización. Sincronízalos cuando la app lo indique.", "Check the status of widgets and automation rules. Sync them when prompted by the app.")}</p></li>
          </ol>
        </div>
      </section>

      <section className={`${shared.section} ${shared.faqSection}`} aria-labelledby="faq-title">
        <div className={`${shared.container} ${shared.faqGrid}`}>
          <div><SectionHeading eyebrow={t("ANTES DE CONECTAR", "BEFORE YOU CONNECT")} title={t("Resolvamos tus preguntas.", "Answers to your questions.")} id="faq-title" /><p className={styles.helpText}>{t("Te ayudamos a elegir la modalidad y a preparar tu portal.", "We'll help you choose a connection and get your portal ready.")}</p><a className={shared.inlineLink} href={`mailto:${wapp24.support}`}>{wapp24.support}</a></div>
          <div className={shared.faqList}>{getWAppFaqs(locale).map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="cta-title">
        <div className={`${shared.container} ${styles.finalGrid}`}>
          <div><p className={styles.darkEyebrow}>{t("TU PRÓXIMA CONVERSACIÓN EMPIEZA AQUÍ", "YOUR NEXT CONVERSATION STARTS HERE")}</p><h2 id="cta-title">{t("Que llegue al", "Get it to")}<br /><span>{t("equipo correcto.", "the right team.")}</span></h2><p>{t("Instala WApp24, conecta tu número y lleva la conversación al CRM donde trabaja tu equipo.", "Install WApp24, connect your number and bring the conversation into the CRM your team already uses.")}</p><InstallLink locale={locale} marketplace={wapp24.marketplace} section="cierre" /></div>
          <div className={styles.finalArtwork} aria-hidden="true"><div className={styles.signalRing} /><div className={styles.signalRing} /><div className={styles.signalRing} /><span className={styles.finalChat}><MessageCircle /></span><span className={styles.finalLink}><ArrowRight /></span><div className={styles.finalCrm}><Database /><strong>Bitrix24</strong><span>{t("Cliente. Contexto. Equipo.", "Customer. Context. Team.")}</span></div><span className={styles.finalChip}><CheckCheck size={16} />{t("Todo en su lugar.", "Everything in one place.")}</span></div>
        </div>
      </section>
      <footer className={shared.productFooter}><div className={shared.container}><span className={shared.workflowSignature}><WAppMark /><span>{t("Una herramienta de ", "Built by ")}<strong>WORKFLOW</strong></span></span><Link href={localizedPath(locale, "/productos/aibot24")}>{t("Conoce AIBot24 ", "Explore AIBot24 ")}<ArrowUpRight size={15} aria-hidden="true" /></Link><Link href={localizedPath(locale, "/")}>{t("Volver a Workflow ", "Back to Workflow ")}<ArrowUpRight size={15} aria-hidden="true" /></Link></div></footer>
    </main>
  );
}
