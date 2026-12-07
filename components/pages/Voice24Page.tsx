import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Check, ChevronDown, CircleDot, Globe2, Headphones, History, Laptop, ListOrdered, Network, Phone, PhoneCall, PhoneIncoming, PhoneOutgoing, Route, Server, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "@/components/products/ProductPrimitives";
import { ProductMockup } from "@/components/products/ProductMockup";
import { ProductGallery } from "@/components/products/ProductGallery";
import { HeroVideo } from "@/components/products/HeroVideo";
import { VoiceCallRoute } from "@/components/products/voice24/VoiceCallRoute";
import { getVoice24, voiceImages, getVoiceSlides, getVoiceFaqs } from "@/data/voice24";
import shared from "@/components/products/ProductLanding.module.css";
import styles from "@/components/products/voice24/VoiceLanding.module.css";
import { translator, localizedPath, languageAlternates, alternateLocale, openGraphLocale, type Locale } from "@/data/locale";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const pagePath = "/productos/voice24";

export function getMetadata(locale: Locale): Metadata {
  const t = translator(locale);
  const voice24 = getVoice24(locale);
  return {
    title: voice24.title,
    description: voice24.description,
    alternates: languageAlternates(locale, pagePath),
    openGraph: { title: voice24.title, description: voice24.description, url: localizedPath(locale, pagePath), locale: openGraphLocale(locale), alternateLocale: [openGraphLocale(alternateLocale[locale])], type: "website", images: [{ url: voiceImages.home.src, width: voiceImages.home.width, height: voiceImages.home.height, alt: t("Voice24: centralita telefónica para Bitrix24", "Voice24: cloud phone system for Bitrix24") }] },
    twitter: { card: "summary_large_image", title: voice24.title, description: voice24.description, images: [voiceImages.home.src] },
  };
}

function VoiceMark() {
  return <span className={styles.wordmark} aria-label="Voice24"><PhoneCall aria-hidden="true" /><span>Voice<b>24</b></span></span>;
}

function AccessLink({ locale, section, href, compact = false }: { locale: Locale; section: string; href: string; compact?: boolean }) {
  const t = translator(locale);
  return <a href={href} className={`${shared.button} ${shared.buttonPrimary}`} target="_blank" rel="noopener noreferrer" data-product="voice24" data-cta-action="request-access" data-cta-section={section} data-cta-language={locale}>{compact ? <>{t("Solicitar acceso", "Request access")}<span className={shared.srOnly}>{t(" a Voice24", " to Voice24")}</span></> : t("Solicitar acceso a Voice24", "Request access to Voice24")}<span className={shared.srOnly}>{t(" (abre WhatsApp en otra pestaña)", " (opens WhatsApp in a new tab)")}</span></a>;
}

function Divider({ reverse = false }: { reverse?: boolean }) {
  return <svg className={`${shared.shapeDivider} ${reverse ? shared.shapeDividerReverse : ""}`} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C350 0 330 82 720 82H1440V100H0Z" fill="currentColor" /></svg>;
}

