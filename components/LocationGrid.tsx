import { getLocations } from "@/data/site";
import { translator, type Locale } from "@/data/locale";

export function LocationGrid({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const t = translator(locale);
  const locations = getLocations(locale);
  return (
    <div className={compact ? "location-presence-layout location-presence-layout-compact" : "location-presence-layout"}>
      <div className="location-grid">
        {locations.map((location) => (
          <article className="location-card" key={`${location.city}-${location.country}`}>
            <span className="location-flag" aria-hidden="true">{location.flag}</span>
            <p><b>{location.city}</b><small>{location.country}</small></p>
          </article>
        ))}
      </div>
      <div className="location-visual" role="img" aria-label={t("Equipo internacional de Workflow colaborando entre Colombia, Argentina, Ecuador, España, Estados Unidos, Perú, El Salvador y Alemania", "Workflow's international team collaborating across Colombia, Argentina, Ecuador, Spain, the United States, Peru, El Salvador and Germany")}>
        <div className="location-visual-copy">
          <strong>{t("Visión global.", "Global perspective.")}<br />{t("Ejecución local.", "Local execution.")}</strong>
        </div>
      </div>
    </div>
  );
}
