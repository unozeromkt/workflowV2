import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowUpRight, BookOpen, CalendarDays, Check, ChevronDown, Clock3, Database, Layers3, MessagesSquare, Plus, ShieldCheck, SlidersHorizontal, Users, Zap } from "lucide-react";
import { AgentWalkthrough } from "@/components/products/AgentWalkthrough";
import { ProductGallery } from "@/components/products/ProductGallery";
import { VoiceCapabilities, MetricsCapabilities } from "@/components/products/ProductCapabilities";
import { ProductMockup } from "@/components/products/ProductMockup";
import { HeroVideo } from "@/components/products/HeroVideo";
import { UseCaseCards } from "@/components/products/UseCaseCards";
import { ConversationArtwork, ProductNetworkArtwork } from "@/components/products/ProductArtwork";
import { MarketplaceLink, ProductMark, SectionHeading } from "@/components/products/ProductPrimitives";
import { aibot24, faqs, productImages, productSlides } from "@/data/aibot24";
import styles from "@/components/products/ProductLanding.module.css";

export const metadata: Metadata = {
  title: aibot24.title,
  description: aibot24.description,
  alternates: { canonical: "/productos/aibot24" },
  openGraph: { title: aibot24.title, description: aibot24.description, url: "/productos/aibot24", locale: "es_ES", type: "website", images: [{ url: productImages.hub.src, width: productImages.hub.width, height: productImages.hub.height, alt: "Agentes de voz y chat en AIBot24 para Bitrix24" }] },
  twitter: { card: "summary_large_image", title: aibot24.title, description: aibot24.description, images: [productImages.hub.src] },
};

function ShapeDivider({ reverse = false }: { reverse?: boolean }) {
  return <svg className={`${styles.shapeDivider} ${reverse ? styles.shapeDividerReverse : ""}`} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C350 0 330 82 720 82H1440V100H0Z" fill="currentColor" /></svg>;
}

