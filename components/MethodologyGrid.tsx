import { getMethodology } from "@/data/site";
import { translator, type Locale } from "@/data/locale";

export function MethodologyGrid({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <div className="methodology-editorial-grid">
      {getMethodology(locale).map((step, index) => (
        <article className="methodology-editorial-card" key={step.phase}>
          <div className="methodology-editorial-image" style={{ backgroundPosition: `${index * (100 / 3)}% center` }} role="img" aria-label={t(`Equipo de Workflow durante la fase de ${step.title.toLowerCase()}`, `Workflow team during the ${step.title.toLowerCase()} phase`)} />
          <div className="methodology-editorial-copy"><span>{step.phase}</span><strong>0{index + 1}</strong><h3>{step.title}</h3><p>{step.text}</p></div>
        </article>
      ))}
    </div>
  );
}
