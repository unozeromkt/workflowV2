import { Building2, CarFront, Headset, HeartPulse, Layers3 } from "lucide-react";
import styles from "./UseCaseCards.module.css";
import { translator, type Locale } from "@/data/locale";

function PropertyMotif() {
  return (
    <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" focusable="false">
      <path className={styles.faintStroke} d="M8 104h224M26 85h188M48 66h144" />
      <path className={styles.accentFill} d="m71 43 49-26 49 26-49 27z" />
      <path className={styles.mainStroke} d="m71 43 49-26 49 26v47l-49 26-49-26V43Zm49 27v46M71 43l49 27 49-27M87 62v13m16-5v13m33-6v13m16-22v13" />
      <circle className={styles.accentFill} cx="199" cy="34" r="17" />
      <path className={styles.detailStroke} d="m192 34 5 5 9-10" />
      <path className={styles.faintStroke} d="M33 32v12m-6-6h12M192 90h16" />
    </svg>
  );
}

function ClinicMotif() {
  return (
    <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" focusable="false">
      <path className={styles.faintStroke} d="M20 60h31m138 0h31M120 7v13m0 81v12" />
      <rect className={styles.paperFill} x="62" y="21" width="116" height="88" rx="9" />
      <path className={styles.mainStroke} d="M62 45h116M88 14v16m64-16v16" />
      <path className={styles.faintStroke} d="M83 62h12m19 0h12m19 0h12M83 81h12m19 0h12" />
      <rect className={styles.accentFill} x="136" y="71" width="28" height="26" rx="6" />
      <path className={styles.detailStroke} d="m143 84 5 5 9-10" />
      <path className={styles.mainStroke} d="M31 81v16m-8-8h16" />
    </svg>
  );
}

function VehicleMotif() {
  return (
    <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" focusable="false">
      <path className={styles.faintStroke} strokeDasharray="4 7" d="M12 91h57c29 0 16-67 46-67h112" />
      <path className={styles.mainStroke} d="M10 111h59c45 0 31-67 46-67h112" />
      <rect className={styles.paperFill} x="134" y="6" width="68" height="32" rx="11" />
      <path className={styles.mainStroke} d="M151 8v28m34-28v28m-29-20h24m-24 12h24" />
      <path className={styles.faintStroke} d="M139 16v12m58-12v12" />
      <circle className={styles.accentFill} cx="39" cy="68" r="17" />
      <circle className={styles.detailStroke} cx="39" cy="68" r="5" />
      <path className={styles.mainStroke} d="m202 88 7 7 13-15" />
    </svg>
  );
}

function ProfessionalMotif() {
  return (
    <svg viewBox="0 0 240 150" fill="none" aria-hidden="true" focusable="false">
      <rect className={styles.faintStroke} x="75" y="17" width="100" height="114" rx="8" transform="rotate(10 125 74)" />
      <rect className={styles.paperFill} x="56" y="17" width="100" height="114" rx="8" />
      <path className={styles.mainStroke} d="M76 42h37M76 77h59M76 90h45M76 103h51" />
      <path className={styles.faintStroke} d="M76 53h59" />
      <circle className={styles.accentFill} cx="160" cy="110" r="23" />
      <path className={styles.detailStroke} d="m150 110 7 7 13-15" />
      <path className={styles.faintStroke} d="M29 54v14m-7-7h14M203 56v14m-7-7h14" />
    </svg>
  );
}

function ContactMotif() {
  return (
    <svg viewBox="0 0 240 150" fill="none" aria-hidden="true" focusable="false">
      <path className={styles.mainStroke} d="M63 44h41c16 0 16 31 32 31h24M63 113h41c16 0 16-38 32-38" />
      <path className={styles.faintStroke} d="M34 75h70m91 0h27" />
      <rect className={styles.paperFill} x="20" y="24" width="51" height="39" rx="10" />
      <path className={styles.mainStroke} d="M33 38h25M33 49h16" />
      <rect className={styles.paperFill} x="20" y="94" width="51" height="39" rx="10" />
      <path className={styles.mainStroke} d="M33 108h25M33 119h16" />
      <circle className={styles.accentFill} cx="174" cy="75" r="29" />
      <circle className={styles.detailStroke} cx="174" cy="68" r="7" />
      <path className={styles.detailStroke} d="M161 87c0-7 6-11 13-11s13 4 13 11" />
    </svg>
  );
}

