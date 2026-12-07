import { ArrowUpRight, AudioLines, ChartNoAxesCombined, Headphones, MessagesSquare, Mic, Network, Phone, Sparkles, TrendingUp, Zap } from "lucide-react";
import { getAIBot24, productImages } from "@/data/aibot24";
import { MarketplaceLink } from "./ProductPrimitives";
import { ProductMockup } from "./ProductMockup";
import landing from "./ProductLanding.module.css";
import styles from "./ProductCapabilities.module.css";
import { translator, type Locale } from "@/data/locale";

export function VoiceCapabilities({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <section className={`${landing.section} ${styles.voice}`} id="comunicacion" aria-labelledby="voice-title">
      <div className={landing.container}>
        <div className={styles.voiceHeading}>
          <div>
            <p className={landing.eyebrow}>{t("COMUNICACIÓN INTELIGENTE", "INTELLIGENT COMMUNICATIONS")}</p>
            <h2 id="voice-title">{t("Voz, chat y seguimiento.", "Voice, chat and follow-up.")}<br /><span>{t("Una sola operación.", "One workspace.")}</span></h2>
          </div>
          <div className={styles.voiceIntro}>
            <p>{t("Reúne agentes autónomos de voz y chat, telefonía cloud y softphone en Bitrix24. Gestiona llamadas entrantes y salientes con grabaciones y registro en tiempo real.", "Bring autonomous voice and chat agents, cloud telephony and a softphone into Bitrix24. Manage inbound and outbound calls with recordings and real-time logs.")}</p>
            <a className={landing.inlineLink} href="#planes">{t("Encuentra tu punto de partida ", "Find your starting point ")}<ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <div className={styles.voiceStage}>
          <div className={styles.channelRibbon} role="group" aria-label={t("Herramientas de comunicación", "Communication tools")}>
            {[{ icon: Mic, label: t("Agentes de voz", "Voice agents") }, { icon: MessagesSquare, label: "Chat" }, { icon: Zap, label: t("Seguimiento", "Follow-up") }, { icon: Phone, label: t("Telefonía cloud", "Cloud telephony") }, { icon: Headphones, label: "Softphone" }].map(({ icon: Icon, label }) => <span key={label}><Icon size={18} aria-hidden="true" />{label}</span>)}
          </div>
          <div className={styles.voiceShowcase}>
            <figure className={styles.voiceCapture}>
              <ProductMockup {...productImages.hub} alt={t("Inicio de AIBot24 con agentes de voz y chat y acceso a las herramientas de comunicación.", "AIBot24 home screen with voice and chat agents and access to communication tools.")} label={t("Comunicación inteligente", "Intelligent communications")} />
              <figcaption>{t("Tu equipo de agentes, conectado desde un mismo espacio.", "Manage your agents from one workspace.")}</figcaption>
            </figure>
            <div className={styles.voiceBenefits}>
              <div className={styles.voiceMotif} aria-hidden="true"><AudioLines size={45} strokeWidth={1.4} /><span /><Mic size={24} strokeWidth={1.5} /></div>
              <article><span>{t("01 / ATIENDE", "01 / ANSWER")}</span><h3>{t("Cada llamada, en su lugar.", "Send calls to the right place.")}</h3><p>{t("Una PBX con colas y extensiones para organizar la atención directamente desde Bitrix24.", "A PBX with queues and extensions to organize call handling directly in Bitrix24.")}</p></article>
              <article><span>{t("02 / RETOMA", "02 / FOLLOW UP")}</span><h3>{t("El interés no se queda esperando.", "Follow up while interest is fresh.")}</h3><p>{t("Configura seguimientos por inactividad y horarios para retomar las oportunidades de tu embudo.", "Set follow-ups based on inactivity and hours to reconnect with pipeline opportunities.")}</p></article>
              <article><span>{t("03 / CONECTA", "03 / CONNECT")}</span><h3>{t("El contexto acompaña a tu equipo.", "Give your team the full context.")}</h3><p>{t("Consulta conversaciones e historial de llamadas y conserva el registro de cada interacción.", "Review conversations and call history, and keep a record of each interaction.")}</p></article>
            </div>
          </div>
        </div>
        <div className={styles.voiceFooter}><p><Network size={19} aria-hidden="true" />{t("De la primera consulta al siguiente contacto.", "From the first inquiry to the next touchpoint.")}</p><MarketplaceLink locale={locale} href={getAIBot24(locale).marketplace} section="comunicacion">{t("Explorar AIBot24 ", "Explore AIBot24 ")}<ArrowUpRight size={18} aria-hidden="true" /></MarketplaceLink></div>
      </div>
    </section>
  );
}

