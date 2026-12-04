import type { ReactNode } from "react";
import styles from "./ProductLanding.module.css";

export function ProductMark({ compact = false }: { compact?: boolean }) {
  return <span className={`${styles.productMark} ${compact ? styles.productMarkCompact : ""}`}><img src="/products/aibot24/logo.png" alt="AIBot24" width="512" height="512" /></span>;
}

export function MarketplaceLink({ href, children = "Instalar en Bitrix24", secondary = false, section, product = "aibot24" }: { href: string; children?: ReactNode; secondary?: boolean; section: string; product?: string }) {
  return <a className={`${styles.button} ${secondary ? styles.buttonSecondary : styles.buttonPrimary}`} href={href} target="_blank" rel="noopener noreferrer" data-marketplace-section={section} data-marketplace-product={product} data-marketplace-language="es">{children}<span className={styles.srOnly}> (abre el Marketplace en otra pestaña)</span></a>;
}

export function SectionHeading({ eyebrow, title, children, centered = false, id }: { eyebrow: string; title: string; children?: ReactNode; centered?: boolean; id?: string }) {
  return <div className={`${styles.sectionHeading} ${centered ? styles.centered : ""}`}><p className={styles.eyebrow}>{eyebrow}</p><h2 id={id}>{title}</h2>{children && <p className={styles.sectionLead}>{children}</p>}</div>;
}
