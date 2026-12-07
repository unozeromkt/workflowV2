import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getIndustries } from "@/data/site";
import { industryImageStyle } from "@/components/IndustryVisual";
import { translator, localizedPath, type Locale } from "@/data/locale";

function IndustryCards({ copy, locale }: { copy: number; locale: Locale }) {
  const industries = getIndustries(locale);
  return (
    <div className="industry-marquee-group" aria-hidden={copy === 1}>
      {industries.map((industry, index) => (
        <article className="industry-slide" key={`${copy}-${industry.title}`}>
          <div
            className="industry-slide-image"
            style={industryImageStyle(index)}
          />
          <div className="industry-slide-copy"><h3>{industry.title}</h3></div>
        </article>
      ))}
    </div>
  );
}

export function IndustryMarquee({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <section className="industry-marquee" aria-labelledby="industry-marquee-title">
      <div className="industry-marquee-heading">
        <div><p className="section-kicker">{t("EXPERIENCIA WORKFLOW", "WORKFLOW EXPERIENCE")}</p><h2 id="industry-marquee-title">{t("INDUSTRIAS IMPLEMENTADAS", "INDUSTRIES WE SERVE")}</h2></div>
        <Link className="text-link" href={localizedPath(locale, "/experiencia")}>{t("Ver experiencia ", "Explore our experience ")}<ArrowUpRight size={17} /></Link>
      </div>
      <div className="industry-marquee-window">
        <div className="industry-marquee-track"><IndustryCards locale={locale} copy={0} /><IndustryCards locale={locale} copy={1} /></div>
      </div>
    </section>
  );
}
