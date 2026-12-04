import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Check, CheckCheck, ChevronDown, Clock3, Database, FileText, Globe2, Layers3, MessageCircle, MessagesSquare, QrCode, Send, ShieldCheck, SlidersHorizontal, Smartphone, Sparkles, Users } from "lucide-react";
import { MarketplaceLink, SectionHeading } from "@/components/products/ProductPrimitives";
import { ProductMockup } from "@/components/products/ProductMockup";
import { ProductGallery } from "@/components/products/ProductGallery";
import { WAppPricing } from "@/components/products/wapp24/WAppPricing";
import { wapp24, wappImages, wappSlides, wappFaqs } from "@/data/wapp24";
import shared from "@/components/products/ProductLanding.module.css";
import styles from "@/components/products/wapp24/WAppLanding.module.css";

export const metadata: Metadata = {
  title: wapp24.title,
  description: wapp24.description,
  alternates: { canonical: "/productos/wapp24" },
  openGraph: { title: wapp24.title, description: wapp24.description, url: "/productos/wapp24", locale: "es_ES", type: "website", images: [{ url: wappImages.connections.src, width: 2000, height: 906, alt: "WApp24: WhatsApp conectado a Bitrix24" }] },
  twitter: { card: "summary_large_image", title: wapp24.title, description: wapp24.description, images: [wappImages.connections.src] },
};

function WAppMark() {
  return <span className={styles.wordmark} aria-label="WApp24"><span>WApp</span><b>24</b></span>;
}

function Divider({ reverse = false }: { reverse?: boolean }) {
  return <svg className={`${shared.shapeDivider} ${reverse ? shared.shapeDividerReverse : ""}`} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C350 0 330 82 720 82H1440V100H0Z" fill="currentColor" /></svg>;
}

function InstallLink({ section }: { section: string }) {
  return <MarketplaceLink href={wapp24.marketplace} section={section} product="wapp24" />;
}