export function Voice24Page({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const voice24 = getVoice24(locale);
  return (
    <main className={`${shared.page} ${styles.page}`} id="voice24">
      <nav className={`${shared.productNav} ${styles.nav}`} aria-label={t("Navegación de Voice24", "Voice24 navigation")}>
        <div className={shared.navBrand}><a href="#voice24" aria-label={t("Voice24, inicio de la página", "Voice24, top of page")}><VoiceMark /></a><span className={shared.brandEndorsement}>{t("UNA HERRAMIENTA DE", "BUILT BY")}<strong>WORKFLOW</strong></span></div>
        <div className={shared.productNavLinks}><a href="#producto">{t("El producto", "Product")}</a><a href="#conexiones">{t("Conexiones", "Connections")}</a><a href="#centralita">{t("Centralita", "Phone system")}</a><a href="#ia-voz">{t("IA de voz", "Voice AI")}</a></div>
        <AccessLink locale={locale} href={voice24.accessUrl} section="navegacion" compact />
        <LanguageSwitcher locale={locale} path={pagePath} />
      </nav>

      <section className={`${shared.hero} ${styles.hero}`} aria-labelledby="voice-title">
        <div className={shared.container}>
          <div className={styles.heroGrid}>
            <div className={shared.heroCopy}>
              <p className={`${shared.eyebrow} ${styles.heroEyebrow}`}><span className={shared.labelLine} />{t("TELEFONÍA CLOUD + BITRIX24", "CLOUD TELEPHONY + BITRIX24")}</p>
              <h1 id="voice-title">{t("Lleva las llamadas", "Route customer")}<br />{t("de tus clientes", "calls to")}<br /><span>{t("al equipo", "the right")}<br />{t("adecuado.", "team.")}</span></h1>
              <p className={shared.heroLead}>{t("Conecta tu línea o alquila un número virtual. ", "Connect your line or rent a virtual number. ")}<strong>{t("Distribuye las llamadas entre ventas y soporte", "Route calls to sales and support")}</strong>{t(", llama desde el navegador y consulta el historial en un solo lugar.", ", call from your browser and see your call history in one place.")}</p>
              <div className={shared.actions}><AccessLink locale={locale} href={voice24.accessUrl} section="hero" /><a href="#recorrido" className={`${shared.button} ${shared.buttonSecondary}`}>{t("Explorar cómo funciona", "See how it works")}</a></div>
              <p className={shared.heroPrice}>{t("Tu centralita en la nube. ", "Your phone system in the cloud. ")}<strong>{t("La IA, cuando tú decidas.", "Turn on AI when you need it.")}</strong></p>
            </div>
            <figure className={styles.heroVisual}>
              <div className={styles.heroSignal} aria-hidden="true"><PhoneIncoming /><div className={styles.waveform}>{[12,24,42,22,56,36,64,42,24,50,32,16,30,12].map((height, index) => <i key={index} style={{ blockSize: `${height}px` }} />)}</div><Network /></div>
              <HeroVideo locale={locale} {...voice24.video} productName="Voice24" />
              <div className={styles.heroRoute}><span><Phone size={17} aria-hidden="true" />{t("Tu número", "Your number")}</span><ArrowRight size={16} aria-hidden="true" /><span><Route size={17} aria-hidden="true" />{t("Tu centralita", "Your phone system")}</span><ArrowRight size={16} aria-hidden="true" /><span><Users size={17} aria-hidden="true" />{t("Tu equipo", "Your team")}</span></div>
              <figcaption>{t("Una operación de telefonía, conectada con tu CRM.", "Business telephony connected to your CRM.")}</figcaption>
            </figure>
          </div>
          <div className={`${shared.heroTrust} ${styles.trust}`}>
            <span><Globe2 size={21} aria-hidden="true" /><span>{t("Números virtuales ", "Virtual numbers ")}<strong>{t("y líneas SIP", "and SIP lines")}</strong></span></span>
            <span><Network size={21} aria-hidden="true" /><span>{t("Extensiones, colas ", "Extensions, queues ")}<strong>{t("y menús de voz", "and voice menus")}</strong></span></span>
            <span><Laptop size={21} aria-hidden="true" /><span>{t("Llamadas desde ", "Calls from ")}<strong>{t("el navegador", "your browser")}</strong></span></span>
          </div>
        </div>
        <Divider />
      </section>

      <section className={`${shared.section} ${styles.routeSection}`} id="recorrido" aria-labelledby="route-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow={t("UNA LLAMADA. UN CAMINO CLARO.", "ONE CALL, A CLEAR ROUTE")} title={t("«Marque 1 para Ventas». ¿Qué pasa después?", "“Press 1 for Sales.” What happens next?")} id="route-title" /><p>{t("El cliente elige el área y la centralita dirige la llamada. Explora este ejemplo de cómo conectar una consulta con el equipo que puede resolverla.", "The customer chooses a department and the phone system routes the call. Explore how an inquiry reaches the team that can help.")}</p></div>
          <VoiceCallRoute locale={locale} />
          <div className={styles.routeFooter}><p>{t("Tú defines el saludo, la cola y quiénes atienden.", "You set the greeting, the queue and who picks up.")}</p><AccessLink locale={locale} href={voice24.accessUrl} section="recorrido" /></div>
        </div>
      </section>

      <section className={`${shared.section} ${shared.gallerySection} ${styles.gallerySection}`} id="producto" aria-labelledby="gallery-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow={t("VOICE24, POR DENTRO", "INSIDE VOICE24")} title={t("Toda tu telefonía, a la vista.", "See your entire phone operation.")} id="gallery-title" /><p>{t("Explora las pantallas de Voice24: desde la conexión del número hasta el historial de llamadas. Amplía cada captura para ver los detalles.", "Explore Voice24, from connecting your number to reviewing call history. Enlarge each screenshot to see the details.")}</p></div>
          <ProductGallery locale={locale} slides={getVoiceSlides(locale)} productName="Voice24" compact />
          <p className={shared.sourceNote}>{t("Capturas reales del producto en un portal de demostración, antes de configurar líneas y llamadas.", "Product screenshots from a demo portal before lines and calls were configured.")}</p>
        </div>
      </section>

      <section className={`${shared.section} ${styles.connectionsSection}`} id="conexiones" aria-labelledby="connections-title">
        <div className={shared.container}>
          <SectionHeading eyebrow={t("DOS MANERAS DE CONECTAR TU EMPRESA", "TWO WAYS TO CONNECT YOUR BUSINESS")} title={t("Tu número de siempre. O el comienzo de una nueva línea.", "Keep your number or open a new line.")} id="connections-title">{t("Empieza según lo que tu operación necesita. Una vez conectada la línea, decide adónde deben ir sus llamadas.", "Start with what your business needs. Once the line is connected, choose where incoming calls should go.")}</SectionHeading>
          <div className={styles.connectionGrid}>
            <article className={styles.connectionCard}><span className={styles.connectionIcon}><Server aria-hidden="true" /></span><p className={styles.cardEyebrow}>{t("YA TIENES TELEFONÍA", "YOU ALREADY HAVE A PHONE LINE")}</p><h3>{t("Conecta tu", "Connect your")}<br />{t("línea externa.", "existing line.")}</h3><p>{t("Vincula una línea compatible de tu proveedor. Conserva tu forma de conectar la telefonía y organiza la atención desde Voice24.", "Link a compatible line from your provider. Keep your existing connection and manage call handling in Voice24.")}</p><div className={styles.providers}><span>Telnyx</span><span>Twilio</span><span>Plivo</span><span>{t("SIP manual", "Manual SIP setup")}</span></div><p className={styles.cardNote}>{t("Te ayudamos a revisar la compatibilidad de tu línea.", "We can help check whether your line is compatible.")}</p></article>
            <article className={`${styles.connectionCard} ${styles.newNumber}`}><span className={styles.connectionIcon}><Globe2 aria-hidden="true" /></span><p className={styles.cardEyebrow}>{t("ABRES UNA LÍNEA DE ATENCIÓN", "YOU'RE OPENING A NEW LINE")}</p><h3>{t("Encuentra tu", "Find your")}<br />{t("número virtual.", "virtual number.")}</h3><p>{t("Busca numeración para ventas, soporte o una nueva operación. Filtra las opciones y consulta la disponibilidad para tu mercado.", "Find a number for sales, support or a new operation. Filter the options and check availability in your market.")}</p><div className={styles.searchDimensions}><span>{t("País", "Country")}</span><span>{t("Prefijo", "Area code")}</span><span>{t("Tipo de número", "Number type")}</span></div><p className={styles.cardNote}>{t("Disponibilidad y alquiler según el número elegido.", "Availability and rental costs depend on the number you choose.")}</p></article>
          </div>
          <figure className={styles.connectionCapture}><ProductMockup {...voiceImages.numbers} productName="Voice24" label={t("Números & SIP", "Numbers & SIP")} alt={t("Pantalla de Voice24 para buscar números virtuales o conectar una línea externa mediante SIP.", "Voice24 screen for finding virtual numbers or connecting an external SIP line.")} /><figcaption>{t("Dos caminos de entrada. La misma centralita para distribuir tus llamadas.", "Both types of lines use the same phone system to route your calls.")}</figcaption></figure>
        </div>
      </section>

      <section className={`${shared.section} ${styles.pbxSection}`} id="centralita" aria-labelledby="pbx-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow={t("RECEPCIÓN Y DISTRIBUCIÓN", "INCOMING CALLS AND ROUTING")} title={t("El cliente elige el área. La centralita encuentra al asesor.", "The caller chooses a department. The phone system finds an agent.")} id="pbx-title" /><p>{t("Configura el saludo de bienvenida, sincroniza usuarios de Bitrix24 como extensiones y reúne al equipo de cada área en una cola.", "Set up a welcome greeting, sync Bitrix24 users as extensions and put each department in a queue.")}</p></div>
          <div className={styles.pbxGrid}>
            <div className={styles.pbxIntro}><Network size={42} strokeWidth={1.4} aria-hidden="true" /><h3>{t("Una regla para cada forma de atender.", "Choose how your team answers.")}</h3><p>{t("Elige cómo deben sonar las extensiones. La distribución se adapta a la organización de tu equipo.", "Set how extensions ring to match the way your team is organized.")}</p><a className={styles.textLink} href="#recorrido">{t("Explorar el recorrido de una llamada", "Explore how a call is routed")}</a></div>
            <div className={styles.ringCards}>
              <article><Users aria-hidden="true" /><h3>{t("Todos a la vez", "Simultaneous ringing")}</h3><p>{t("Suenan las extensiones de la cola al mismo tiempo. Atiende quien esté disponible primero.", "All extensions in the queue ring at the same time. The first available person answers.")}</p><span>{t("Para atención compartida", "For shared coverage")}</span></article>
              <article><CircleDot aria-hidden="true" /><h3>{t("Por turnos", "Round robin")}</h3><p>{t("La cola alterna el orden de atención entre los asesores de tu equipo.", "The queue rotates the order in which agents receive calls.")}</p><span>{t("Para repartir la atención", "To share the workload")}</span></article>
              <article><ListOrdered aria-hidden="true" /><h3>{t("Secuencial", "Sequential routing")}</h3><p>{t("La llamada recorre las extensiones en el orden que hayas configurado.", "The call goes through the extensions in the order you set.")}</p><span>{t("Para una persona principal y su respaldo", "For a primary contact and a backup")}</span></article>
            </div>
          </div>
        </div>
        <Divider reverse />
      </section>

      <section className={shared.section} aria-labelledby="followup-title">
        <div className={shared.container}>
          <div className={styles.followupGrid}>
            <div><SectionHeading eyebrow={t("EL SEGUIMIENTO CONTINÚA EN BITRIX24", "FOLLOW-UP CONTINUES IN BITRIX24")} title={t("Una llamada hoy. El contexto para retomar mañana.", "Carry the context from one call to the next.")} id="followup-title">{t("Consulta el historial, encuentra el número y vuelve a contactar al cliente desde el marcador web.", "Check your call history, find the number and call the customer back from the web dialer.")}</SectionHeading><div className={styles.followupPoints}><div><History aria-hidden="true" /><p><strong>{t("Revisa la comunicación", "Review call details")}</strong>{t("Origen, destino, estado, duración, fecha y contacto del CRM cuando esté asociado.", "Origin, destination, status, duration, date and CRM contact when linked.")}</p></div><div><Laptop aria-hidden="true" /><p><strong>{t("Devuelve la llamada", "Return the call")}</strong>{t("Abre el marcador en una ventana independiente, elige la línea saliente e introduce el número.", "Open the dialer in a separate window, select an outbound line and enter the number.")}</p></div></div></div>
            <figure className={styles.historyVisual}><div className={styles.historyHeading}><PhoneIncoming aria-hidden="true" /><span>{t("ENTRANTES", "INBOUND")}</span><span className={styles.historyDivider} /><PhoneOutgoing aria-hidden="true" /><span>{t("SALIENTES", "OUTBOUND")}</span></div><ProductMockup {...voiceImages.history} productName="Voice24" label={t("Historial CDR", "Call detail records")} alt={t("Historial de llamadas de Voice24 con filtros de entrantes y salientes y columnas del registro.", "Voice24 call history with inbound and outbound filters and call record columns.")} /><figcaption><Check size={18} aria-hidden="true" />{t("Tu asesor puede mantener la información del cliente a la vista mientras marca.", "Agents can keep customer information in view while dialing.")}</figcaption></figure>
          </div>
        </div>
      </section>

      <section className={`${shared.section} ${styles.aiSection}`} id="ia-voz" aria-labelledby="ai-title">
        <div className={shared.container}>
          <div className={styles.aiGrid}>
            <div><p className={styles.darkEyebrow}>{t("IA DE VOZ · OPCIONAL", "OPTIONAL VOICE AI")}</p><h2 id="ai-title">{t("Tu equipo al teléfono.", "Your team answers calls.")}<br /><span>{t("La IA, en las líneas que elijas.", "Add AI to the lines you choose.")}</span></h2><p>{t("Un administrador activa el servicio, crea el agente y lo asigna al número. La IA atiende las llamadas entrantes de esa línea.", "An administrator turns on the service, creates an agent and assigns it to the number. The AI answers incoming calls on that line.")}</p><div className={styles.aiFallback}><ShieldCheck aria-hidden="true" /><p><strong>{t("Una ruta habitual, también como respaldo.", "Your usual route doubles as a fallback.")}</strong>{t("Si el saldo se agota, las llamadas siguen el enrutamiento que configuraste para el número.", "If the balance runs out, calls follow the routing you set for the number.")}</p></div></div>
            <div className={styles.aiPrice}><div className={styles.priceHeading}><Bot aria-hidden="true" /><span>{t("ATENCIÓN CON IA DE VOZ", "VOICE AI FOR INCOMING CALLS")}</span></div><p className={styles.rate}>{t("0,025", "0.025")}<span>{t("USD / minuto de IA", "USD / AI minute")}</span></p><div className={styles.costExample}><span>{t("100 minutos de IA", "100 AI minutes")}</span><strong>{t("2,50 ", "2.50 ")}<small>USD</small></strong></div><p className={styles.priceNote}>{t("Solo el componente de IA. El alquiler del número, el tráfico telefónico y las condiciones del servicio se consultan aparte.", "This rate covers AI usage only. Ask separately about number rental, call charges and service terms.")}</p><AccessLink locale={locale} href={voice24.accessUrl} section="ia-voz" /></div>
          </div>
          <figure className={styles.aiCapture}><ProductMockup {...voiceImages.ai} productName="Voice24" label={t("IA de voz", "Voice AI")} alt={t("Panel de IA de voz de Voice24 con activación opcional, saldo y gestión de agentes por número.", "Voice24 voice AI panel showing optional activation, balance and agent management by number.")} /><figcaption>{t("Activa la atención con IA donde tenga sentido para tu operación.", "Turn on voice AI where it makes sense for your business.")}</figcaption></figure>
        </div>
      </section>

      <section className={`${shared.section} ${styles.installSection}`} id="empezar" aria-labelledby="install-title">
        <div className={shared.container}><div className={shared.headingRow}><SectionHeading eyebrow={t("DE LA CONFIGURACIÓN A LA ATENCIÓN", "FROM SETUP TO ANSWERING CALLS")} title={t("Del número de empresa a la primera llamada.", "From your business number to your first call.")} id="install-title" /><AccessLink locale={locale} href={voice24.accessUrl} section="empezar" /></div><ol className={styles.installSteps}>
          <li><span><PhoneCall aria-hidden="true" /></span><h3>{t("Solicita acceso", "Request access")}</h3><p>{t("Cuéntanos qué portal de Bitrix24 utilizas y cómo quieres atender las llamadas de tu empresa.", "Tell us which Bitrix24 portal you use and how you want to handle business calls.")}</p></li>
          <li><span><Globe2 aria-hidden="true" /></span><h3>{t("Conecta el número", "Connect your number")}</h3><p>{t("Busca numeración disponible o vincula una línea externa compatible en Números & SIP.", "Find an available number or link a compatible external line in Numbers & SIP.")}</p></li>
          <li><span><Network aria-hidden="true" /></span><h3>{t("Organiza la atención", "Set up call handling")}</h3><p>{t("Sincroniza extensiones, define la cola y configura el menú de bienvenida y sus destinos.", "Sync extensions, define the queue and set up the greeting menu and where each option leads.")}</p></li>
          <li><span><History aria-hidden="true" /></span><h3>{t("Revisa y da seguimiento", "Review and follow up")}</h3><p>{t("Consulta el historial después de una llamada. Si usarás IA, asigna el agente y revisa el saldo.", "Check the history after each call. If you plan to use AI, assign the agent and check your balance.")}</p></li>
        </ol></div>
      </section>

      <section className={`${shared.section} ${shared.faqSection}`} aria-labelledby="faq-title"><div className={`${shared.container} ${shared.faqGrid}`}><div><SectionHeading eyebrow={t("ANTES DE CONECTAR", "BEFORE YOU CONNECT")} title={t("Resolvamos tus preguntas.", "Answers to your questions.")} id="faq-title" /><p className={styles.helpText}>{t("Revisamos contigo la compatibilidad de tu línea y las condiciones para tu operación.", "We can review line compatibility and service terms for your operation.")}</p><a className={styles.textLink} href={`mailto:${voice24.support}`}>{voice24.support}</a></div><div className={shared.faqList}>{getVoiceFaqs(locale).map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></div></section>

      <section className={`${shared.finalCta} ${styles.finalCta}`} aria-labelledby="cta-title"><Divider /><div className={`${shared.container} ${styles.finalGrid}`}><div><p className={styles.darkEyebrow}>{t("EL SIGUIENTE PASO ES TUYO", "READY TO GET STARTED?")}</p><h2 id="cta-title">{t("¿Qué debería pasar", "What should happen")}<br />{t("cuando alguien", "when someone")}<br /><span>{t("llama a tu empresa?", "calls your business?")}</span></h2><p>{t("Empieza con tu número de ventas o soporte. Define quién responde, cómo se distribuye la llamada y desde dónde hace seguimiento tu equipo.", "Start with your sales or support number. Decide who answers, how the call is routed and where your team follows up.")}</p><AccessLink locale={locale} href={voice24.accessUrl} section="cierre" /></div><div className={styles.finalArtwork} aria-hidden="true"><div className={styles.orbit} /><div className={styles.orbit} /><div className={styles.callCore}><PhoneCall /><strong>Voice<span>24</span></strong></div><span className={styles.salesChip}><Users />{t("Ventas", "Sales")}</span><span className={styles.supportChip}><Headphones />{t("Soporte", "Support")}</span><span className={styles.crmChip}><Check />Bitrix24</span></div></div></section>
      <footer className={shared.productFooter}><div className={shared.container}><span className={shared.workflowSignature}><VoiceMark /><span>{t("Una herramienta de ", "Built by ")}<strong>WORKFLOW</strong></span></span><div className={styles.footerLinks}><Link href={localizedPath(locale, "/productos/aibot24")}>AIBot24</Link><Link href={localizedPath(locale, "/productos/wapp24")}>WApp24</Link><Link href={localizedPath(locale, "/")}>{t("Volver a Workflow", "Back to Workflow")}</Link></div></div></footer>
    </main>
  );
}
