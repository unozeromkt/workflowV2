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
import { getAIBot24, getAIBotFaqs, productImages, getProductSlides } from "@/data/aibot24";
import styles from "@/components/products/ProductLanding.module.css";
import { translator, localizedPath, languageAlternates, alternateLocale, openGraphLocale, type Locale } from "@/data/locale";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const pagePath = "/productos/aibot24";

export function getMetadata(locale: Locale): Metadata {
  const t = translator(locale);
  const aibot24 = getAIBot24(locale);
  return {
    title: aibot24.title,
    description: aibot24.description,
    alternates: languageAlternates(locale, pagePath),
    openGraph: { title: aibot24.title, description: aibot24.description, url: localizedPath(locale, pagePath), locale: openGraphLocale(locale), alternateLocale: [openGraphLocale(alternateLocale[locale])], type: "website", images: [{ url: productImages.hub.src, width: productImages.hub.width, height: productImages.hub.height, alt: t("Agentes de voz y chat en AIBot24 para Bitrix24", "AIBot24 voice and chat agents for Bitrix24") }] },
    twitter: { card: "summary_large_image", title: aibot24.title, description: aibot24.description, images: [productImages.hub.src] },
  };
}

function ShapeDivider({ reverse = false }: { reverse?: boolean }) {
  return <svg className={`${styles.shapeDivider} ${reverse ? styles.shapeDividerReverse : ""}`} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C350 0 330 82 720 82H1440V100H0Z" fill="currentColor" /></svg>;
}

