import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { LocationGrid } from "@/components/LocationGrid";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { WhatsAppContactForm } from "@/components/WhatsAppContactForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getLocations } from "@/data/site";
import { translator, languageAlternates, siteTitle, type Locale } from "@/data/locale";

export function getMetadata(locale: Locale): Metadata {
  const t = translator(locale);
  return { title: siteTitle(locale), description: t("¿LISTOS PARA EL FUTURO?", "READY FOR THE FUTURE?"), alternates: languageAlternates(locale, "/contacto") };
}

export function ContactPage({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <main>
      <PageHero title={t("¿LISTOS PARA EL FUTURO?", "READY FOR THE FUTURE?")} />
      <section className="section contact-experience">
        <Reveal className="contact-intro">
          <p className="section-kicker">{t("HABLEMOS", "LET'S TALK")}</p>
          <h2>{t("Transformemos tu negocio con IA especializada.", "Let's transform your business with specialized AI.")}</h2>
          <p>{t("Comparte el reto de tu empresa. Organizaremos tus datos en un mensaje claro para iniciar la conversación directamente por WhatsApp.", "Tell us about your company's challenge. We'll put the details into a message so you can start a conversation on WhatsApp.")}</p>
          <div className="contact-direct">
            <a href="https://wa.me/573005243896" target="_blank" rel="noreferrer"><WhatsAppIcon /><span><small>WHATSAPP</small>+57 300 524 38 96</span><ArrowUpRight /></a>
            <a href="mailto:info@weareworkflow.com"><Mail /><span><small>EMAIL</small>info@weareworkflow.com</span><ArrowUpRight /></a>
          </div>
          <div className="contact-country-chips" aria-label={t("Países donde Workflow tiene presencia", "Countries where Workflow operates")}>
            {getLocations(locale).map(({ country, flag }) => <span key={country} aria-label={country} title={country}><b aria-hidden="true">{flag}</b></span>)}
          </div>
        </Reveal>
        <WhatsAppContactForm locale={locale} />
      </section>
      <section className="section contact-presence-section">
        <Reveal className="contact-presence-heading">
          <p className="section-kicker">{t("PRESENCIA INTERNACIONAL", "INTERNATIONAL PRESENCE")}</p>
          <h2>{t("Estrategia global, acompañamiento cercano.", "Global strategy, local support.")}</h2>
        </Reveal>
        <LocationGrid locale={locale} />
      </section>
      <section className="contact-claim">{t("TRANSFORMAMOS VIDAS Y MODELOS DE NEGOCIO", "WE TRANSFORM LIVES AND BUSINESS MODELS")}</section>
    </main>
  );
}
