import type { Metadata } from "next";
import { BadgeDollarSign, Bolt, Building2, Car, CodeXml, Factory, GraduationCap, HandHeart, HardHat, HeartPulse, Landmark, Plane, ShoppingCart, Store, Wrench } from "lucide-react";
import { ClientLogo } from "@/components/ClientLogo";
import { FinalCTA } from "@/components/FinalCTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getIndustries } from "@/data/site";
import { industryImageStyle } from "@/components/IndustryVisual";
import type { Client } from "@/data/site";
import { translator, languageAlternates, siteTitle, type Locale } from "@/data/locale";

export function getMetadata(locale: Locale): Metadata {
  const t = translator(locale);
  return { title: siteTitle(locale), description: t("EXPERIENCIA WORKFLOW · INDUSTRIAS IMPLEMENTADAS", "WORKFLOW EXPERIENCE · INDUSTRIES WE SERVE"), alternates: languageAlternates(locale, "/experiencia") };
}
const icons = [HeartPulse, HandHeart, Landmark, Plane, GraduationCap, Wrench, Bolt, HardHat, Building2, Car, ShoppingCart, Store, BadgeDollarSign, CodeXml, Factory];

function IndustryClientCarousel({ clients, label }: { clients: Client[]; label: string }) {
  const copies = clients.length > 2 ? [0, 1] : [0];
  return (
    <div className="industry-clients" aria-label={label}>
      <div className={copies.length > 1 ? "industry-clients-track" : "industry-clients-track is-static"}>
        {copies.map((copy) => (
          <div className="industry-clients-group" aria-hidden={copy === 1} key={copy}>
            {clients.map((item) => <ClientLogo client={item} compact decorative={copy === 1} key={`${copy}-${item.name}`} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperiencePage({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <main>
      <PageHero title={t("INDUSTRIAS IMPLEMENTADAS", "INDUSTRIES WE SERVE")} />
      <section className="section industry-grid">
        {getIndustries(locale).map((industry, index) => {
          const Icon = icons[index];
          return (
            <Reveal className="industry-card" key={industry.title} tabIndex={0}>
              <div className="industry-card-image" style={industryImageStyle(index)} />
              <div className="industry-card-body"><Icon /><h2>{industry.title}</h2><p>{industry.text}</p></div>
              {industry.clients.length > 0 && (
                <IndustryClientCarousel clients={industry.clients} label={t(`Clientes relacionados con ${industry.title}`, `Clients in ${industry.title}`)} />
              )}
            </Reveal>
          );
        })}
      </section>
      <FinalCTA locale={locale} />
    </main>
  );
}