export function AIBot24Page({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const aibot24 = getAIBot24(locale);
  return (
    <main className={styles.page} id="aibot24">
      <nav className={styles.productNav} aria-label={t("Navegación de AIBot24", "AIBot24 navigation")}>
        <div className={styles.navBrand}>
          <a href="#aibot24" aria-label={t("AIBot24, inicio de la página", "AIBot24, top of page")}><ProductMark /></a>
          <span className={styles.brandEndorsement}>{t("UNA HERRAMIENTA DE", "BUILT BY")}<strong>WORKFLOW</strong></span>
        </div>
        <div className={styles.productNavLinks}><a href="#producto">{t("El producto", "Product")}</a><a href="#comunicacion">{t("Voz y chat", "Voice and chat")}</a><a href="#analista">{t("Analista IA", "AI analyst")}</a><a href="#planes">{t("Planes", "Plans")}</a></div>
        <MarketplaceLink locale={locale} href={aibot24.marketplace} section="navegacion" />
        <LanguageSwitcher locale={locale} path={pagePath} />
      </nav>

      <section className={styles.hero} aria-labelledby="aibot-title">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><span className={styles.labelLine} />{t("INTELIGENCIA ARTIFICIAL PARA BITRIX24", "ARTIFICIAL INTELLIGENCE FOR BITRIX24")}</p>
              <h1 id="aibot-title">{t("Tu próximo", "Your next")}<br />{t("agente comercial", "sales agent")}<br /><span>{t("trabaja 24/7.", "works 24/7.")}</span></h1>
              <p className={styles.heroLead}>{t("Atiende por voz y chat. Identifica oportunidades. Agenda reuniones. ", "Answer by voice and chat. Identify opportunities. Book meetings. ")}<strong>{t("Todo conectado con tu Bitrix24.", "All connected to Bitrix24.")}</strong></p>
              <div className={styles.actions}>
                <MarketplaceLink locale={locale} href={aibot24.marketplace} section="hero" />
                <a className={`${styles.button} ${styles.buttonSecondary}`} href="#producto">{t("Explorar la herramienta", "Explore the product")}</a>
              </div>
              <p className={styles.heroPrice}>{t("Desde ", "From ")}<strong>{t("$40 USD / mes.", "$40 USD / month.")}</strong><br />{t("Agentes de voz y telefonía se cobran aparte.", "Voice agents and telephony are billed separately.")}</p>
            </div>
            <figure className={styles.heroProduct} id="como-funciona">
              <p className={styles.heroVideoLabel}>{t("DESCUBRE AIBOT24 EN ACCIÓN", "SEE AIBOT24 IN ACTION")}</p>
              <HeroVideo locale={locale} {...aibot24.video} />
              <figcaption>{t("De la primera conversación al siguiente paso comercial.", "From the first conversation to the next step in your sales process.")}</figcaption>
            </figure>
          </div>
          <div className={styles.heroTrust}>
            <span><Clock3 size={20} aria-hidden="true" /><span>{t("Atención ", "Available ")}<strong>24/7</strong></span></span>
            <span><Database size={20} aria-hidden="true" /><span>{t("Integración con ", "Integrated with ")}<strong>Bitrix24 CRM</strong></span></span>
            <span><ShieldCheck size={20} aria-hidden="true" /><span>{t("Disponible en ", "Available on ")}<strong>Bitrix24 Marketplace</strong></span></span>
          </div>
        </div>
        <ShapeDivider />
      </section>

      <section className={`${styles.section} ${styles.gallerySection}`} id="producto" aria-labelledby="gallery-title">
        <div className={styles.container}>
          <div className={styles.headingRow}>
            <SectionHeading eyebrow={t("AIBOT24, POR DENTRO", "INSIDE AIBOT24")} title={t("Así se ve una operación más inteligente.", "See what a smarter operation looks like.")} id="gallery-title" />
            <p>{t("Voz, chat, seguimiento y métricas. Explora la nueva interfaz y las herramientas que conectan toda tu operación.", "Voice, chat, follow-up and metrics. Explore the interface and tools that connect your entire operation.")}</p>
          </div>
          <ProductGallery locale={locale} slides={getProductSlides(locale)} />
          <p className={styles.sourceNote}>{t("Capturas de AIBot24 con datos de ejemplo.", "AIBot24 screenshots with sample data.")}</p>
        </div>
      </section>

      <section className={styles.statementSection} id="cada-conversacion" aria-labelledby="problem-title">
        <div className={styles.container}>
          <div className={`${styles.statementPanel} ${styles.statementGrid}`}>
            <div className={styles.statementCopy}>
              <p className={styles.eyebrow}>{t("CADA CONVERSACIÓN IMPORTA", "EVERY CONVERSATION MATTERS")}</p>
              <h2 id="problem-title">{t("Tus clientes no esperan.", "Customers reach out at any hour.")}<br /><span>{t("Tu atención, a su ritmo.", "Be there when they do.")}</span></h2>
              <p>{t("Atiende las consultas que llegan fuera de horario y conecta la primera conversación con el siguiente paso comercial.", "Answer after-hours inquiries and connect the first conversation to the next step in your sales process.")}</p>
              <MarketplaceLink locale={locale} href={aibot24.marketplace} section="cada-conversacion">{t("Activa AIBot24 ", "Activate AIBot24 ")}<ArrowUpRight size={19} aria-hidden="true" /></MarketplaceLink>
            </div>
            <div className={styles.statementArtwork}><ConversationArtwork locale={locale} /></div>
          </div>
        </div>
      </section>

      <VoiceCapabilities locale={locale} />

      <section className={`${styles.section} ${styles.featuresSection}`} id="funcionalidades" aria-labelledby="features-title">
        <div className={styles.container}>
          <SectionHeading eyebrow={t("MUCHO MÁS QUE RESPONDER", "MORE THAN ANSWERING QUESTIONS")} title={t("Tu forma de vender. Su forma de trabajar.", "An agent that works the way you sell.")} id="features-title" />
          <article className={styles.featureStory}>
            <div className={styles.storyVisual}>
              <ProductMockup {...productImages.workspace} alt={t("Editor real de instrucciones y comportamiento del agente AIBot24.", "AIBot24 editor for agent instructions and behavior.")} label={t("Instrucciones del agente", "Agent instructions")} laptop />
              <div className={styles.visualAnnotation}><BookOpen size={20} aria-hidden="true" /><span>{t("El conocimiento de tu empresa,", "Your company's knowledge")}<br /><strong>{t("en cada conversación.", "in every conversation.")}</strong></span></div>
            </div>
            <div className={styles.storyCopy}>
              <span className={styles.storyCategory}>{t("CONOCIMIENTO + CRITERIO", "KNOWLEDGE AND JUDGMENT")}</span>
              <h3>{t("No empieza de cero.", "Your business gives it")}<br />{t("Empieza con tu negocio.", "a head start.")}</h3>
              <p>{t("Define su identidad, instrucciones y criterios de atención. Dale el contexto que necesita para responder con la información de tu empresa.", "Set its identity, instructions and service guidelines. Give it the context to answer with information from your business.")}</p>
              <ul className={styles.checkList}><li><Check aria-hidden="true" />{t("Base de conocimiento con tus documentos y web.", "A knowledge base built from your documents and website.")}</li><li><Check aria-hidden="true" />{t("Preguntas para identificar necesidades y presupuesto.", "Questions that uncover needs and budget.")}</li><li><Check aria-hidden="true" />{t("Derivación a personas cuando hace falta.", "Handoff to a person when needed.")}</li></ul>
              <div className={styles.fileTypes}><span>PDF</span><span>Word</span><span>Excel</span><span>Web</span></div>
            </div>
          </article>
          <article className={`${styles.featureStory} ${styles.storyReverse}`}>
            <div className={styles.storyCopy}>
              <span className={styles.storyCategory}>{t("CONVERSACIONES + INFORMACIÓN", "CONVERSATIONS AND CUSTOMER DATA")}</span>
              <h3>{t("Lo que pasa en el chat", "Take what you learn in chat")}<br />{t("no se queda en el chat.", "into your CRM.")}</h3>
              <p>{t("Conecta la información comercial con Bitrix24. Reduce el registro manual y ayuda a tu equipo a continuar cada oportunidad con contexto.", "Connect sales information to Bitrix24. Reduce manual data entry and give your team the context to follow up on every opportunity.")}</p>
              <ul className={styles.checkList}><li><Check aria-hidden="true" />{t("Datos comerciales vinculados al CRM.", "Sales data linked to the CRM.")}</li><li><Check aria-hidden="true" />{t("Conversaciones clasificadas con etiquetas.", "Conversations organized with tags.")}</li><li><Check aria-hidden="true" />{t("Acceso al chat y al CRM para continuar la atención.", "Access to chat and CRM to pick up where you left off.")}</li></ul>
            </div>
            <div className={`${styles.storyVisual} ${styles.insightVisual}`}>
              <ProductMockup {...productImages.monitor} alt={t("Monitor de AIBot24 con conversaciones y accesos al chat y al CRM, con datos de ejemplo.", "AIBot24 conversation monitor with chat and CRM links and sample data.")} label={t("Monitor de conversaciones", "Conversation monitor")} />
              <div className={styles.visualAnnotation}><Activity size={20} aria-hidden="true" /><span>{t("Más contexto.", "More context.")}<br /><strong>{t("Mejores conversaciones.", "Better conversations.")}</strong></span></div>
            </div>
          </article>
        </div>
      </section>

      <MetricsCapabilities locale={locale} />

      <section className={`${styles.section} ${styles.journeySection}`} id="recorrido" aria-labelledby="journey-title">
        <div className={styles.container}>
          <div className={styles.headingRow}><SectionHeading eyebrow={t("DE LA CONVERSACIÓN A LA ACCIÓN", "FROM CONVERSATION TO ACTION")} title={t("Un agente que también da el siguiente paso.", "An agent that takes the next step.")} id="journey-title" /><p>{t("Explora cómo AIBot24 puede acompañar una oportunidad desde el primer mensaje hasta tu equipo comercial.", "See how AIBot24 can move an opportunity from the first message to your sales team.")}</p></div>
          <AgentWalkthrough locale={locale} />
        </div>
      </section>

      <section className={`${styles.section} ${styles.integrationsSection}`} aria-labelledby="integrations-title">
        <div className={`${styles.container} ${styles.integrationsGrid}`}>
          <div>
            <SectionHeading eyebrow={t("EL CRM QUE YA UTILIZAS", "THE CRM YOU ALREADY USE")} title={t("Tu ecosistema. Ahora con un agente de IA.", "Add an AI agent to the tools you use.")} id="integrations-title">{t("AIBot24 trabaja dentro de Bitrix24 y conecta la atención con tu operación comercial.", "AIBot24 works inside Bitrix24, connecting customer conversations to your sales operations.")}</SectionHeading>
            <ul className={styles.integrationList}>
              <li><Database aria-hidden="true" /><div><strong>Bitrix24 CRM</strong><span>{t("Información comercial conectada.", "Connected sales information.")}</span></div></li>
              <li><MessagesSquare aria-hidden="true" /><div><strong>{t("Canales Abiertos", "Open Channels")}</strong><span>{t("Atención desde los canales habilitados en tu portal.", "Respond through the channels enabled in your portal.")}</span></div></li>
              <li><CalendarDays aria-hidden="true" /><div><strong>{t("Agenda conectada", "Connected calendar")}</strong><span>{t("Bitrix24 y Google Calendar, según tu configuración.", "Bitrix24 and Google Calendar, depending on your setup.")}</span></div></li>
            </ul>
            <p className={styles.integrationNote}>{t("Los canales dependen de tus conectores. Los calendarios requieren conexión y autorización.", "Available channels depend on your connectors. Calendars must be connected and authorized.")}</p>
          </div>
          <figure className={styles.integrationVisual}>
            <div className={styles.integrationBrands}><ProductMark compact /><Plus size={24} aria-hidden="true" /><span>Bitrix24<Clock3 size={20} aria-hidden="true" /></span></div>
            <ProductMockup {...productImages.followup} alt={t("Reglas de seguimiento de AIBot24 conectadas al embudo de Bitrix24.", "AIBot24 follow-up rules connected to the Bitrix24 sales pipeline.")} label={t("Seguimiento conectado al CRM", "Follow-up connected to your CRM")} />
            <figcaption>{t("Configura el siguiente contacto desde tu embudo comercial.", "Set up the next touchpoint from your sales pipeline.")}</figcaption>
          </figure>
        </div>
        <ShapeDivider reverse />
      </section>

      <section className={`${styles.section} ${styles.casesSection}`} id="operaciones" aria-labelledby="cases-title">
        <div className={styles.container}>
          <div className={styles.headingRow}>
            <SectionHeading eyebrow={t("DISEÑADO PARA TU OPERACIÓN", "BUILT FOR YOUR OPERATION")} title={t("Distintos negocios. Conversaciones que avanzan.", "Move the conversation forward in any business.")} id="cases-title" />
            <p>{t("Desde una consulta administrativa hasta una reunión con un asesor. Un agente que se adapta a tu forma de trabajar.", "From an administrative question to a meeting with an advisor, the agent adapts to the way you work.")}</p>
          </div>
          <UseCaseCards locale={locale} />
          <p className={styles.mutedNote}>{t("Ejemplos de aplicación. No representan clientes ni casos de éxito.", "Illustrative examples of how the product can be used.")}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.pricingSection}`} id="planes" aria-labelledby="pricing-title">
        <div className={styles.container}>
          <SectionHeading eyebrow={t("ELIGE TU PUNTO DE PARTIDA", "CHOOSE WHERE TO START")} title={t("Empieza con un agente. Crece a tu ritmo.", "Start with one agent. Grow at your own pace.")} centered id="pricing-title">{t("Dos opciones para acompañar la operación de tu negocio.", "Two plans for different business needs.")}</SectionHeading>
          <div className={styles.pricingGrid}>
            {[{ agents: 1, price: 40, title: t("Una función. Todo el foco.", "Dedicated to one role."), description: t("Un agente dedicado a una función principal de tu negocio.", "One agent dedicated to a key function in your business."), items: [t("Un agente de IA activo", "One active AI agent"), t("Cualificación y reserva de reuniones", "Lead qualification and meeting booking"), t("Conexión con Bitrix24 CRM", "Bitrix24 CRM connection")] }, { agents: 2, price: 70, title: t("Dos agentes. Más alcance.", "Two agents for more coverage."), description: t("Para ventas y soporte, o dos líneas de negocio.", "For sales and support or for two lines of business."), items: [t("Dos agentes de IA independientes", "Two independent AI agents"), t("Operación simultánea", "Both can work at the same time"), t("Configuración propia para cada agente", "Individual setup for each agent")] }].map(({ agents, price, title, description, items }) => (
              <article className={styles.priceCard} key={agents}>
                <div className={styles.planLabel}><Users size={21} aria-hidden="true" /><span>{agents} {agents === 1 ? t("AGENTE DE IA", "AI AGENT") : t("AGENTES DE IA", "AI AGENTS")}</span></div>
                <h3>{title}</h3><p>{description}</p>
                <div className={styles.price}><strong>${price}</strong><span>{t("USD / mes", "USD / month")}<small>{t("Precio base", "Base price")}</small></span></div>
                <ul>{items.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
                <MarketplaceLink locale={locale} href={aibot24.marketplace} section={`plan-${agents}`} secondary={agents === 1} />
              </article>
            ))}
          </div>
          <p className={styles.pricingNote}>{t("Precios base publicados en el Marketplace. Los agentes de voz y la telefonía se cobran aparte. Consulta las condiciones y tarifas según tu configuración.", "Base prices are listed on the Marketplace. Voice agents and telephony are billed separately. Check the terms and rates that apply to your setup.")}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.installSection}`} aria-labelledby="install-title">
        <div className={styles.container}>
          <div className={styles.headingRow}><SectionHeading eyebrow={t("EMPIEZA EN BITRIX24", "GET STARTED IN BITRIX24")} title={t("De la instalación a tu primer agente.", "From installation to your first agent.")} id="install-title" /><MarketplaceLink locale={locale} href={aibot24.marketplace} section="instalacion" /></div>
          <ol className={styles.installSteps}>{[{ icon: Layers3, title: t("Abre el Marketplace", "Open the Marketplace"), text: t("Accede a la ficha oficial de AIBot24 desde tu cuenta de Bitrix24.", "Open the official AIBot24 listing from your Bitrix24 account.") }, { icon: Check, title: t("Instala y autoriza", "Install and authorize"), text: t("Revisa y concede los permisos que solicita la aplicación.", "Review and grant the permissions the app requests.") }, { icon: SlidersHorizontal, title: t("Configura tu agente", "Set up your agent"), text: t("Define su identidad, instrucciones y base de conocimiento.", "Define its identity, instructions and knowledge base.") }, { icon: Zap, title: t("Conecta tu atención", "Connect your channels"), text: t("Configura los Canales Abiertos y las integraciones de tu equipo.", "Set up Open Channels and your team's integrations.") }].map(({ icon: Icon, title, text }) => <li key={title}><span><Icon size={24} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.faqSection}`} id="preguntas" aria-labelledby="faq-title">
        <div className={`${styles.container} ${styles.faqGrid}`}>
          <div><SectionHeading eyebrow={t("ANTES DE EMPEZAR", "BEFORE YOU GET STARTED")} title={t("Resolvamos tus dudas.", "Answers to your questions.")} id="faq-title" /><p className={styles.sectionLead}>{t("¿Necesitas acompañamiento?", "Need a hand?")}<br /><Link className={styles.inlineLink} href={localizedPath(locale, "/contacto")}>{t("Hablemos en Workflow.", "Talk to us at Workflow.")}</Link></p></div>
          <div className={styles.faqList}>{getAIBotFaqs(locale).map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}<details><summary>{t("¿Cómo obtengo soporte?", "How do I get support?")}<ChevronDown size={20} aria-hidden="true" /></summary><p>{t("Contacta con Workflow en ", "Contact Workflow at ")}<a href="mailto:info@weareworkflow.com">info@weareworkflow.com</a>{t(" o por ", " or on ")}<a href="https://wa.me/573005243896" target="_blank" rel="noopener noreferrer">{t("WhatsApp al +57 300 524 38 96", "WhatsApp at +57 300 524 38 96")}</a>.</p></details></div>
        </div>
      </section>

      <section className={styles.finalCta} id="empieza" aria-labelledby="final-title">
        <ShapeDivider />
        <div className={`${styles.container} ${styles.finalGrid}`}>
          <div>
            <p className={styles.eyebrow}>{t("EL SIGUIENTE PASO ES TUYO", "READY TO GET STARTED?")}</p>
            <h2 id="final-title">{t("Tu próxima venta", "Your next sale")}<br /><span>{t("empieza con una conversación.", "starts with a conversation.")}</span></h2>
            <p>{t("Tu equipo pone el talento. AIBot24 le da más tiempo para convertir oportunidades en relaciones.", "AIBot24 gives your team more time to turn opportunities into relationships.")}</p>
            <MarketplaceLink locale={locale} href={aibot24.marketplace} section="final">{t("Instalar en Bitrix24 ", "Install on Bitrix24 ")}<ArrowUpRight size={20} aria-hidden="true" /></MarketplaceLink>
            <p className={styles.finalNote}>{t("Desde $40 USD / mes · Voz y telefonía se cobran aparte", "From $40 USD / month · Voice and telephony billed separately")}</p>
          </div>
          <div className={styles.finalArtwork}><ProductNetworkArtwork locale={locale} /></div>
        </div>
      </section>
      <footer className={styles.productFooter}><div className={styles.container}><Link href={localizedPath(locale, "/")} className={styles.workflowSignature}><img src="/workflow-mark.webp" alt="" width="36" height="36" /><span>{t("Desarrollado por ", "Built by ")}<strong>WORKFLOW</strong></span></Link><span>{t("AIBot24 · Agentes de IA para Bitrix24", "AIBot24 · AI agents for Bitrix24")}</span><a href="mailto:info@weareworkflow.com">{t("Contactar a soporte", "Contact support")}</a></div></footer>
    </main>
  );
}
