"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { services } from "@/data/site";

const links = [
  { href: "/nosotros", label: "WE ARE" },
  { href: "/servicios", label: "Servicios", services: true },
  { href: "/productos/aibot24", label: "Herramientas IA", products: true },
  { href: "/experiencia", label: "Experiencia" },
  { href: "/contacto", label: "Contacto" },
];

const BITRIX_PROFILE = "https://www.bitrix24.co/partners/?ID=11605791";
const isProductLanding = (pathname: string) => ["/productos/aibot24", "/productos/wapp24", "/productos/voice24"].includes(pathname.replace(/\/$/, ""));

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  if (isProductLanding(pathname)) return null;

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="WORKFLOW INT. — Inicio" onClick={() => setOpen(false)}>
        <img className="brand-logo" src="/workflow-mark.webp" alt="" />
      </Link>
      <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
        {links.map((link) => link.services ? (
          <div className="nav-services" key={link.href}>
            <Link className={pathname.startsWith(link.href) ? "active" : ""} href={link.href} onClick={() => setOpen(false)}>
              {link.label}<ChevronDown size={14} />
            </Link>
            <div className="mega-menu">
              <p>ENFOQUE WORKFLOW</p>
              <div>
                {services.map((service) => (
                  <Link key={service.slug} href={`/servicios/${service.slug}`} onClick={() => setOpen(false)}>
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : link.products ? (
          <div className="nav-services" key={link.href}>
            <Link href={link.href} target="_blank" rel="noopener noreferrer" aria-label="Herramientas IA: AIBot24 (se abre en una pestaña nueva)" title="Se abre en una pestaña nueva">{link.label}<ChevronDown size={14} aria-hidden="true" /></Link>
            <div className="mega-menu product-menu">
              <p>HERRAMIENTAS PARA BITRIX24</p>
              <div>
                <Link href="/productos/aibot24" target="_blank" rel="noopener noreferrer" aria-label="AIBot24 · Agentes de IA (se abre en una pestaña nueva)" title="Se abre en una pestaña nueva">
                  <span className="menu-product-logo menu-aibot" aria-hidden="true"><img src="/products/aibot24/logo.png" alt="" width="512" height="512" /></span>
                  <span className="menu-product-description">Agentes de IA</span>
                </Link>
                <Link href="/productos/wapp24" target="_blank" rel="noopener noreferrer" aria-label="WApp24 · WhatsApp y CRM (se abre en una pestaña nueva)" title="Se abre en una pestaña nueva">
                  <span className="menu-product-logo menu-wapp" aria-hidden="true">WApp<b>24</b></span>
                  <span className="menu-product-description">WhatsApp y CRM</span>
                </Link>
                <Link href="/productos/voice24" target="_blank" rel="noopener noreferrer" aria-label="Voice24 · Telefonía cloud (se abre en una pestaña nueva)" title="Se abre en una pestaña nueva">
                  <span className="menu-product-logo menu-voice" aria-hidden="true"><PhoneCall /><span>Voice<b>24</b></span></span>
                  <span className="menu-product-description">Telefonía cloud</span>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <Link key={link.href} className={pathname === link.href ? "active" : ""} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
        ))}
      </nav>
      <a className="bitrix-partner" href={BITRIX_PROFILE} target="_blank" rel="noreferrer" aria-label="Ver perfil de Workflow International Inc. como Gold Partner de Bitrix24">
        <img className="bitrix-logo" src="/bitrix24-gold-partner.webp" alt="Bitrix24" />
        <img className="bitrix-gold-partner" src="/bitrix24-certified-gold-partner.webp" alt="Gold Partner" />
      </a>
      <button className="menu-toggle" type="button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export function Footer() {
  const pathname = usePathname();
  if (isProductLanding(pathname)) return null;
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link href="/" className="brand footer-brand" aria-label="Workflow International Inc. — Inicio"><img className="brand-logo" src="/workflow-mark.webp" alt="" /><span>WORKFLOW INTERNATIONAL INC.</span></Link>
      </div>
      <div className="footer-grid">
        <div className="footer-contact">
          <span className="footer-label">CONTACTO</span>
          <a className="footer-whatsapp" href="https://wa.me/573005243896" target="_blank" rel="noreferrer"><MessageCircle size={18} />+57 300 524 38 96</a>
          <a className="footer-email" href="mailto:info@weareworkflow.com">info@weareworkflow.com</a>
          <p>Hablemos de estrategia, tecnología y operación inteligente.</p>
        </div>
        <nav className="footer-sitemap" aria-label="Mapa del sitio">
          <span className="footer-label">MAPA DEL SITIO</span>
          <div className="footer-links">
            <Link href="/nosotros">WE ARE</Link><Link href="/servicios">Servicios</Link><Link href="/productos/aibot24">AIBot24 · Agentes de IA</Link><Link href="/productos/wapp24">WApp24 · WhatsApp y CRM</Link><Link href="/productos/voice24">Voice24 · Telefonía cloud</Link><Link href="/experiencia">Experiencia</Link><Link href="/contacto">Contacto</Link>
          </div>
          <div className="footer-service-links">
            {services.map((service) => <Link key={service.slug} href={`/servicios/${service.slug}`}>{service.title}</Link>)}
          </div>
        </nav>
      </div>
    </footer>
  );
}

export function WhatsAppCTA() {
  const pathname = usePathname();
  if (isProductLanding(pathname)) return null;
  return <a className="whatsapp-float" href="https://wa.me/573005243896" target="_blank" rel="noreferrer" aria-label="Hablar con un especialista por WhatsApp"><MessageCircle size={22} /><span>Hablar con un especialista</span></a>;
}
