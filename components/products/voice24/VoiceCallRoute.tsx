"use client";

import { useId, useState } from "react";
import { ArrowDown, Headphones, PhoneIncoming } from "lucide-react";
import styles from "./VoiceCallRoute.module.css";

const areas = [
  { id: "sales", digit: "1", name: "Ventas", extensions: ["101", "102"] },
  { id: "support", digit: "2", name: "Soporte", extensions: ["201", "202"] },
] as const;

export function VoiceCallRoute() {
  const [selected, setSelected] = useState<(typeof areas)[number]["id"]>("sales");
  const groupId = useId();
  const area = areas.find((item) => item.id === selected)!;

  return (
    <div className={styles.example}>
      <div className={styles.menu}>
        <p className={styles.exampleLabel}>EJEMPLO ILUSTRATIVO</p>
        <div className={styles.menuHeading}>
          <span className={styles.phoneIcon}><PhoneIncoming size={25} aria-hidden="true" /></span>
          <div><p className={styles.eyebrow}>MENÚ DE BIENVENIDA</p><h3>La atención empieza aquí.</h3></div>
        </div>
        <p className={styles.greeting}>“Bienvenido. Marque <strong>1 para Ventas</strong> o <strong>2 para Soporte.</strong>”</p>
        <fieldset className={styles.choices}>
          <legend>Elige una opción del menú</legend>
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
        <p className={styles.note}>Explora el recorrido. Esta demostración no realiza llamadas.</p>
      </div>

      <div className={styles.destination}>
        <p className={styles.eyebrow}>EL RECORRIDO DE LA LLAMADA</p>
        <div className={styles.queue}>
          <span className={styles.step}>01</span>
          <div><span className={styles.detail}>COLA DE ATENCIÓN</span><h3>Cola {area.name}</h3></div>
          <span className={styles.queueIcon}><Headphones size={23} aria-hidden="true" /></span>
        </div>
        <div className={styles.connector} aria-hidden="true"><span /><ArrowDown size={19} /></div>
        <div className={styles.extensionsHeading}><span className={styles.step}>02</span><span className={styles.detail}>EXTENSIONES ASOCIADAS</span></div>
        <div className={styles.extensions}>
          {area.extensions.map((extension, index) => (
            <div className={styles.extension} key={index}>
              <Headphones size={19} aria-hidden="true" />
              <span className={styles.extensionNumber}><small>EXT.</small>{extension}</span>
              <span className={styles.advisor}>Asesor {index + 1}</span>
            </div>
          ))}
        </div>
        <p className={styles.explanation}>La cola hace sonar las extensiones según la regla de distribución que configures.</p>
        <p className={styles.selectionStatus} role="status" aria-live="polite" aria-atomic="true">{area.name}: extensiones {area.extensions[0]} y {area.extensions[1]}.</p>
      </div>
    </div>
  );
}
