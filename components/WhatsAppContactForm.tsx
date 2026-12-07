"use client";

import type { FormEvent } from "react";
import { ArrowUpRight, Building2, MessageCircle, UserRound } from "lucide-react";
import { translator, type Locale } from "@/data/locale";

const WHATSAPP_NUMBER = "573005243896";

export function WhatsAppContactForm({ locale }: { locale: Locale }) {
  const t = translator(locale);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const requirement = String(form.get("requirement") ?? "").trim();

    if (!name || !company || !requirement) return;

    const message = t(`Hola Workflow, mi nombre es ${name} de la empresa ${company} y quiero ayuda para ${requirement}.`, `Hi Workflow, my name is ${name} from ${company}, and I'd like help with ${requirement}.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="whatsapp-form" onSubmit={handleSubmit}>
      <div className="whatsapp-form-heading">
        <h2>{t("Diseñemos una estrategia para tu negocio.", "Let's design a strategy for your business.")}</h2>
      </div>

      <div className="form-field">
        <label htmlFor="contact-name">{t("Nombre", "Name")}</label>
        <div className="form-input-wrap"><UserRound aria-hidden="true" /><input id="contact-name" name="name" type="text" autoComplete="name" placeholder={t("Tu nombre", "Your name")} required /></div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-company">{t("Empresa", "Company")}</label>
        <div className="form-input-wrap"><Building2 aria-hidden="true" /><input id="contact-company" name="company" type="text" autoComplete="organization" placeholder={t("Nombre de tu empresa", "Your company name")} required /></div>
      </div>

      <div className="form-field form-field-message">
        <label htmlFor="contact-requirement">{t("Requerimiento", "How can we help?")}</label>
        <textarea id="contact-requirement" name="requirement" rows={5} maxLength={600} placeholder={t("Cuéntanos qué proceso, reto u oportunidad quieres transformar", "Tell us about the process, challenge or opportunity you want to tackle")} required />
      </div>

      <button className="whatsapp-submit" type="submit">
        <MessageCircle aria-hidden="true" />
        <span>{t("Enviar por WhatsApp", "Send via WhatsApp")}</span>
        <ArrowUpRight aria-hidden="true" />
      </button>
      <p className="form-note">{t("Al continuar se abrirá WhatsApp con tu mensaje listo para enviar.", "WhatsApp will open with your message ready to send.")}</p>
    </form>
  );
}