export default function WApp24Page() {
  return (
    <main className={`${shared.page} ${styles.page}`} id="wapp24">
      <nav className={`${shared.productNav} ${styles.nav}`} aria-label="Navegación de WApp24">
        <div className={shared.navBrand}>
          <a href="#wapp24" aria-label="WApp24, inicio de la página"><WAppMark /></a>
          <span className={shared.brandEndorsement}>UNA HERRAMIENTA DE<strong>WORKFLOW</strong></span>
        </div>
        <div className={shared.productNavLinks}><a href="#producto">El producto</a><a href="#conexiones">Conexiones</a><a href="#campanas">Campañas</a><a href="#planes">Planes</a></div>
        <InstallLink section="navegacion" />
      </nav>

      <section className={`${shared.hero} ${styles.hero}`} aria-labelledby="wapp-title">
        <div className={shared.container}>
          <div className={styles.heroGrid}>
            <div className={shared.heroCopy}>
              <p className={`${shared.eyebrow} ${styles.heroEyebrow}`}><span className={shared.labelLine} />WHATSAPP + BITRIX24, CONECTADOS</p>
              <h1 id="wapp-title">Tus clientes,<br />en WhatsApp.<br /><span>Tu equipo,<br />en Bitrix24.</span></h1>
              <p className={shared.heroLead}>Conecta tus líneas de ventas y soporte al Contact Center. <strong>Responde con el historial del cliente a mano</strong> y descubre dónde se acumula la espera.</p>
              <div className={shared.actions}><InstallLink section="hero" /><a className={`${shared.button} ${shared.buttonSecondary}`} href="#producto">Explorar la herramienta <ArrowDown size={17} aria-hidden="true" /></a></div>
              <p className={shared.heroPrice}>Pago mensual desde <strong>$50 USD por portal.</strong><br />Elige conexión QR o Meta Cloud API.</p>
            </div>
            <figure className={styles.heroVisual}>
              <div className={styles.connectionLabel}><span /><span>DEL WHATSAPP DE TU CLIENTE A TU CRM</span></div>
              <div className={styles.heroOrbit} aria-hidden="true"><MessageCircle /><span /><Database /></div>
              <ProductMockup {...wappImages.connections} productName="WApp24" label="Conexiones" alt="Panel de WApp24 para conectar líneas de WhatsApp por QR o Meta Cloud API a Bitrix24." priority laptop />
              <div className={styles.connectionRoutes}>
                <span><Globe2 aria-hidden="true" /><span><strong>Meta Cloud API</strong>Conexión oficial</span></span>
                <span><QrCode aria-hidden="true" /><span><strong>WhatsApp QR</strong>Vincula desde tu móvil</span></span>
              </div>
              <figcaption>Una vista para tus conexiones. El contexto, en Bitrix24.</figcaption>
            </figure>
          </div>
          <div className={`${shared.heroTrust} ${styles.trust}`}>
            <span><MessagesSquare size={20} aria-hidden="true" /><span>Atención desde <strong>Contact Center</strong></span></span>
            <span><Layers3 size={20} aria-hidden="true" /><span>Varias líneas. <strong>Un mismo portal.</strong></span></span>
            <span><ShieldCheck size={20} aria-hidden="true" /><span>Disponible en <strong>Bitrix24 Marketplace</strong></span></span>
          </div>
        </div>
        <Divider />
      </section>

      <section className={`${shared.section} ${shared.gallerySection}`} id="producto" aria-labelledby="gallery-title">
        <div className={shared.container}>
          <div className={shared.headingRow}>
            <SectionHeading eyebrow="WAPP24, POR DENTRO" title="Tu operación de WhatsApp, a la vista." id="gallery-title" />
            <p>Conexiones, campañas y métricas. Explora las pantallas y amplía cada captura para ver los detalles.</p>
          </div>
          <ProductGallery slides={wappSlides} productName="WApp24" compact />
          <p className={shared.sourceNote}>Vistas del producto con datos ilustrativos y nombres de ejemplo.</p>
        </div>
      </section>

      <section className={`${shared.section} ${styles.contextSection}`} aria-labelledby="context-title">
        <div className={shared.container}>
          <div className={styles.contextGrid}>
            <div>
              <SectionHeading eyebrow="LA CONVERSACIÓN CONTINÚA" title="El contexto también." id="context-title">Retoma la conversación donde la dejó tu compañero. Tu cliente no tiene que volver a empezar.</SectionHeading>
              <ol className={styles.contextSteps}>
                <li><span>01</span><div><h3>El cliente escribe por WhatsApp</h3><p>La consulta llega al canal de Bitrix24 asociado a tu línea de ventas o soporte.</p></div></li>
                <li><span>02</span><div><h3>Tu equipo responde con contexto</h3><p>Atiende desde el Contact Center, con conversaciones y archivos vinculados al CRM según la configuración del portal.</p></div></li>
                <li><span>03</span><div><h3>Tú ves cómo se está atendiendo</h3><p>Filtra por línea, asesor o periodo para revisar tiempos de respuesta y conversaciones pendientes.</p></div></li>
              </ol>
            </div>
            <div className={styles.contextVisual}>
              <div className={styles.chatExample}>
                <div className={styles.chatHeader}><span><MessageCircle size={22} aria-hidden="true" /></span><div><strong>Línea de ventas</strong><small>WhatsApp · Contact Center</small></div><span className={styles.exampleLabel}>EJEMPLO</span></div>
                <p className={styles.incoming}>Hola, ¿podemos retomar la cotización que me enviaron ayer?<small>Cliente · 10:24</small></p>
                <p className={styles.outgoing}>¡Claro! Tengo aquí tu solicitud. Revisemos los detalles juntos.<small>Asesora · 10:25 <CheckCheck size={15} aria-hidden="true" /></small></p>
                <div className={styles.file}><FileText aria-hidden="true" /><div><strong>Cotización comercial.pdf</strong><span>Disponible en el historial</span></div></div>
              </div>
              <div className={styles.contextBridge} aria-hidden="true"><span /><ArrowDown size={18} /><span /></div>
              <div className={styles.crmContext}><Database size={26} aria-hidden="true" /><div><span>BITRIX24 CRM</span><strong>La oportunidad sigue su curso.</strong><p>Cliente · Historial · Archivos · Responsable</p></div><Check size={21} aria-hidden="true" /></div>
              <p className={styles.exampleCaption}>Recorrido ilustrativo de una conversación atendida por tu equipo.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={shared.section} id="conexiones" aria-labelledby="connections-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow="ELIGE CÓMO CONECTAR" title="Dos caminos. Tu mismo equipo." id="connections-title" /><p>¿QR o Meta API? Elige según tu forma de atender y el tipo de mensajes que necesitas enviar.</p></div>
          <div className={styles.modeGrid}>
            <article className={`${styles.mode} ${styles.qrMode}`}>
              <div className={styles.modeTop}><span className={styles.modeIcon}><QrCode size={30} aria-hidden="true" /></span><span>VINCULA TU NÚMERO</span><span className={styles.modeIndex}>01</span></div>
              <h3>Empieza con<br />WhatsApp QR.</h3><p>Conecta el número que ya usas escaneando un código desde tu teléfono. Lleva la atención diaria al Contact Center.</p>
              <div className={styles.modeFlow} aria-hidden="true"><Smartphone /><span>Escanea</span><ArrowRight /><Database /><span>Atiende</span></div>
              <ul><li><Check aria-hidden="true" />Conexión desde WhatsApp en tu móvil.</li><li><Check aria-hidden="true" />Mensajes, notas de voz, imágenes y documentos.</li><li><Check aria-hidden="true" />Sincronización con Bitrix24.</li></ul>
              <a href="#planes">Ver plan QR <ArrowUpRight size={18} aria-hidden="true" /></a>
            </article>
            <article className={`${styles.mode} ${styles.metaMode}`}>
              <div className={styles.modeTop}><span className={styles.modeIcon}><Globe2 size={30} aria-hidden="true" /></span><span>CONEXIÓN OFICIAL</span><span className={styles.modeIndex}>02</span></div>
              <h3>Abre el camino<br />con Meta Cloud API.</h3><p>Conecta WhatsApp con la API oficial de Meta. Trabaja con plantillas aprobadas para notificaciones y campañas.</p>
              <div className={styles.modeFlow} aria-hidden="true"><FileText /><span>Plantilla</span><ArrowRight /><Send /><span>Campaña</span></div>
              <ul><li><Check aria-hidden="true" />Integración oficial Meta Cloud API (WABA).</li><li><Check aria-hidden="true" />Campañas segmentadas con datos de tu CRM.</li><li><Check aria-hidden="true" />Seguimiento de entregas y lecturas.</li></ul>
              <a href="#planes">Ver plan Meta API <ArrowUpRight size={18} aria-hidden="true" /></a>
            </article>
          </div>
          <div className={styles.sharedCapabilities}><strong>EN AMBAS MODALIDADES</strong><span><Layers3 size={18} aria-hidden="true" />Varias líneas por portal</span><span><Users size={18} aria-hidden="true" />Contact Center + CRM</span><span><SlidersHorizontal size={18} aria-hidden="true" />Automatizaciones de Bitrix24</span></div>
        </div>
      </section>

      <section className={`${shared.section} ${styles.campaignSection}`} id="campanas" aria-labelledby="campaign-title">
        <div className={shared.container}>
          <div className={styles.campaignGrid}>
            <div className={styles.campaignCopy}>
              <p className={styles.darkEyebrow}><Send size={17} aria-hidden="true" />CAMPAÑAS · META CLOUD API</p>
              <h2 id="campaign-title">El siguiente mensaje,<br /><span>para el cliente indicado.</span></h2>
              <p>Retoma el contacto con quienes ya recibieron una cotización. Selecciona una línea Meta, elige una plantilla aprobada y construye la audiencia con los datos de tu CRM.</p>
              <div className={styles.audienceExample}><span>EJEMPLO DE AUDIENCIA</span><strong><Layers3 size={18} aria-hidden="true" />Ventas <ArrowRight size={16} aria-hidden="true" />Cotización enviada</strong></div>
              <InstallLink section="campanas" />
            </div>
            <figure className={styles.campaignVisual}>
              <ProductMockup {...wappImages.builder} productName="WApp24" label="Crear campaña" alt="Editor WApp24 con plantilla aprobada y vista previa de un seguimiento comercial de Empresa Demo." />
              <figcaption>Prepara el contenido y revisa el mensaje que recibirá tu cliente.</figcaption>
            </figure>
          </div>
          <div className={styles.campaignDetails}>
            <article><SlidersHorizontal aria-hidden="true" /><h3>Una audiencia bien definida</h3><p>Filtra por embudo, etapa y campos personalizados. Reutiliza segmentos o importa contactos desde CSV y Excel.</p></article>
            <article><Clock3 aria-hidden="true" /><h3>En el horario que decides</h3><p>Programa el inicio y las franjas de envío. Pausa al llegar al corte y continúa en la siguiente ventana.</p></article>
            <article><BarChart3 aria-hidden="true" /><h3>Del envío al resultado</h3><p>Consulta el progreso, las entregas y las lecturas; cuando corresponda, también respuestas y clics en botones. Exporta el reporte.</p></article>
          </div>
          <p className={styles.campaignNote}>Antes de programar, revisa duplicados y exclusiones. Envía a contactos que aceptaron recibir ese tipo de mensaje.</p>
        </div>
        <Divider reverse />
      </section>

      <section className={`${shared.section} ${styles.metricsSection}`} id="metricas" aria-labelledby="metrics-title">
        <div className={`${shared.container} ${styles.metricsGrid}`}>
          <div className={styles.metricsCopy}>
            <SectionHeading eyebrow="MÉTRICAS QUE AYUDAN A DECIDIR" title="¿Cuánto espera un cliente para que lo atiendan?" id="metrics-title">Mira más allá del volumen de mensajes. Detecta dónde se acumula la atención y compara el desempeño de tus líneas y asesores.</SectionHeading>
            <div className={styles.metricPoints}>
              <div><Clock3 aria-hidden="true" /><div><h3>Tiempo para responder</h3><p>Compara la primera respuesta y el tiempo medio por asesor, línea o periodo.</p></div></div>
              <div><Users aria-hidden="true" /><div><h3>Carga y horas de atención</h3><p>Revisa chats sin asignar, actividad por hora y carga del equipo para organizar la atención.</p></div></div>
              <div><Database aria-hidden="true" /><div><h3>La conversación y el CRM</h3><p>Consulta leads, negociaciones y conversiones. Exporta a Excel para continuar el análisis.</p></div></div>
            </div>
            <div className={styles.analystNote}><Sparkles size={22} aria-hidden="true" /><div><h3>Ahora también puedes preguntarle a tus datos.</h3><p>El asistente explica tus KPIs en lenguaje natural, compara periodos y genera gráficos y tablas interactivas.</p></div></div>
          </div>
          <figure className={styles.analystVisual}>
            <span className={styles.analystLabel}><Sparkles size={16} aria-hidden="true" />ASISTENTE DE MÉTRICAS</span>
            <img {...wappImages.analyst} alt="Asistente de métricas WApp24: consultas sobre entrega, lectura, horas pico, asesores y conversiones del CRM." loading="lazy" decoding="async" />
            <figcaption>Preguntas claras. Indicadores de tu operación.</figcaption>
          </figure>
        </div>
      </section>

      <section className={`${shared.section} ${styles.pricingSection}`} id="planes" aria-labelledby="pricing-title">
        <div className={shared.container}>
          <SectionHeading eyebrow="PLANES POR PORTAL" title="Un plan para tu portal. Espacio para tus líneas." id="pricing-title" centered>El precio de la modalidad elegida no aumenta por la cantidad de líneas conectadas.</SectionHeading>
          <WAppPricing marketplace={wapp24.marketplace} />
        </div>
      </section>

      <section className={`${shared.section} ${shared.installSection}`} id="instalacion" aria-labelledby="install-title">
        <div className={shared.container}>
          <div className={shared.headingRow}><SectionHeading eyebrow="DE LA INSTALACIÓN A LA ATENCIÓN" title="Conecta. Configura. Conversa." id="install-title" /><InstallLink section="instalacion" /></div>
          <ol className={shared.installSteps}>
            <li><span>01</span><h3>Instala en tu portal</h3><p>Abre WApp24 en el Marketplace de Bitrix24. Necesitarás permisos de administrador.</p></li>
            <li><span>02</span><h3>Elige tu conexión</h3><p>En Conexiones, crea una línea QR o Meta API y sigue las indicaciones de la modalidad.</p></li>
            <li><span>03</span><h3>Asigna la atención</h3><p>Asocia la línea a un canal y configura quién responde en el Contact Center.</p></li>
            <li><span>04</span><h3>Sincroniza tu operación</h3><p>Revisa el estado de los widgets y robots de automatización. Sincronízalos cuando la app lo indique.</p></li>
          </ol>
        </div>
      </section>

      <section className={`${shared.section} ${shared.faqSection}`} aria-labelledby="faq-title">
        <div className={`${shared.container} ${shared.faqGrid}`}>
          <div><SectionHeading eyebrow="ANTES DE CONECTAR" title="Resolvamos tus preguntas." id="faq-title" /><p className={styles.helpText}>Te ayudamos a elegir la modalidad y a preparar tu portal.</p><a className={shared.inlineLink} href={`mailto:${wapp24.support}`}>{wapp24.support}</a></div>
          <div className={shared.faqList}>{wappFaqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="cta-title">
        <div className={`${shared.container} ${styles.finalGrid}`}>
          <div><p className={styles.darkEyebrow}>TU PRÓXIMA CONVERSACIÓN EMPIEZA AQUÍ</p><h2 id="cta-title">Que llegue al<br /><span>equipo correcto.</span></h2><p>Instala WApp24, conecta tu número y lleva la conversación al CRM donde trabaja tu equipo.</p><InstallLink section="cierre" /></div>
          <div className={styles.finalArtwork} aria-hidden="true"><div className={styles.signalRing} /><div className={styles.signalRing} /><div className={styles.signalRing} /><span className={styles.finalChat}><MessageCircle /></span><span className={styles.finalLink}><ArrowRight /></span><div className={styles.finalCrm}><Database /><strong>Bitrix24</strong><span>Cliente. Contexto. Equipo.</span></div><span className={styles.finalChip}><CheckCheck size={16} />Todo en su lugar.</span></div>
        </div>
      </section>
      <footer className={shared.productFooter}><div className={shared.container}><span className={shared.workflowSignature}><WAppMark /><span>Una herramienta de <strong>WORKFLOW</strong></span></span><Link href="/productos/aibot24">Conoce AIBot24 <ArrowUpRight size={15} aria-hidden="true" /></Link><Link href="/">Volver a Workflow <ArrowUpRight size={15} aria-hidden="true" /></Link></div></footer>
    </main>
  );
}
