import { Globe2 } from "lucide-react";
import { alternateLocale, localizedPath, type Locale } from "@/data/locale";
import styles from "./LanguageSwitcher.module.css";

const names = { es: "Español", en: "English" };

export function LanguageSwitcher({ locale, path }: { locale: Locale; path: string }) {
  const target = alternateLocale[locale];

  return (
    <a className={styles.switcher} href={localizedPath(target, path)} hrefLang={target} lang={target} aria-label={names[target]} title={names[target]}>
      <Globe2 size={15} aria-hidden="true" />
      <span>{target.toUpperCase()}</span>
    </a>
  );
}
