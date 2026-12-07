import type { ReactNode } from "react";
import styles from "./ProductLanding.module.css";
import { translator, type Locale } from "@/data/locale";

export function ProductMark({ compact = false }: { compact?: boolean }) {
  return <span className={`${styles.productMark} ${compact ? styles.productMarkCompact : ""}`}><img src="/products/aibot24/logo.png" alt="AIBot24" width="512" height="512" /></span>;
}

export function MarketplaceLink({ locale, href, children, secondary = false, section, product = "aibot24" }: { locale: Locale; href: string; children?: ReactNode; secondary?: boolean; section: string; product?: string }) {
  const t = translator(locale);
  return <a className={`${styles.button} ${secondary ? styles.buttonSecondary : styles.buttonPrimary}`} href={href} target="_blank" rel="noopener noreferrer" data-marketplace-section={section} data-marketplace-product={product} data-marketplace-language={locale}>{children ?? t("Instalar en Bitrix24", "Install on Bitrix24")}<span className={styles.srOnly}>{t(" (abre el Marketplace en otra pestaña)", " (opens the Marketplace in a new tab)")}</span></a>;
}

export function SectionHeading({ eyebrow, title, children, centered = false, id }: { eyebrow: string; title: string; children?: ReactNode; centered?: boolean; id?: string }) {
  return <div className={`${styles.sectionHeading} ${centered ? styles.centered : ""}`}><p className={styles.eyebrow}>{eyebrow}</p><h2 id={id}>{title}</h2>{children && <p className={styles.sectionLead}>{children}</p>}</div>;
}
