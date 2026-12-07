"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { translator, localizedPath, unlocalizedPath, type Locale } from "@/data/locale";

type ServiceLink = { slug: string; title: string };

function headerLinks(locale: Locale) {
  const t = translator(locale);
  return [
    { href: "/nosotros", label: "WE ARE" },
    { href: "/servicios", label: t("Servicios", "Services"), services: true },
    { href: "/productos/aibot24", label: t("Herramientas IA", "AI Tools"), products: true },
    { href: "/experiencia", label: t("Experiencia", "Experience") },
    { href: "/contacto", label: t("Contacto", "Contact") },
  ];
}

const BITRIX_PROFILE = "https://www.bitrix24.co/partners/?ID=11605791";
const isProductLanding = (pathname: string) => ["/productos/aibot24", "/productos/wapp24", "/productos/voice24"].includes(pathname);

export function Header({ locale, services }: { locale: Locale; services: ServiceLink[] }) {
  const t = translator(locale);
  const [open, setOpen] = useState(false);
  const pathname = unlocalizedPath(usePathname());

  if (isProductLanding(pathname)) return null;

  return (
    <header className="site-header">
      <Link href={localizedPath(locale, "/")} className="brand" aria-label={t("WORKFLOW INT. — Inicio", "WORKFLOW INT. — Home")} onClick={() => setOpen(false)}>
        <img className="brand-logo" src="/workflow-mark.webp" alt="" />
      </Link>
      <nav id="primary-navigation" className={open ? "main-nav is-open" : "main-nav"} aria-label={t("Navegación principal", "Main navigation")}>
        {headerLinks(locale).map((link) => link.services ? (
          <div className="nav-services" key={link.href}>
            <Link className={pathname.startsWith(link.href) ? "active" : ""} href={localizedPath(locale, link.href)} onClick={() => setOpen(false)}>
              {link.label}<ChevronDown size={14} />
            </Link>
            <div className="mega-menu">
              <p>{t("ENFOQUE WORKFLOW", "THE WORKFLOW APPROACH")}</p>
              <div>
                {services.map((service) => (
                  <Link key={service.slug} href={localizedPath(locale, `/servicios/${service.slug}`)} onClick={() => setOpen(false)}>
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : link.products ? (
          <div className="nav-services" key={link.href}>
            <Link href={localizedPath(locale, link.href)} target="_blank" rel="noopener noreferrer" aria-label={t("Herramientas IA: AIBot24 (se abre en una pestaña nueva)", "AI Tools: AIBot24 (opens in a new tab)")} title={t("Se abre en una pestaña nueva", "Opens in a new tab")}>{link.label}<ChevronDown size={14} aria-hidden="true" /></Link>
            <div className="mega-menu product-menu">
              <p>{t("HERRAMIENTAS PARA BITRIX24", "TOOLS FOR BITRIX24")}</p>
              <div>
                <Link href={localizedPath(locale, "/productos/aibot24")} target="_blank" rel="noopener noreferrer" aria-label={t("AIBot24 · Agentes de IA (se abre en una pestaña nueva)", "AIBot24 · AI agents (opens in a new tab)")} title={t("Se abre en una pestaña nueva", "Opens in a new tab")}>
                  <span className="menu-product-logo menu-aibot" aria-hidden="true"><img src="/products/aibot24/logo.png" alt="" width="512" height="512" /></span>
                  <span className="menu-product-description">{t("Agentes de IA", "AI agents")}</span>
                </Link>
                <Link href={localizedPath(locale, "/productos/wapp24")} target="_blank" rel="noopener noreferrer" aria-label={t("WApp24 · WhatsApp y CRM (se abre en una pestaña nueva)", "WApp24 · WhatsApp and CRM (opens in a new tab)")} title={t("Se abre en una pestaña nueva", "Opens in a new tab")}>
                  <span className="menu-product-logo menu-wapp" aria-hidden="true">WApp<b>24</b></span>
                  <span className="menu-product-description">{t("WhatsApp y CRM", "WhatsApp and CRM")}</span>
                </Link>
                <Link href={localizedPath(locale, "/productos/voice24")} target="_blank" rel="noopener noreferrer" aria-label={t("Voice24 · Telefonía cloud (se abre en una pestaña nueva)", "Voice24 · Cloud telephony (opens in a new tab)")} title={t("Se abre en una pestaña nueva", "Opens in a new tab")}>
                  <span className="menu-product-logo menu-voice" aria-hidden="true"><PhoneCall /><span>Voice<b>24</b></span></span>
                  <span className="menu-product-description">{t("Telefonía cloud", "Cloud telephony")}</span>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <Link key={link.href} className={pathname === link.href ? "active" : ""} href={localizedPath(locale, link.href)} onClick={() => setOpen(false)}>{link.label}</Link>
        ))}
      </nav>
      <div className="site-header-actions">
        <a className="bitrix-partner" href={BITRIX_PROFILE} target="_blank" rel="noreferrer" aria-label={t("Ver perfil de Workflow International Inc. como Gold Partner de Bitrix24", "View Workflow International Inc.'s Bitrix24 Gold Partner profile")}>
          <img className="bitrix-logo" src="/bitrix24-gold-partner.webp" alt="Bitrix24" />
          <img className="bitrix-gold-partner" src="/bitrix24-certified-gold-partner.webp" alt="Gold Partner" />
        </a>
        <LanguageSwitcher locale={locale} path={pathname} />
      </div>
      <button className="menu-toggle" type="button" aria-label={open ? t("Cerrar menú", "Close menu") : t("Abrir menú", "Open menu")} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export function Footer({ locale, services }: { locale: Locale; services: ServiceLink[] }) {
  const t = translator(locale);
  const pathname = unlocalizedPath(usePathname());
  if (isProductLanding(pathname)) return null;
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link href={localizedPath(locale, "/")} className="brand footer-brand" aria-label={t("Workflow International Inc. — Inicio", "Workflow International Inc. — Home")}><img className="brand-logo" src="/workflow-mark.webp" alt="" /><span>WORKFLOW INTERNATIONAL INC.</span></Link>
      </div>
      <div className="footer-grid">
        <div className="footer-contact">
          <span className="footer-label">{t("CONTACTO", "CONTACT")}</span>
          <a className="footer-whatsapp" href="https://wa.me/573005243896" target="_blank" rel="noreferrer"><MessageCircle size={18} />+57 300 524 38 96</a>
          <a className="footer-email" href="mailto:info@weareworkflow.com">info@weareworkflow.com</a>
          <p>{t("Hablemos de estrategia, tecnología y operación inteligente.", "Let's talk strategy, technology and intelligent operations.")}</p>
        </div>
        <nav className="footer-sitemap" aria-label={t("Mapa del sitio", "Sitemap")}>
          <span className="footer-label">{t("MAPA DEL SITIO", "SITEMAP")}</span>
          <div className="footer-links">
            <Link href={localizedPath(locale, "/nosotros")}>WE ARE</Link><Link href={localizedPath(locale, "/servicios")}>{t("Servicios", "Services")}</Link><Link href={localizedPath(locale, "/productos/aibot24")}>{t("AIBot24 · Agentes de IA", "AIBot24 · AI agents")}</Link><Link href={localizedPath(locale, "/productos/wapp24")}>{t("WApp24 · WhatsApp y CRM", "WApp24 · WhatsApp and CRM")}</Link><Link href={localizedPath(locale, "/productos/voice24")}>{t("Voice24 · Telefonía cloud", "Voice24 · Cloud telephony")}</Link><Link href={localizedPath(locale, "/experiencia")}>{t("Experiencia", "Experience")}</Link><Link href={localizedPath(locale, "/contacto")}>{t("Contacto", "Contact")}</Link>
          </div>
          <div className="footer-service-links">
            {services.map((service) => <Link key={service.slug} href={localizedPath(locale, `/servicios/${service.slug}`)}>{service.title}</Link>)}
          </div>
        </nav>
      </div>
    </footer>
  );
}

export function WhatsAppCTA({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const pathname = unlocalizedPath(usePathname());
  if (isProductLanding(pathname)) return null;
  return <a className="whatsapp-float" href="https://wa.me/573005243896" target="_blank" rel="noreferrer" aria-label={t("Hablar con un especialista por WhatsApp", "Talk to a specialist on WhatsApp")}><MessageCircle size={22} /><span>{t("Hablar con un especialista", "Talk to a specialist")}</span></a>;
}
