"use client";

import { useId, useState } from "react";
import { ArrowDown, Headphones, PhoneIncoming } from "lucide-react";
import styles from "./VoiceCallRoute.module.css";
import { translator, type Locale } from "@/data/locale";

export function VoiceCallRoute({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const areas = [
    { id: "sales", digit: "1", name: t("Ventas", "Sales"), extensions: ["101", "102"] },
    { id: "support", digit: "2", name: t("Soporte", "Support"), extensions: ["201", "202"] },
  ] as const;
  const [selected, setSelected] = useState<(typeof areas)[number]["id"]>("sales");
  const groupId = useId();
  const area = areas.find((item) => item.id === selected)!;

  return (
    <div className={styles.example}>
      <div className={styles.menu}>
        <p className={styles.exampleLabel}>{t("EJEMPLO ILUSTRATIVO", "ILLUSTRATIVE EXAMPLE")}</p>
        <div className={styles.menuHeading}>
          <span className={styles.phoneIcon}><PhoneIncoming size={25} aria-hidden="true" /></span>
          <div><p className={styles.eyebrow}>{t("MENÚ DE BIENVENIDA", "WELCOME MENU")}</p><h3>{t("La atención empieza aquí.", "The caller chooses a department.")}</h3></div>
        </div>
        <p className={styles.greeting}>{t("“Bienvenido. Marque ", "“Welcome. Press ")}<strong>{t("1 para Ventas", "1 for Sales")}</strong>{t(" o ", " or ")}<strong>{t("2 para Soporte.", "2 for Support.")}</strong>”</p>
        <fieldset className={styles.choices}>
          <legend>{t("Elige una opción del menú", "Choose a menu option")}</legend>
          <div className={styles.choiceGrid}>
            {areas.map((item) => (
              <label className={styles.choice} data-selected={item.id === selected} htmlFor={`${groupId}-${item.id}`} key={item.id}>
                <span className={styles.digit}>{item.digit}</span>
                <span className={styles.areaName}>{item.name}</span>
                <input id={`${groupId}-${item.id}`} type="radio" name={`voice-route-${groupId}`} value={item.id} checked={item.id === selected} onChange={() => setSelected(item.id)} />
              </label>
            ))}
          </div>
        </fieldset>
        <p className={styles.note}>{t("Explora el recorrido. Esta demostración no realiza llamadas.", "Explore the routing. This demo does not place calls.")}</p>
      </div>

      <div className={styles.destination}>
        <p className={styles.eyebrow}>{t("EL RECORRIDO DE LA LLAMADA", "CALL ROUTING")}</p>
        <div className={styles.queue}>
          <span className={styles.step}>01</span>
          <div><span className={styles.detail}>{t("COLA DE ATENCIÓN", "CALL QUEUE")}</span><h3>{t("Cola ", "Queue ")}{area.name}</h3></div>
          <span className={styles.queueIcon}><Headphones size={23} aria-hidden="true" /></span>
        </div>
        <div className={styles.connector} aria-hidden="true"><span /><ArrowDown size={19} /></div>
        <div className={styles.extensionsHeading}><span className={styles.step}>02</span><span className={styles.detail}>{t("EXTENSIONES ASOCIADAS", "ASSIGNED EXTENSIONS")}</span></div>
        <div className={styles.extensions}>
          {area.extensions.map((extension, index) => (
            <div className={styles.extension} key={index}>
              <Headphones size={19} aria-hidden="true" />
              <span className={styles.extensionNumber}><small>EXT.</small>{extension}</span>
              <span className={styles.advisor}>{t("Asesor ", "Agent ")}{index + 1}</span>
            </div>
          ))}
        </div>
        <p className={styles.explanation}>{t("La cola hace sonar las extensiones según la regla de distribución que configures.", "The queue rings the extensions according to the routing rule you set.")}</p>
        <p className={styles.selectionStatus} role="status" aria-live="polite" aria-atomic="true">{area.name}{t(": extensiones ", ": extensions ")}{area.extensions[0]}{t(" y ", " and ")}{area.extensions[1]}.</p>
      </div>
    </div>
  );
}
