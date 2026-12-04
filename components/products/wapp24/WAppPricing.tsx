"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Check, Cloud, Info, QrCode } from "lucide-react";
import { MarketplaceLink } from "../ProductPrimitives";
import styles from "./WAppPricing.module.css";

type Period = "monthly" | "quarterly" | "annual";

const periods = [
  { id: "monthly", label: "Mensual", discount: "" },
  { id: "quarterly", label: "Trimestral", discount: "−10%" },
  { id: "annual", label: "Anual", discount: "−20%" },
] as const;

const plans = [
  {
    id: "meta",
    label: "CONEXIÓN OFICIAL",
    name: "Meta Cloud API",
    description: "Para atender, enviar notificaciones y llevar tus campañas al siguiente paso.",
    Icon: Cloud,
    monthly: 50,
    prices: { monthly: 50, quarterly: 45, annual: 40 },
    totals: { monthly: 50, quarterly: 135, annual: 480 },
    features: [
      "Conexión oficial con Meta Cloud API.",
      "Plantillas aprobadas y campañas segmentadas.",
      "Atención desde el Contact Center de Bitrix24.",
      "Varias líneas vinculadas a tu CRM.",
      "Métricas para seguir tu operación.",
    ],
  },
  {
    id: "qr",
    label: "CONEXIÓN POR QR",
    name: "WhatsApp Web",
    description: "Para conectar tu número desde el teléfono y atender con todo el contexto del CRM.",
    Icon: QrCode,
    monthly: 60,
    prices: { monthly: 60, quarterly: 54, annual: 48 },
    totals: { monthly: 60, quarterly: 162, annual: 576 },
    features: [
      "Vinculación escaneando un código QR.",
      "Mensajes, notas de voz, imágenes y documentos.",
      "Atención desde el Contact Center de Bitrix24.",
      "Varias líneas vinculadas a tu CRM.",
      "Métricas para seguir tu operación.",
    ],
  },
] as const;

const billingLabels: Record<Period, string> = {
  monthly: "cada mes",
  quarterly: "cada 3 meses",
  annual: "al año",
};

export function WAppPricing({ marketplace }: { marketplace: string }) {
  const [period, setPeriod] = useState<Period>("monthly");
  const groupId = useId();

  return (
    <div className={styles.pricing}>
      <fieldset className={styles.periodField}>
        <legend>Elige tu periodo de pago</legend>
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
        {` ${plans[0].totals[period]} dólares ${billingLabels[period]}. `}
        WhatsApp Web, {plans[1].totals[period]} dólares {billingLabels[period]}.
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
                <span>USD / mes<small>por portal</small></span>
                {period !== "monthly" && <s className={styles.originalPrice}>${monthly}</s>}
              </div>
              <p className={styles.billingTotal}>
                {period === "monthly" ? "Pago mensual de " : "Equivalente mensual. Se cobra "}
                <strong>${totals[period]} USD</strong>
                {period !== "monthly" && ` ${billingLabels[period]}`}.
              </p>
            </div>

            <ul className={styles.features}>
              {features.map((feature) => <li key={feature}><Check size={18} aria-hidden="true" /><span>{feature}</span></li>)}
            </ul>
            <div className={styles.cta}>
              <MarketplaceLink href={marketplace} section={`planes-${id}-${period}`} product="wapp24">
                Instalar en Bitrix24 <ArrowUpRight size={18} aria-hidden="true" />
              </MarketplaceLink>
              <p>Activa esta modalidad dentro de WApp24.</p>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.agreementNote}>
        <Info size={19} aria-hidden="true" />
        <p>Si tu licencia Bitrix24 es con Workflow, consulta si tu convenio incluye WApp24.</p>
      </div>
    </div>
  );
}
