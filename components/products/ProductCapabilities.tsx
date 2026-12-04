import { ArrowUpRight, AudioLines, ChartNoAxesCombined, Headphones, MessagesSquare, Mic, Network, Phone, Sparkles, TrendingUp, Zap } from "lucide-react";
import { aibot24, productImages } from "@/data/aibot24";
import { MarketplaceLink } from "./ProductPrimitives";
import { ProductMockup } from "./ProductMockup";
import landing from "./ProductLanding.module.css";
import styles from "./ProductCapabilities.module.css";

export function VoiceCapabilities() {
  return (
    <section className={`${landing.section} ${styles.voice}`} id="comunicacion" aria-labelledby="voice-title">
      <div className={landing.container}>
        <div className={styles.voiceHeading}>
          <div>
            <p className={landing.eyebrow}>COMUNICACIÓN INTELIGENTE</p>
            <h2 id="voice-title">Voz, chat y seguimiento.<br /><span>Una sola operación.</span></h2>
          </div>
          <div className={styles.voiceIntro}>
            <p>Reúne agentes autónomos de voz y chat, telefonía cloud y softphone en Bitrix24. Gestiona llamadas entrantes y salientes con grabaciones y registro en tiempo real.</p>
            <a className={landing.inlineLink} href="#planes">Encuentra tu punto de partida <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <div className={styles.voiceStage}>
          <div className={styles.channelRibbon} role="group" aria-label="Herramientas de comunicación">
            {[{ icon: Mic, label: "Agentes de voz" }, { icon: MessagesSquare, label: "Chat" }, { icon: Zap, label: "Seguimiento" }, { icon: Phone, label: "Telefonía cloud" }, { icon: Headphones, label: "Softphone" }].map(({ icon: Icon, label }) => <span key={label}><Icon size={18} aria-hidden="true" />{label}</span>)}
          </div>
          <div className={styles.voiceShowcase}>
            <figure className={styles.voiceCapture}>
              <ProductMockup {...productImages.hub} alt="Inicio de AIBot24 con agentes de voz y chat y acceso a las herramientas de comunicación." label="Comunicación inteligente" />
              <figcaption>Tu equipo de agentes, conectado desde un mismo espacio.</figcaption>
            </figure>
            <div className={styles.voiceBenefits}>
              <div className={styles.voiceMotif} aria-hidden="true"><AudioLines size={45} strokeWidth={1.4} /><span /><Mic size={24} strokeWidth={1.5} /></div>
              <article><span>01 / ATIENDE</span><h3>Cada llamada, en su lugar.</h3><p>Una PBX con colas y extensiones para organizar la atención directamente desde Bitrix24.</p></article>
              <article><span>02 / RETOMA</span><h3>El interés no se queda esperando.</h3><p>Configura seguimientos por inactividad y horarios para retomar las oportunidades de tu embudo.</p></article>
              <article><span>03 / CONECTA</span><h3>El contexto acompaña a tu equipo.</h3><p>Consulta conversaciones e historial de llamadas y conserva el registro de cada interacción.</p></article>
            </div>
          </div>
        </div>
        <div className={styles.voiceFooter}><p><Network size={19} aria-hidden="true" />De la primera consulta al siguiente contacto.</p><MarketplaceLink href={aibot24.marketplace} section="comunicacion">Explorar AIBot24 <ArrowUpRight size={18} aria-hidden="true" /></MarketplaceLink></div>
      </div>
    </section>
  );
}

export function MetricsCapabilities() {
  return (
    <section className={`${landing.section} ${styles.metrics}`} id="analista" aria-labelledby="analyst-title">
      <svg className={styles.metricsDivider} viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V16C990 16 940 70 580 70H0Z" fill="currentColor" /></svg>
      <div className={`${landing.container} ${styles.metricsGrid}`}>
        <div className={styles.metricsCopy}>
          <p className={landing.eyebrow}><Sparkles size={17} aria-hidden="true" /> ANALISTA DE MÉTRICAS</p>
          <h2 id="analyst-title">Tus métricas,<br /><span>en una conversación.</span></h2>
          <p className={styles.metricsLead}>Pregunta en lenguaje natural. Entiende qué está pasando en tu operación y encuentra dónde dar el siguiente paso.</p>
          <div className={styles.metricsBenefits}>
            <article><TrendingUp size={23} aria-hidden="true" /><div><h3>Entiende tus indicadores</h3><p>Consulta la conversión, las citas agendadas y los leads que todavía no avanzan.</p></div></article>
            <article><ChartNoAxesCombined size={23} aria-hidden="true" /><div><h3>Compara. Visualiza. Decide.</h3><p>Contrasta periodos y pide gráficos y tablas interactivas para explorar tus datos con más claridad.</p></div></article>
            <article><Zap size={23} aria-hidden="true" /><div><h3>Acerca el análisis a la acción</h3><p>Revisa seguimientos, alertas y datos capturados con los filtros de tu operación.</p></div></article>
          </div>
          <MarketplaceLink href={aibot24.marketplace} section="analista">Conoce el analista en AIBot24 <ArrowUpRight size={18} aria-hidden="true" /></MarketplaceLink>
        </div>
        <figure className={styles.analystFigure}>
          <div className={styles.analystLabel}><span /><span>TÚ PREGUNTAS. TUS DATOS RESPONDEN.</span></div>
          <img {...productImages.analyst} loading="lazy" decoding="async" alt="Analista de Métricas de AIBot24: consultas en lenguaje natural sobre conversión, comparación de periodos, citas, seguimientos y leads sin conversión." />
          <figcaption>El analista, dentro de tu panel de métricas.</figcaption>
        </figure>
      </div>
    </section>
  );
}
