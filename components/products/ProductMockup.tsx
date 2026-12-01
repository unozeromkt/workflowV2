import { PanelsTopLeft } from "lucide-react";
import styles from "./ProductLanding.module.css";

type MockupProps = {
  src: string;
  alt: string;
  label: string;
  priority?: boolean;
  laptop?: boolean;
};

/** CSS device frame around a product capture edited to use demo identities. */
export function ProductMockup({ src, alt, label, priority = false, laptop = false }: MockupProps) {
  return (
    <div className={laptop ? styles.laptopMockup : styles.browserMockup}>
      <div className={styles.deviceScreen}>
        <div className={styles.deviceToolbar} aria-hidden="true"><PanelsTopLeft size={15} /><span>AIBot24 <span>/ {label}</span></span><span>Bitrix24</span></div>
        <img src={src} alt={alt} width="1305" height="658" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" />
      </div>
      {laptop && <div className={styles.laptopBase} aria-hidden="true"><span /></div>}
    </div>
  );
}
