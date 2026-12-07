import { BookOpen, Database, MessageSquare, Sparkles, UsersRound } from "lucide-react";
import { ProductMark } from "./ProductPrimitives";
import styles from "./ProductArtwork.module.css";
import { translator, type Locale } from "@/data/locale";

type ArtworkProps = { locale: Locale; className?: string };

/** A visual summary of the conversation journey, supplementary to the CTA copy. */
export function ConversationArtwork({ locale, className = "" }: ArtworkProps) {
  const t = translator(locale);
  return (
    <div className={`${styles.scene} ${styles.conversation} ${className}`} aria-hidden="true">
      <svg className={styles.connectors} viewBox="0 0 440 330" fill="none" preserveAspectRatio="none">
        <path className={styles.faintRoute} d="M30 224H14V177H52M345 26H416V76" />
        <path className={styles.conversationRoute} d="M247 62H342C376 62 392 81 392 110V142C392 159 378 170 362 170H322" />
        <path className={styles.conversationRoute} d="M207 177H104C75 177 59 194 59 220V244C59 261 76 271 95 271H154" />
        <circle className={styles.wirePoint} cx="392" cy="116" r="5" />
        <circle className={styles.wirePoint} cx="59" cy="225" r="5" />
        <path className={styles.routeTick} d="m384 111 8 8 8-8M51 219l8 8 8-8" />
      </svg>

      <div className={`${styles.messageCard} ${styles.incomingCard}`}>
        <span className={styles.messageIcon}><MessageSquare strokeWidth={1.7} /></span>
        <span className={styles.messageCopy}><span className={styles.nodeLabel}>{t("Consulta", "Inquiry")}</span><strong>{t("Una nueva consulta", "A new inquiry")}</strong></span>
        <span className={styles.messageCorner} />
      </div>

      <div className={`${styles.messageCard} ${styles.agentCard}`}>
        <span className={styles.messageIcon}><Sparkles strokeWidth={1.7} /></span>
        <span className={styles.messageCopy}><span className={styles.nodeLabel}>AIBot24</span><strong>{t("Contexto y respuesta", "Context and reply")}</strong></span>
        <span className={styles.agentAccent} />
      </div>

      <div className={`${styles.messageCard} ${styles.teamCard}`}>
        <span className={styles.messageIcon}><UsersRound strokeWidth={1.7} /></span>
        <span className={styles.messageCopy}><span className={styles.nodeLabel}>{t("Siguiente paso", "Next step")}</span><strong>{t("Tu equipo continúa", "Your team follows up")}</strong></span>
      </div>
    </div>
  );
}

/** The actual product identity connected to the three core parts of its ecosystem. */
export function ProductNetworkArtwork({ locale, className = "" }: ArtworkProps) {
  const t = translator(locale);
  return (
    <div className={`${styles.scene} ${styles.network} ${className}`} aria-hidden="true">
      <svg className={styles.connectors} viewBox="0 0 440 360" fill="none" preserveAspectRatio="none">
        <path className={styles.circuitContour} d="M44 100V54H171M392 155V292H336M34 242V319H52" />
        <path className={styles.circuitContour} d="M82 115V83H207M370 187V270H349" />
        <path className={styles.networkRoute} d="M168 175H203C222 175 231 189 244 199" />
        <path className={styles.networkRoute} d="M325 71V112C325 126 314 137 300 137H275V173" />
        <path className={styles.networkRoute} d="M269 236V272C269 290 255 303 237 303H187" />
        <path className={styles.wireDash} d="M113 175H203M325 86V111M269 260V277" />
        <rect className={styles.circuitTerminal} x="38" y="94" width="12" height="12" rx="3" />
        <rect className={styles.circuitTerminal} x="386" y="149" width="12" height="12" rx="3" />
        <rect className={styles.circuitTerminal} x="28" y="236" width="12" height="12" rx="3" />
      </svg>

      <div className={`${styles.networkNode} ${styles.knowledgeNode}`}>
        <span className={styles.networkIcon}><BookOpen strokeWidth={1.7} /></span>
        <strong>{t("Conocimiento", "Knowledge")}</strong>
      </div>
      <div className={`${styles.networkNode} ${styles.conversationsNode}`}>
        <span className={styles.networkIcon}><MessageSquare strokeWidth={1.7} /></span>
        <strong>{t("Conversaciones", "Conversations")}</strong>
      </div>

      <div className={styles.appTile}>
        <span className={styles.tileEdge} />
        <ProductMark />
      </div>

      <div className={`${styles.networkNode} ${styles.crmNode}`}>
        <span className={styles.networkIcon}><Database strokeWidth={1.7} /></span>
        <strong>Bitrix24 CRM</strong>
      </div>
    </div>
  );
}