export function UseCaseCards({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const cases = [
    {
      sector: t("Inmobiliarias", "Real estate agencies"),
      headline: t("De una consulta a una visita.", "From inquiry to property viewing."),
      description: t("Identifica preferencias, zona y presupuesto. Facilita una reunión con el asesor que puede acompañar al prospecto.", "Identify preferences, area and budget. Help the prospect book a meeting with the right advisor."),
      tags: [t("Preferencias", "Preferences"), t("Presupuesto", "Budget"), t("Visitas", "Viewings")],
      Icon: Building2,
      Motif: PropertyMotif,
      className: styles.property,
    },
    {
      sector: t("Clínicas", "Clinics"),
      headline: t("Más agilidad para coordinar una cita.", "An easier way to book appointments."),
      description: t("Responde consultas administrativas sobre horarios y servicios. Facilita citas y deriva consultas clínicas a una persona, sin ofrecer asesoramiento médico.", "Answer administrative questions about hours and services. Help with appointment booking and refer clinical questions to a person, without giving medical advice."),
      tags: [t("Consultas administrativas", "Administrative inquiries"), t("Citas", "Appointments")],
      Icon: HeartPulse,
      Motif: ClinicMotif,
      className: styles.clinic,
    },
    {
      sector: t("Concesionarios", "Dealerships"),
      headline: t("El interés de compra, bien encaminado.", "Move buyers toward the right vehicle."),
      description: t("Recopila el tipo de vehículo, las preferencias y el presupuesto para conectar al prospecto con tu equipo comercial.", "Gather vehicle type, preferences and budget to connect the prospect to your sales team."),
      tags: [t("Preferencias", "Preferences"), t("Derivación comercial", "Sales handoff")],
      Icon: CarFront,
      Motif: VehicleMotif,
      className: styles.vehicle,
    },
    {
      sector: t("Servicios profesionales", "Professional services"),
      headline: t("Llega a la reunión con contexto.", "Go into each meeting prepared."),
      description: t("Recopila las necesidades del cliente y facilita una primera conversación con el especialista adecuado.", "Gather customer requirements and help arrange a first conversation with the right specialist."),
      tags: [t("Necesidades del cliente", "Customer needs"), t("Reuniones", "Meetings")],
      Icon: Layers3,
      Motif: ProfessionalMotif,
      className: `${styles.professional} ${styles.wide}`,
    },
    {
      sector: t("Centros de contacto", "Contact centers"),
      headline: t("Más espacio para el criterio humano.", "Give your team more time to help."),
      description: t("Atiende preguntas recurrentes, organiza conversaciones y facilita derivaciones al equipo humano.", "Answer recurring questions, organize conversations and hand off to your team as needed."),
      tags: [t("Consultas frecuentes", "Frequently asked questions"), t("Atención humana", "Human support")],
      Icon: Headset,
      Motif: ContactMotif,
      className: `${styles.contact} ${styles.wide}`,
    },
  ];
  return (
    <div className={styles.grid}>
      {cases.map(({ sector, headline, description, tags, Icon, Motif, className }) => (
        <article key={sector} className={`${styles.card} ${className}`}>
          <header className={styles.sector}>
            <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
            <span>{sector}</span>
          </header>
          <div className={styles.motif} aria-hidden="true"><Motif /></div>
          <h3 className={styles.headline}>{headline}</h3>
          <p className={styles.description}>{description}</p>
          <ul className={styles.tags} aria-label={t(`Aplicaciones para ${sector.toLocaleLowerCase("es")}`, `Use cases for ${sector.toLocaleLowerCase("en")}`)}>
            {tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
