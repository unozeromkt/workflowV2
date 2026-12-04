import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Check, ChevronDown, CircleDot, Globe2, Headphones, History, Laptop, ListOrdered, Network, Phone, PhoneCall, PhoneIncoming, PhoneOutgoing, Route, Server, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "@/components/products/ProductPrimitives";
import { ProductMockup } from "@/components/products/ProductMockup";
import { ProductGallery } from "@/components/products/ProductGallery";
import { HeroVideo } from "@/components/products/HeroVideo";
import { VoiceCallRoute } from "@/components/products/voice24/VoiceCallRoute";
import { voice24, voiceImages, voiceSlides, voiceFaqs } from "@/data/voice24";
import shared from "@/components/products/ProductLanding.module.css";
import styles from "@/components/products/voice24/VoiceLanding.module.css";

export const metadata: Metadata = {
  title: voice24.title,
  description: voice24.description,
  alternates: { canonical: "/productos/voice24" },
  openGraph: { title: voice24.title, description: voice24.description, url: "/productos/voice24", locale: "es_ES", type: "website", images: [{ url: voiceImages.home.src, width: voiceImages.home.width, height: voiceImages.home.height, alt: "Voice24: centralita telefónica para Bitrix24" }] },
  twitter: { card: "summary_large_image", title: voice24.title, description: voice24.description, images: [voiceImages.home.src] },
};

function VoiceMark() {
  return <span className={styles.wordmark} aria-label="Voice24"><PhoneCall aria-hidden="true" /><span>Voice<b>24</b></span></span>;
}

function AccessLink({ section, compact = false }: { section: string; compact?: boolean }) {
  return <a href={voice24.accessUrl} className={`${shared.button} ${shared.buttonPrimary}`} target="_blank" rel="noopener noreferrer" data-product="voice24" data-cta-action="request-access" data-cta-section={section} data-cta-language="es">{compact ? <>Solicitar acceso<span className={shared.srOnly}> a Voice24</span></> : "Solicitar acceso a Voice24"}<span className={shared.srOnly}> (abre WhatsApp en otra pestaña)</span></a>;
}

function Divider({ reverse = false }: { reverse?: boolean }) {
  return <svg className={`${shared.shapeDivider} ${reverse ? shared.shapeDividerReverse : ""}`} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C350 0 330 82 720 82H1440V100H0Z" fill="currentColor" /></svg>;
}