export default function AIBot24Page() {
  return (
    <main className={styles.page} id="aibot24">
      <nav className={styles.productNav} aria-label="Navegación de AIBot24">
        <div className={styles.navBrand}>
          <a href="#aibot24" aria-label="AIBot24, inicio de la página"><ProductMark /></a>
          <span className={styles.brandEndorsement}>UNA HERRAMIENTA DE<strong>WORKFLOW</strong></span>
        </div>
        <div className={styles.productNavLinks}><a href="#producto">El producto</a><a href="#comunicacion">Voz y chat</a><a href="#analista">Analista IA</a><a href="#planes">Planes</a></div>
        <MarketplaceLink href={aibot24.marketplace} section="navegacion" />
      </nav>

      <section className={styles.hero} aria-labelledby="aibot-title">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><span className={styles.labelLine} />INTELIGENCIA ARTIFICIAL PARA BITRIX24</p>
              <h1 id="aibot-title">Tu próximo<br />agente comercial<br /><span>trabaja 24/7.</span></h1>
              <p className={styles.heroLead}>Atiende por voz y chat. Identifica oportunidades. Agenda reuniones. <strong>Todo conectado con tu Bitrix24.</strong></p>
              <div className={styles.actions}>
                <MarketplaceLink href={aibot24.marketplace} section="hero" />
                <a className={`${styles.button} ${styles.buttonSecondary}`} href="#producto">Explorar la herramienta</a>
              </div>
              <p className={styles.heroPrice}>Desde <strong>$40 USD / mes.</strong><br />Agentes de voz y telefonía se cobran aparte.</p>
            </div>
            <figure className={styles.heroProduct} id="como-funciona">
              <p className={styles.heroVideoLabel}>DESCUBRE AIBOT24 EN ACCIÓN</p>
              <HeroVideo src={aibot24.video.src} poster={aibot24.video.poster} />
              <figcaption>De la primera conversación al siguiente paso comercial.</figcaption>
            </figure>
          </div>
          <div className={styles.heroTrust}>
            <span><Clock3 size={20} aria-hidden="true" /><span>Atención <strong>24/7</strong></span></span>
            <span><Database size={20} aria-hidden="true" /><span>Integración con <strong>Bitrix24 CRM</strong></span></span>
            <span><ShieldCheck size={20} aria-hidden="true" /><span>Disponible en <strong>Bitrix24 Marketplace</strong></span></span>
          </div>
        </div>
        <ShapeDivider />
      </section>

      <section className={`${styles.section} ${styles.gallerySection}`} id="producto" aria-labelledby="gallery-title">
        <div className={styles.container}>
          <div className={styles.headingRow}>
            <SectionHeading eyebrow="AIBOT24, POR DENTRO" title="Así se ve una operación más inteligente." id="gallery-title" />
            <p>Voz, chat, seguimiento y métricas. Explora la nueva interfaz y las herramientas que conectan toda tu operación.</p>
          </div>
          <ProductGallery slides={productSlides} />
          <p className={styles.sourceNote}>Capturas de AIBot24 con datos de ejemplo.</p>
        </div>
      </section>

      <section className={styles.statementSection} id="cada-conversacion" aria-labelledby="problem-title">
        <div className={styles.container}>
          <div className={`${styles.statementPanel} ${styles.statementGrid}`}>
            <div className={styles.statementCopy}>
              <p className={styles.eyebrow}>CADA CONVERSACIÓN IMPORTA</p>
              <h2 id="problem-title">Tus clientes no esperan.<br /><span>Tu atención, a su ritmo.</span></h2>
              <p>Atiende las consultas que llegan fuera de horario y conecta la primera conversación con el siguiente paso comercial.</p>
              <MarketplaceLink href={aibot24.marketplace} section="cada-conversacion">Activa AIBot24 <ArrowUpRight size={19} aria-hidden="true" /></MarketplaceLink>
            </div>
            <div className={styles.statementArtwork}><ConversationArtwork /></div>
          </div>
        </div>
      </section>

      <VoiceCapabilities />

      <section className={`${styles.section} ${styles.featuresSection}`} id="funcionalidades" aria-labelledby="features-title">
        <div className={styles.container}>
          <SectionHeading eyebrow="MUCHO MÁS QUE RESPONDER" title="Tu forma de vender. Su forma de trabajar." id="features-title" />
          <article className={styles.featureStory}>
            <div className={styles.storyVisual}>
              <ProductMockup {...productImages.workspace} alt="Editor real de instrucciones y comportamiento del agente AIBot24." label="Instrucciones del agente" laptop />
              <div className={styles.visualAnnotation}><BookOpen size={20} aria-hidden="true" /><span>El conocimiento de tu empresa,<br /><strong>en cada conversación.</strong></span></div>
            </div>
            <div className={styles.storyCopy}>
              <span className={styles.storyCategory}>CONOCIMIENTO + CRITERIO</span>
              <h3>No empieza de cero.<br />Empieza con tu negocio.</h3>
              <p>Define su identidad, instrucciones y criterios de atención. Dale el contexto que necesita para responder con la información de tu empresa.</p>
              <ul className={styles.checkList}><li><Check aria-hidden="true" />Base de conocimiento con tus documentos y web.</li><li><Check aria-hidden="true" />Preguntas para identificar necesidades y presupuesto.</li><li><Check aria-hidden="true" />Derivación a personas cuando hace falta.</li></ul>
              <div className={styles.fileTypes}><span>PDF</span><span>Word</span><span>Excel</span><span>Web</span></div>
            </div>
          </article>
          <article className={`${styles.featureStory} ${styles.storyReverse}`}>
            <div className={styles.storyCopy}>
              <span className={styles.storyCategory}>CONVERSACIONES + INFORMACIÓN</span>
              <h3>Lo que pasa en el chat<br />no se queda en el chat.</h3>
              <p>Conecta la información comercial con Bitrix24. Reduce el registro manual y ayuda a tu equipo a continuar cada oportunidad con contexto.</p>
              <ul className={styles.checkList}><li><Check aria-hidden="true" />Datos comerciales vinculados al CRM.</li><li><Check aria-hidden="true" />Conversaciones clasificadas con etiquetas.</li><li><Check aria-hidden="true" />Acceso al chat y al CRM para continuar la atención.</li></ul>
            </div>
            <div className={`${styles.storyVisual} ${styles.insightVisual}`}>
              <ProductMockup {...productImages.monitor} alt="Monitor de AIBot24 con conversaciones y accesos al chat y al CRM, con datos de ejemplo." label="Monitor de conversaciones" />
              <div className={styles.visualAnnotation}><Activity size={20} aria-hidden="true" /><span>Más contexto.<br /><strong>Mejores conversaciones.</strong></span></div>
            </div>
          </article>
        </div>
      </section>

      <MetricsCapabilities />

      <section className={`${styles.section} ${styles.journeySection}`} id="recorrido" aria-labelledby="journey-title">
        <div className={styles.container}>
          <div className={styles.headingRow}><SectionHeading eyebrow="DE LA CONVERSACIÓN A LA ACCIÓN" title="Un agente que también da el siguiente paso." id="journey-title" /><p>Explora cómo AIBot24 puede acompañar una oportunidad desde el primer mensaje hasta tu equipo comercial.</p></div>
          <AgentWalkthrough />
        </div>
      </section>

      <section className={`${styles.section} ${styles.integrationsSection}`} aria-labelledby="integrations-title">
        <div className={`${styles.container} ${styles.integrationsGrid}`}>
          <div>
            <SectionHeading eyebrow="EL CRM QUE YA UTILIZAS" title="Tu ecosistema. Ahora con un agente de IA." id="integrations-title">AIBot24 trabaja dentro de Bitrix24 y conecta la atención con tu operación comercial.</SectionHeading>
            <ul className={styles.integrationList}>
              <li><Database aria-hidden="true" /><div><strong>Bitrix24 CRM</strong><span>Información comercial conectada.</span></div></li>
              <li><MessagesSquare aria-hidden="true" /><div><strong>Canales Abiertos</strong><span>Atención desde los canales habilitados en tu portal.</span></div></li>
              <li><CalendarDays aria-hidden="true" /><div><strong>Agenda conectada</strong><span>Bitrix24 y Google Calendar, según tu configuración.</span></div></li>
            </ul>
            <p className={styles.integrationNote}>Los canales dependen de tus conectores. Los calendarios requieren conexión y autorización.</p>
          </div>
          <figure className={styles.integrationVisual}>
            <div className={styles.integrationBrands}><ProductMark compact /><Plus size={24} aria-hidden="true" /><span>Bitrix24<Clock3 size={20} aria-hidden="true" /></span></div>
            <ProductMockup {...productImages.followup} alt="Reglas de seguimiento de AIBot24 conectadas al embudo de Bitrix24." label="Seguimiento conectado al CRM" />
            <figcaption>Configura el siguiente contacto desde tu embudo comercial.</figcaption>
          </figure>
        </div>
        <ShapeDivider reverse />
      </section>

      <section className={`${styles.section} ${styles.casesSection}`} id="operaciones" aria-labelledby="cases-title">
        <div className={styles.container}>
          <div className={styles.headingRow}>
            <SectionHeading eyebrow="DISEÑADO PARA TU OPERACIÓN" title="Distintos negocios. Conversaciones que avanzan." id="cases-title" />
            <p>Desde una consulta administrativa hasta una reunión con un asesor. Un agente que se adapta a tu forma de trabajar.</p>
          </div>
          <UseCaseCards />
          <p className={styles.mutedNote}>Ejemplos de aplicación. No representan clientes ni casos de éxito.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.pricingSection}`} id="planes" aria-labelledby="pricing-title">
        <div className={styles.container}>
          <SectionHeading eyebrow="ELIGE TU PUNTO DE PARTIDA" title="Empieza con un agente. Crece a tu ritmo." centered id="pricing-title">Dos opciones para acompañar la operación de tu negocio.</SectionHeading>
          <div className={styles.pricingGrid}>
            {[{ agents: 1, price: 40, title: "Una función. Todo el foco.", description: "Un agente dedicado a una función principal de tu negocio.", items: ["Un agente de IA activo", "Cualificación y reserva de reuniones", "Conexión con Bitrix24 CRM"] }, { agents: 2, price: 70, title: "Dos agentes. Más alcance.", description: "Para ventas y soporte, o dos líneas de negocio.", items: ["Dos agentes de IA independientes", "Operación simultánea", "Configuración propia para cada agente"] }].map(({ agents, price, title, description, items }) => (
              <article className={styles.priceCard} key={agents}>
                <div className={styles.planLabel}><Users size={21} aria-hidden="true" /><span>{agents} {agents === 1 ? "AGENTE DE IA" : "AGENTES DE IA"}</span></div>
                <h3>{title}</h3><p>{description}</p>
                <div className={styles.price}><strong>${price}</strong><span>USD / mes<small>Precio base</small></span></div>
                <ul>{items.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
                <MarketplaceLink href={aibot24.marketplace} section={`plan-${agents}`} secondary={agents === 1} />
              </article>
            ))}
          </div>
          <p className={styles.pricingNote}>Precios base publicados en el Marketplace. Los agentes de voz y la telefonía se cobran aparte. Consulta las condiciones y tarifas según tu configuración.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.installSection}`} aria-labelledby="install-title">
        <div className={styles.container}>
          <div className={styles.headingRow}><SectionHeading eyebrow="EMPIEZA EN BITRIX24" title="De la instalación a tu primer agente." id="install-title" /><MarketplaceLink href={aibot24.marketplace} section="instalacion" /></div>
          <ol className={styles.installSteps}>{[{ icon: Layers3, title: "Abre el Marketplace", text: "Accede a la ficha oficial de AIBot24 desde tu cuenta de Bitrix24." }, { icon: Check, title: "Instala y autoriza", text: "Revisa y concede los permisos que solicita la aplicación." }, { icon: SlidersHorizontal, title: "Configura tu agente", text: "Define su identidad, instrucciones y base de conocimiento." }, { icon: Zap, title: "Conecta tu atención", text: "Configura los Canales Abiertos y las integraciones de tu equipo." }].map(({ icon: Icon, title, text }) => <li key={title}><span><Icon size={24} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.faqSection}`} id="preguntas" aria-labelledby="faq-title">
        <div className={`${styles.container} ${styles.faqGrid}`}>
          <div><SectionHeading eyebrow="ANTES DE EMPEZAR" title="Resolvamos tus dudas." id="faq-title" /><p className={styles.sectionLead}>¿Necesitas acompañamiento?<br /><Link className={styles.inlineLink} href="/contacto">Hablemos en Workflow.</Link></p></div>
          <div className={styles.faqList}>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}<details><summary>¿Cómo obtengo soporte?<ChevronDown size={20} aria-hidden="true" /></summary><p>Contacta con Workflow en <a href="mailto:info@weareworkflow.com">info@weareworkflow.com</a> o por <a href="https://wa.me/573005243896" target="_blank" rel="noopener noreferrer">WhatsApp al +57 300 524 38 96</a>.</p></details></div>
        </div>
      </section>

      <section className={styles.finalCta} id="empieza" aria-labelledby="final-title">
        <ShapeDivider />
        <div className={`${styles.container} ${styles.finalGrid}`}>
          <div>
            <p className={styles.eyebrow}>EL SIGUIENTE PASO ES TUYO</p>
            <h2 id="final-title">Tu próxima venta<br /><span>empieza con una conversación.</span></h2>
            <p>Tu equipo pone el talento. AIBot24 le da más tiempo para convertir oportunidades en relaciones.</p>
            <MarketplaceLink href={aibot24.marketplace} section="final">Instalar en Bitrix24 <ArrowUpRight size={20} aria-hidden="true" /></MarketplaceLink>
            <p className={styles.finalNote}>Desde $40 USD / mes · Voz y telefonía se cobran aparte</p>
          </div>
          <div className={styles.finalArtwork}><ProductNetworkArtwork /></div>
        </div>
      </section>
      <footer className={styles.productFooter}><div className={styles.container}><Link href="/" className={styles.workflowSignature}><img src="/workflow-mark.webp" alt="" width="36" height="36" /><span>Desarrollado por <strong>WORKFLOW</strong></span></Link><span>AIBot24 · Agentes de IA para Bitrix24</span><a href="mailto:info@weareworkflow.com">Contactar a soporte</a></div></footer>
    </main>
  );
}
