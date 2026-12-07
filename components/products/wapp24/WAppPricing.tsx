"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Check, Cloud, Info, QrCode } from "lucide-react";
import { MarketplaceLink } from "../ProductPrimitives";
import styles from "./WAppPricing.module.css";
import { translator, type Locale } from "@/data/locale";

type Period = "monthly" | "quarterly" | "annual";

export function WAppPricing({ locale, marketplace }: { locale: Locale; marketplace: string }) {
  const t = translator(locale);
  const periods = [
    { id: "monthly", label: t("Mensual", "Monthly"), discount: "" },
    { id: "quarterly", label: t("Trimestral", "Quarterly"), discount: "−10%" },
    { id: "annual", label: t("Anual", "Annual"), discount: "−20%" },
  ] as const;

  const plans = [
    {
      id: "meta",
      label: t("CONEXIÓN OFICIAL", "OFFICIAL CONNECTION"),
      name: "Meta Cloud API",
      description: t("Para atender, enviar notificaciones y llevar tus campañas al siguiente paso.", "For customer support, notifications and campaigns."),
      Icon: Cloud,
      monthly: 50,
      prices: { monthly: 50, quarterly: 45, annual: 40 },
      totals: { monthly: 50, quarterly: 135, annual: 480 },
      features: [
        t("Conexión oficial con Meta Cloud API.", "Official Meta Cloud API connection."),
        t("Plantillas aprobadas y campañas segmentadas.", "Approved templates and targeted campaigns."),
        t("Atención desde el Contact Center de Bitrix24.", "Respond from the Bitrix24 Contact Center."),
        t("Varias líneas vinculadas a tu CRM.", "Multiple lines linked to your CRM."),
        t("Métricas para seguir tu operación.", "Metrics to track your operation."),
      ],
    },
    {
      id: "qr",
      label: t("CONEXIÓN POR QR", "QR CONNECTION"),
      name: "WhatsApp Web",
      description: t("Para conectar tu número desde el teléfono y atender con todo el contexto del CRM.", "Link your number from your phone and respond with customer context in your CRM."),
      Icon: QrCode,
      monthly: 60,
      prices: { monthly: 60, quarterly: 54, annual: 48 },
      totals: { monthly: 60, quarterly: 162, annual: 576 },
      features: [
        t("Vinculación escaneando un código QR.", "Connect by scanning a QR code."),
        t("Mensajes, notas de voz, imágenes y documentos.", "Messages, voice notes, images and documents."),
        t("Atención desde el Contact Center de Bitrix24.", "Respond from the Bitrix24 Contact Center."),
        t("Varias líneas vinculadas a tu CRM.", "Multiple lines linked to your CRM."),
        t("Métricas para seguir tu operación.", "Metrics to track your operation."),
      ],
    },
  ] as const;

  const billingLabels: Record<Period, string> = {
    monthly: t("cada mes", "each month"),
    quarterly: t("cada 3 meses", "every 3 months"),
    annual: t("al año", "per year"),
  };

  const [period, setPeriod] = useState<Period>("monthly");
  const groupId = useId();

  return (
    <div className={styles.pricing}>
      <fieldset className={styles.periodField}>
        <legend>{t("Elige tu periodo de pago", "Choose your billing period")}</legend>
        <div className={styles.periodOptions}>
          {periods.map((option) => (
            <label className={styles.periodOption} key={option.id}>
              <input
                type="radio"
                name={`wapp24-billing-${groupId}`}
                value={option.id}
                checked={period === option.id}
                onChange={() => setPeriod(option.id)}
              />
              <span className={styles.optionContent}>
                <span>{option.label}</span>
                {option.discount && <span className={styles.discount}>{option.discount}</span>}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className={styles.srOnly} aria-live="polite" aria-atomic="true">
        {periods.find((option) => option.id === period)?.label}: Meta Cloud API,
        {t(` ${plans[0].totals[period]} dólares ${billingLabels[period]}. `, ` ${plans[0].totals[period]} dollars ${billingLabels[period]}. `)}
        WhatsApp Web, {plans[1].totals[period]}{t(" dólares ", " dollars ")}{billingLabels[period]}.
      </p>

      <div className={styles.plans}>
        {plans.map(({ id, label, name, description, Icon, monthly, prices, totals, features }) => (
          <article className={`${styles.card} ${id === "qr" ? styles.qrCard : styles.metaCard}`} key={id} aria-labelledby={`wapp-plan-${id}`}>
            <div className={styles.planTop}>
              <span className={styles.planIcon}><Icon size={26} aria-hidden="true" /></span>
              <span className={styles.planLabel}>{label}</span>
            </div>
            <h3 id={`wapp-plan-${id}`}>{name}</h3>
            <p className={styles.description}>{description}</p>

            <div className={styles.priceBlock}>
              <div className={styles.price}>
                <strong>${prices[period]}</strong>
                <span>{t("USD / mes", "USD / month")}<small>{t("por portal", "per portal")}</small></span>
                {period !== "monthly" && <s className={styles.originalPrice}>${monthly}</s>}
              </div>
              <p className={styles.billingTotal}>
                {period === "monthly" ? t("Pago mensual de ", "Monthly payment of ") : t("Equivalente mensual. Se cobra ", "Monthly equivalent. Billed at ")}
                <strong>${totals[period]} USD</strong>
                {period !== "monthly" && ` ${billingLabels[period]}`}.
              </p>
            </div>

            <ul className={styles.features}>
              {features.map((feature) => <li key={feature}><Check size={18} aria-hidden="true" /><span>{feature}</span></li>)}
            </ul>
            <div className={styles.cta}>
              <MarketplaceLink locale={locale} href={marketplace} section={`planes-${id}-${period}`} product="wapp24">
                {t("Instalar en Bitrix24 ", "Install on Bitrix24 ")}<ArrowUpRight size={18} aria-hidden="true" />
              </MarketplaceLink>
              <p>{t("Activa esta modalidad dentro de WApp24.", "Enable this connection in WApp24.")}</p>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.agreementNote}>
        <Info size={19} aria-hidden="true" />
        <p>{t("Si tu licencia Bitrix24 es con Workflow, consulta si tu convenio incluye WApp24.", "If your Bitrix24 license is through Workflow, ask whether your agreement includes WApp24.")}</p>
      </div>
    </div>
  );
}
