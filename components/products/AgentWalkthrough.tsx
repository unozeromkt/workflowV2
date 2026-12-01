"use client";

import { useState } from "react";
import { CalendarDays, Check, Database, MessageSquare, ScanLine } from "lucide-react";
import { agentSteps } from "@/data/aibot24";
import { ProductMark } from "./ProductPrimitives";
import styles from "./ProductLanding.module.css";

const icons = [MessageSquare, ScanLine, CalendarDays, Database];

export function AgentWalkthrough() {
  const [active, setActive] = useState(0);
  const step = agentSteps[active];
  return (
    <div className={styles.walkthrough}>
      <ol className={styles.stepList} aria-label="Explora el recorrido de una conversación">
        {agentSteps.map((item, index) => {
          const Icon = icons[index];
          return <li key={item.title}><button type="button" className={styles.stepButton} aria-pressed={active === index} aria-controls="agent-example" onClick={() => setActive(index)}><span className={styles.stepIcon}><Icon size={22} aria-hidden="true" /></span><span><strong>{item.title}</strong><span>{item.description}</span></span></button></li>;
        })}
      </ol>
      <div className={styles.examplePanel} id="agent-example" aria-live="polite" aria-atomic="true">
        <div className={styles.exampleHeader}><ProductMark compact /><span>Ejemplo ilustrativo</span></div>
        <h3>{step.label}</h3>
        <div className={styles.exampleCustomer}><span>Cliente</span><p>{step.customer}</p></div>
        <div className={styles.exampleAgent}><span>AIBot24</span><p>{step.agent}</p></div>
        <div className={styles.exampleField}><Database size={18} aria-hidden="true" /><div><span>{step.field}</span><strong>{step.value}</strong></div><Check size={18} aria-hidden="true" /></div>
        <p className={styles.exampleResult}><Check size={15} aria-hidden="true" />{step.result}</p>
      </div>
    </div>
  );
}
