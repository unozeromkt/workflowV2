import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { translator, localizedPath, type Locale } from "@/data/locale";

export function FinalCTA({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <section className="final-cta">
      <p>{t("TRANSFORMAMOS VIDAS Y MODELOS DE NEGOCIO", "WE TRANSFORM LIVES AND BUSINESS MODELS")}</p>
      <h2>{t("¿LISTOS PARA EL FUTURO?", "READY FOR THE FUTURE?")}</h2>
      <Link className="button button-primary" href={localizedPath(locale, "/contacto")}>{t("Contactar ", "Get in touch ")}<ArrowUpRight size={18} /></Link>
    </section>
  );
}
