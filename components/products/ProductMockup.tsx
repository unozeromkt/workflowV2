import { PanelsTopLeft } from "lucide-react";
import styles from "./ProductLanding.module.css";

type MockupProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  priority?: boolean;
  laptop?: boolean;
  productName?: string;
};

/** CSS device frame around a product capture edited to use demo identities. */
export function ProductMockup({ src, width, height, alt, label, priority = false, laptop = false, productName = "AIBot24" }: MockupProps) {
  return (
    <div className={laptop ? styles.laptopMockup : styles.browserMockup}>
      <div className={styles.deviceScreen}>
        <div className={styles.deviceToolbar} aria-hidden="true"><PanelsTopLeft size={15} /><span>{productName} <span>/ {label}</span></span><span>Bitrix24</span></div>
        <img src={src} alt={alt} width={width} height={height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" />
      </div>
      {laptop && <div className={styles.laptopBase} aria-hidden="true"><span /></div>}
    </div>
  );
}
