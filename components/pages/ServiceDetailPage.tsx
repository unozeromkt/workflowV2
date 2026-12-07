import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { FeatureIcon } from "@/components/FeatureIcon";
import { FinalCTA } from "@/components/FinalCTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getServices } from "@/data/site";
import { translator, localizedPath, languageAlternates, openGraphLocale, siteTitle, type Locale } from "@/data/locale";

export function generateStaticParams() { return getServices("es").map(({ slug }) => ({ slug })); }

const serviceVisuals: Record<string, Array<{ src: string; size: string; position: string }>> = {
  "inteligencia-artificial": [
    { src: "/services/artificial-intelligence/sales-front-office.webp", size: "cover", position: "center" },
    { src: "/services/artificial-intelligence/hr-tech.webp", size: "cover", position: "center" },
    { src: "/services/artificial-intelligence/finance-legal.webp", size: "cover", position: "center" },
    { src: "/services/artificial-intelligence/intelligent-workflows.webp", size: "cover", position: "center" },
    { src: "/services/artificial-intelligence/field-iot.webp", size: "cover", position: "center" },
    { src: "/services/artificial-intelligence/executive-analytics.webp", size: "cover", position: "center" },
  ],
  "crm-software-rpa": [
    { src: "/editorial/methodology-phases.webp", size: "400% auto", position: "33.333% center" },
    { src: "/industries/industries-11-15.webp", size: "500% auto", position: "75% center" },
    { src: "/editorial/methodology-phases.webp", size: "400% auto", position: "66.666% center" },
  ],
  "ai-websites-ecommerce": [
    { src: "/industries/industries-11-15.webp", size: "500% auto", position: "0% center" },
    { src: "/industries/industries-11-15.webp", size: "500% auto", position: "25% center" },
    { src: "/industries/industries-11-15.webp", size: "500% auto", position: "75% center" },
  ],
  "smart-bpo": [{ src: "/industries/industries-01-05.webp", size: "500% auto", position: "50% center" }],
  "consultoria-interdisciplinar": [
    { src: "/editorial/methodology-phases.webp", size: "400% auto", position: "0% center" },
    { src: "/editorial/methodology-phases.webp", size: "400% auto", position: "66.666% center" },
  ],
};

function visualStyle(slug: string, index: number): CSSProperties {
  const visuals = serviceVisuals[slug] ?? serviceVisuals["inteligencia-artificial"];
  const visual = visuals[index % visuals.length];
  return { backgroundImage: `url(${visual.src})`, backgroundSize: visual.size, backgroundPosition: visual.position };
}

export function getMetadata(locale: Locale, slug: string): Metadata {
  const service = getServices(locale).find((item) => item.slug === slug);
  if (!service) return {};
  const title = siteTitle(locale);
  const description = service.heroLines?.join(" ") ?? service.title;
  return {
    title: { absolute: title },
    description,
    alternates: languageAlternates(locale, `/servicios/${slug}`),
    openGraph: { title, description, locale: openGraphLocale(locale), images: [] },
    twitter: { title, description, images: [] },
  };
}

export function ServiceDetailPage({ locale, slug }: { locale: Locale; slug: string }) {
  const t = translator(locale);
  const service = getServices(locale).find((item) => item.slug === slug);
  if (!service) notFound();
  const iconSections = locale === "es" ? service.sections : getServices("es").find((item) => item.slug === slug)?.sections;
  return (
    <main>
      <PageHero title={service.heroLines?.join(" · ") ?? service.title} service />
      <nav className="section-nav" aria-label={t("Secciones del servicio", "Service sections")}>
        {service.sections.map((section, index) => <a key={section.title} href={`#section-${index + 1}`}>{section.title}</a>)}
      </nav>
      <div className="service-detail">
        {service.sections.map((section, index) => (
          <section className={index % 2 ? "service-block service-block-alt" : "service-block"} id={`section-${index + 1}`} key={section.title}>
            <div className="service-section-lead">
              <Reveal className="service-block-heading">
                {service.slug === "crm-software-rpa" && index === 0 && (
                  <a className="service-bitrix-badge" href="https://www.bitrix24.co/partners/?ID=11605791" target="_blank" rel="noreferrer" aria-label={t("Ver perfil Gold Partner de Workflow en Bitrix24", "View Workflow's Gold Partner profile on Bitrix24")}>
                    <img className="service-bitrix-logo" src="/bitrix24-gold-partner.webp" alt="Bitrix24" />
                    <img className="service-bitrix-gold" src="/bitrix24-certified-gold-partner.webp" alt="Gold Partner" />
                  </a>
                )}
                <h2>{section.title}</h2>{section.subtitle && <h3>{section.subtitle}</h3>}{section.phrase && <p className="phrase">{section.phrase}</p>}{section.intro && <p>{section.intro}</p>}
                <Link className="service-inline-cta" href={localizedPath(locale, "/contacto")}>{t("Hablemos de esta solución ", "Let's talk about this solution ")}<ArrowUpRight size={17} /></Link>
              </Reveal>
              <Reveal className="service-visual"><div style={visualStyle(service.slug, index)} role="img" aria-label={t(`Imagen de apoyo para ${section.title}`, `Supporting image for ${section.title}`)} /></Reveal>
            </div>
            <div className="feature-grid">
              {section.groups.map((group, groupIndex) => (
                <Reveal className="feature-card" key={group.title}>
                  <FeatureIcon title={iconSections?.[index]?.groups[groupIndex]?.title ?? group.title} /><h3>{group.title}</h3>
                  <ul>{group.items.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
      <FinalCTA locale={locale} />
    </main>
  );
}