export default function Voice24Page() {
  return (
    <main className={`${shared.page} ${styles.page}`} id="voice24">
      <nav className={`${shared.productNav} ${styles.nav}`} aria-label="Navegación de Voice24">
        <div className={shared.navBrand}><a href="#voice24" aria-label="Voice24, inicio de la página"><VoiceMark /></a><span className={shared.brandEndorsement}>UNA HERRAMIENTA DE<strong>WORKFLOW</strong></span></div>
        <div className={shared.productNavLinks}><a href="#producto">El producto</a><a href="#conexiones">Conexiones</a><a href="#centralita">Centralita</a><a href="#ia-voz">IA de voz</a></div>
        <AccessLink section="navegacion" compact />
      </nav>

      <section className={`${shared.hero} ${styles.hero}`} aria-labelledby="voice-title">
        <div className={shared.container}>
          <div className={styles.heroGrid}>
            <div className={shared.heroCopy}>
              <p className={`${shared.eyebrow} ${styles.heroEyebrow}`}><span className={shared.labelLine} />TELEFONÍA CLOUD + BITRIX24</p>
              <h1 id="voice-title">Lleva las llamadas<br />de tus clientes<br /><span>al equipo<br />adecuado.</span></h1>
              <p className={shared.heroLead}>Conecta tu línea o alquila un número virtual. <strong>Distribuye las llamadas entre ventas y soporte</strong>, llama desde el navegador y consulta el historial en un solo lugar.</p>
              <div className={shared.actions}><AccessLink section="hero" /><a href="#recorrido" className={`${shared.button} ${shared.buttonSecondary}`}>Explorar cómo funciona</a></div>
              <p className={shared.heroPrice}>Tu centralita en la nube. <strong>La IA, cuando tú decidas.</strong></p>
            </div>
            <figure className={styles.heroVisual}>
              <div className={styles.heroSignal} aria-hidden="true"><PhoneIncoming /><div className={styles.waveform}>{[12,24,42,22,56,36,64,42,24,50,32,16,30,12].map((height, index) => <i key={index} style={{ blockSize: `${height}px` }} />)}</div><Network /></div>
              <HeroVideo {...voice24.video} productName="Voice24" />
              <div className={styles.heroRoute}><span><Phone size={17} aria-hidden="true" />Tu número</span><ArrowRight size={16} aria-hidden="true" /><span><Route size={17} aria-hidden="true" />Tu centralita</span><ArrowRight size={16} aria-hidden="true" /><span><Users size={17} aria-hidden="true" />Tu equipo</span></div>
              <figcaption>Una operación de telefonía, conectada con tu CRM.</figcaption>
            </figure>
          </div>
          <div className={`${shared.heroTrust} ${styles.trust}`}>
            <span><Globe2 size={21} aria-hidden="true" /><span>Números virtuales <strong>y líneas SIP</strong></span></span>
            <span><Network size={21} aria-hidden="true" /><span>Extensiones, colas <strong>y menús de voz</strong></span></span>
            <span><Laptop size={21} aria-hidden="true" /><span>Llamadas desde <strong>el navegador</strong></span></span>
          </div>
        </div>
        <Divider />
      </section>

      <section className={`${shared.section} ${styles.routeSection}`} id="recorrido" aria-labelledby="route-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow="UNA LLAMADA. UN CAMINO CLARO." title="«Marque 1 para Ventas». ¿Qué pasa después?" id="route-title" /><p>El cliente elige el área y la centralita dirige la llamada. Explora este ejemplo de cómo conectar una consulta con el equipo que puede resolverla.</p></div>
          <VoiceCallRoute />
          <div className={styles.routeFooter}><p>Tú defines el saludo, la cola y quiénes atienden.</p><AccessLink section="recorrido" /></div>
        </div>
      </section>

      <section className={`${shared.section} ${shared.gallerySection} ${styles.gallerySection}`} id="producto" aria-labelledby="gallery-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow="VOICE24, POR DENTRO" title="Toda tu telefonía, a la vista." id="gallery-title" /><p>Explora las pantallas de Voice24: desde la conexión del número hasta el historial de llamadas. Amplía cada captura para ver los detalles.</p></div>
          <ProductGallery slides={voiceSlides} productName="Voice24" compact />
          <p className={shared.sourceNote}>Capturas reales del producto en un portal de demostración, antes de configurar líneas y llamadas.</p>
        </div>
      </section>

      <section className={`${shared.section} ${styles.connectionsSection}`} id="conexiones" aria-labelledby="connections-title">
        <div className={shared.container}>
          <SectionHeading eyebrow="DOS MANERAS DE CONECTAR TU EMPRESA" title="Tu número de siempre. O el comienzo de una nueva línea." id="connections-title">Empieza según lo que tu operación necesita. Una vez conectada la línea, decide adónde deben ir sus llamadas.</SectionHeading>
          <div className={styles.connectionGrid}>
            <article className={styles.connectionCard}><span className={styles.connectionIcon}><Server aria-hidden="true" /></span><p className={styles.cardEyebrow}>YA TIENES TELEFONÍA</p><h3>Conecta tu<br />línea externa.</h3><p>Vincula una línea compatible de tu proveedor. Conserva tu forma de conectar la telefonía y organiza la atención desde Voice24.</p><div className={styles.providers}><span>Telnyx</span><span>Twilio</span><span>Plivo</span><span>SIP manual</span></div><p className={styles.cardNote}>Te ayudamos a revisar la compatibilidad de tu línea.</p></article>
            <article className={`${styles.connectionCard} ${styles.newNumber}`}><span className={styles.connectionIcon}><Globe2 aria-hidden="true" /></span><p className={styles.cardEyebrow}>ABRES UNA LÍNEA DE ATENCIÓN</p><h3>Encuentra tu<br />número virtual.</h3><p>Busca numeración para ventas, soporte o una nueva operación. Filtra las opciones y consulta la disponibilidad para tu mercado.</p><div className={styles.searchDimensions}><span>País</span><span>Prefijo</span><span>Tipo de número</span></div><p className={styles.cardNote}>Disponibilidad y alquiler según el número elegido.</p></article>
          </div>
          <figure className={styles.connectionCapture}><ProductMockup {...voiceImages.numbers} productName="Voice24" label="Números & SIP" alt="Pantalla de Voice24 para buscar números virtuales o conectar una línea externa mediante SIP." /><figcaption>Dos caminos de entrada. La misma centralita para distribuir tus llamadas.</figcaption></figure>
        </div>
      </section>

      <section className={`${shared.section} ${styles.pbxSection}`} id="centralita" aria-labelledby="pbx-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow="RECEPCIÓN Y DISTRIBUCIÓN" title="El cliente elige el área. La centralita encuentra al asesor." id="pbx-title" /><p>Configura el saludo de bienvenida, sincroniza usuarios de Bitrix24 como extensiones y reúne al equipo de cada área en una cola.</p></div>
          <div className={styles.pbxGrid}>
            <div className={styles.pbxIntro}><Network size={42} strokeWidth={1.4} aria-hidden="true" /><h3>Una regla para cada forma de atender.</h3><p>Elige cómo deben sonar las extensiones. La distribución se adapta a la organización de tu equipo.</p><a className={styles.textLink} href="#recorrido">Explorar el recorrido de una llamada</a></div>
            <div className={styles.ringCards}>
              <article><Users aria-hidden="true" /><h3>Todos a la vez</h3><p>Suenan las extensiones de la cola al mismo tiempo. Atiende quien esté disponible primero.</p><span>Para atención compartida</span></article>
              <article><CircleDot aria-hidden="true" /><h3>Por turnos</h3><p>La cola alterna el orden de atención entre los asesores de tu equipo.</p><span>Para repartir la atención</span></article>
              <article><ListOrdered aria-hidden="true" /><h3>Secuencial</h3><p>La llamada recorre las extensiones en el orden que hayas configurado.</p><span>Para una persona principal y su respaldo</span></article>
            </div>
          </div>
        </div>
        <Divider reverse />
      </section>

      <section className={shared.section} aria-labelledby="followup-title">
        <div className={shared.container}>
          <div className={styles.followupGrid}>
            <div><SectionHeading eyebrow="EL SEGUIMIENTO CONTINÚA EN BITRIX24" title="Una llamada hoy. El contexto para retomar mañana." id="followup-title">Consulta el historial, encuentra el número y vuelve a contactar al cliente desde el marcador web.</SectionHeading><div className={styles.followupPoints}><div><History aria-hidden="true" /><p><strong>Revisa la comunicación</strong>Origen, destino, estado, duración, fecha y contacto del CRM cuando esté asociado.</p></div><div><Laptop aria-hidden="true" /><p><strong>Devuelve la llamada</strong>Abre el marcador en una ventana independiente, elige la línea saliente e introduce el número.</p></div></div></div>
            <figure className={styles.historyVisual}><div className={styles.historyHeading}><PhoneIncoming aria-hidden="true" /><span>ENTRANTES</span><span className={styles.historyDivider} /><PhoneOutgoing aria-hidden="true" /><span>SALIENTES</span></div><ProductMockup {...voiceImages.history} productName="Voice24" label="Historial CDR" alt="Historial de llamadas de Voice24 con filtros de entrantes y salientes y columnas del registro." /><figcaption><Check size={18} aria-hidden="true" />Tu asesor puede mantener la información del cliente a la vista mientras marca.</figcaption></figure>
          </div>
        </div>
      </section>

      <section className={`${shared.section} ${styles.aiSection}`} id="ia-voz" aria-labelledby="ai-title">
        <div className={shared.container}>
          <div className={styles.aiGrid}>
            <div><p className={styles.darkEyebrow}>IA DE VOZ · OPCIONAL</p><h2 id="ai-title">Tu equipo al teléfono.<br /><span>La IA, en las líneas que elijas.</span></h2><p>Un administrador activa el servicio, crea el agente y lo asigna al número. La IA atiende las llamadas entrantes de esa línea.</p><div className={styles.aiFallback}><ShieldCheck aria-hidden="true" /><p><strong>Una ruta habitual, también como respaldo.</strong>Si el saldo se agota, las llamadas siguen el enrutamiento que configuraste para el número.</p></div></div>
            <div className={styles.aiPrice}><div className={styles.priceHeading}><Bot aria-hidden="true" /><span>ATENCIÓN CON IA DE VOZ</span></div><p className={styles.rate}>0,025<span>USD / minuto de IA</span></p><div className={styles.costExample}><span>100 minutos de IA</span><strong>2,50 <small>USD</small></strong></div><p className={styles.priceNote}>Solo el componente de IA. El alquiler del número, el tráfico telefónico y las condiciones del servicio se consultan aparte.</p><AccessLink section="ia-voz" /></div>
          </div>
          <figure className={styles.aiCapture}><ProductMockup {...voiceImages.ai} productName="Voice24" label="IA de voz" alt="Panel de IA de voz de Voice24 con activación opcional, saldo y gestión de agentes por número." /><figcaption>Activa la atención con IA donde tenga sentido para tu operación.</figcaption></figure>
        </div>
      </section>

      <section className={`${shared.section} ${styles.installSection}`} id="empezar" aria-labelledby="install-title">
        <div className={shared.container}><div className={shared.headingRow}><SectionHeading eyebrow="DE LA CONFIGURACIÓN A LA ATENCIÓN" title="Del número de empresa a la primera llamada." id="install-title" /><AccessLink section="empezar" /></div><ol className={styles.installSteps}>
          <li><span><PhoneCall aria-hidden="true" /></span><h3>Solicita acceso</h3><p>Cuéntanos qué portal de Bitrix24 utilizas y cómo quieres atender las llamadas de tu empresa.</p></li>
          <li><span><Globe2 aria-hidden="true" /></span><h3>Conecta el número</h3><p>Busca numeración disponible o vincula una línea externa compatible en Números & SIP.</p></li>
          <li><span><Network aria-hidden="true" /></span><h3>Organiza la atención</h3><p>Sincroniza extensiones, define la cola y configura el menú de bienvenida y sus destinos.</p></li>
          <li><span><History aria-hidden="true" /></span><h3>Revisa y da seguimiento</h3><p>Consulta el historial después de una llamada. Si usarás IA, asigna el agente y revisa el saldo.</p></li>
        </ol></div>
      </section>

      <section className={`${shared.section} ${shared.faqSection}`} aria-labelledby="faq-title"><div className={`${shared.container} ${shared.faqGrid}`}><div><SectionHeading eyebrow="ANTES DE CONECTAR" title="Resolvamos tus preguntas." id="faq-title" /><p className={styles.helpText}>Revisamos contigo la compatibilidad de tu línea y las condiciones para tu operación.</p><a className={styles.textLink} href={`mailto:${voice24.support}`}>{voice24.support}</a></div><div className={shared.faqList}>{voiceFaqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></div></section>

      <section className={`${shared.finalCta} ${styles.finalCta}`} aria-labelledby="cta-title"><Divider /><div className={`${shared.container} ${styles.finalGrid}`}><div><p className={styles.darkEyebrow}>EL SIGUIENTE PASO ES TUYO</p><h2 id="cta-title">¿Qué debería pasar<br />cuando alguien<br /><span>llama a tu empresa?</span></h2><p>Empieza con tu número de ventas o soporte. Define quién responde, cómo se distribuye la llamada y desde dónde hace seguimiento tu equipo.</p><AccessLink section="cierre" /></div><div className={styles.finalArtwork} aria-hidden="true"><div className={styles.orbit} /><div className={styles.orbit} /><div className={styles.callCore}><PhoneCall /><strong>Voice<span>24</span></strong></div><span className={styles.salesChip}><Users />Ventas</span><span className={styles.supportChip}><Headphones />Soporte</span><span className={styles.crmChip}><Check />Bitrix24</span></div></div></section>
      <footer className={shared.productFooter}><div className={shared.container}><span className={shared.workflowSignature}><VoiceMark /><span>Una herramienta de <strong>WORKFLOW</strong></span></span><div className={styles.footerLinks}><Link href="/productos/aibot24">AIBot24</Link><Link href="/productos/wapp24">WApp24</Link><Link href="/">Volver a Workflow</Link></div></div></footer>
    </main>
  );
}
