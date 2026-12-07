import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Compass, Headset, ShoppingCart, Workflow } from "lucide-react";
import { FinalCTA } from "@/components/FinalCTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getServices } from "@/data/site";
import { translator, localizedPath, languageAlternates, siteTitle, type Locale } from "@/data/locale";

export function getMetadata(locale: Locale): Metadata {
  const t = translator(locale);
  return { title: siteTitle(locale), description: t("ENFOQUE WORKFLOW", "THE WORKFLOW APPROACH"), alternates: languageAlternates(locale, "/servicios") };
}
const icons = [BrainCircuit, Workflow, ShoppingCart, Headset, Compass];

export function ServicesPage({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <main>
      <PageHero title={t("ENFOQUE WORKFLOW", "THE WORKFLOW APPROACH")} />
      <section className="section services-index">
        {getServices(locale).map((service, index) => {
          const Icon = icons[index];
          return (
            <Reveal key={service.slug} className="service-row">
              <Link href={localizedPath(locale, `/servicios/${service.slug}`)}>
                <Icon /><h2>{service.title}</h2><ArrowUpRight />
              </Link>
            </Reveal>
          );
        })}
      </section>
      <FinalCTA locale={locale} />
    </main>
  );
}