export function MetricsCapabilities({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <section className={`${landing.section} ${styles.metrics}`} id="analista" aria-labelledby="analyst-title">
      <svg className={styles.metricsDivider} viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V16C990 16 940 70 580 70H0Z" fill="currentColor" /></svg>
      <div className={`${landing.container} ${styles.metricsGrid}`}>
        <div className={styles.metricsCopy}>
          <p className={landing.eyebrow}><Sparkles size={17} aria-hidden="true" />{t(" ANALISTA DE MÉTRICAS", " METRICS ANALYST")}</p>
          <h2 id="analyst-title">{t("Tus métricas,", "Ask questions")}<br /><span>{t("en una conversación.", "about your metrics.")}</span></h2>
          <p className={styles.metricsLead}>{t("Pregunta en lenguaje natural. Entiende qué está pasando en tu operación y encuentra dónde dar el siguiente paso.", "Ask in plain language. Understand what's happening in your operation and decide where to act next.")}</p>
          <div className={styles.metricsBenefits}>
            <article><TrendingUp size={23} aria-hidden="true" /><div><h3>{t("Entiende tus indicadores", "Understand your KPIs")}</h3><p>{t("Consulta la conversión, las citas agendadas y los leads que todavía no avanzan.", "Review conversion, booked meetings and leads that have yet to move forward.")}</p></div></article>
            <article><ChartNoAxesCombined size={23} aria-hidden="true" /><div><h3>{t("Compara. Visualiza. Decide.", "Compare and visualize your data")}</h3><p>{t("Contrasta periodos y pide gráficos y tablas interactivas para explorar tus datos con más claridad.", "Compare periods and request interactive charts and tables to explore your data.")}</p></div></article>
            <article><Zap size={23} aria-hidden="true" /><div><h3>{t("Acerca el análisis a la acción", "Use your analysis to plan next steps")}</h3><p>{t("Revisa seguimientos, alertas y datos capturados con los filtros de tu operación.", "Review follow-ups, alerts and captured data with the filters you use in your operation.")}</p></div></article>
          </div>
          <MarketplaceLink locale={locale} href={getAIBot24(locale).marketplace} section="analista">{t("Conoce el analista en AIBot24 ", "Explore the AIBot24 analyst ")}<ArrowUpRight size={18} aria-hidden="true" /></MarketplaceLink>
        </div>
        <figure className={styles.analystFigure}>
          <div className={styles.analystLabel}><span /><span>{t("TÚ PREGUNTAS. TUS DATOS RESPONDEN.", "GET ANSWERS FROM YOUR DATA")}</span></div>
          <img {...productImages.analyst} loading="lazy" decoding="async" alt={t("Analista de Métricas de AIBot24: consultas en lenguaje natural sobre conversión, comparación de periodos, citas, seguimientos y leads sin conversión.", "AIBot24 Metrics Analyst showing questions about conversion, period comparisons, appointments, follow-ups and unconverted leads.")} />
          <figcaption>{t("El analista, dentro de tu panel de métricas.", "The analyst inside your metrics dashboard.")}</figcaption>
        </figure>
      </div>
    </section>
  );
}
