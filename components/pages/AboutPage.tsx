import type { Metadata } from "next";
import { Cpu, Gauge, ShieldCheck, UsersRound } from "lucide-react";
import { FinalCTA } from "@/components/FinalCTA";
import { LocationGrid } from "@/components/LocationGrid";
import { MethodologyGrid } from "@/components/MethodologyGrid";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { translator, languageAlternates, siteTitle, type Locale } from "@/data/locale";

export function getMetadata(locale: Locale): Metadata {
  return { title: siteTitle(locale), description: "WE ARE", alternates: languageAlternates(locale, "/nosotros") };
}

export function AboutPage({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <main>
      <PageHero title="WE ARE" />
      <section className="section about-page">
        <Reveal className="editorial-copy">
          <p>{t("Somos una compañía dedicada a potencializar la productividad e impulsar la transformación tecnológica de los modelos de negocio. Nuestro objetivo principal es liberar el máximo potencial de los equipos de trabajo, dejando que la Inteligencia Artificial asuma la carga operativa, mientras el talento humano aporta el criterio estratégico que marca la diferencia.", "We help companies improve productivity and transform how they operate. Our goal is to give teams room to do their best work by letting AI handle routine operations while people apply the strategic judgment that makes the difference.")}</p>
          <p>{t("Digitalizamos y optimizamos flujos de trabajo en áreas específicas o transversalmente en las organizaciones, entendiendo sus necesidades y apartir de nuestra experiencia interdisciplinar acompañamos las empresas a adoptar soluciones tecnológicas especializadas que den solución a sus problematicas.", "We digitize and optimize workflows within specific departments or across the organization. We draw on experience across disciplines to understand what companies need and help them adopt technology that solves their specific challenges.")}</p>
        </Reveal>
        <Reveal className="about-editorial-image"><img src="/editorial/we-are-team.webp" alt={t("Equipo interdisciplinar de Workflow colaborando en una estrategia digital", "Workflow's cross-functional team collaborating on a digital strategy")} /></Reveal>
      </section>
      <section className="dark-section vision-section vision-section-compact">
        <Reveal className="vision-heading"><p className="section-kicker">{t("VISIÓN", "VISION")}</p><h2>HUMAN IN THE LOOP</h2><p>{t("Modelo operativo donde la IA procesa, aprende y escala tareas repetitivas, mientras el talento humano valida, toma decisiones críticas y garantiza la calidad del servicio.", "An operating model where AI processes, learns and scales repetitive tasks, while people validate the results, make critical decisions and ensure service quality.")}</p></Reveal>
        <div className="vision-flow">
          <Reveal className="vision-node"><Cpu /><span>{t("IA", "AI")}</span><p>{t("procesa, aprende y escala tareas repetitivas", "processes, learns and scales repetitive tasks")}</p></Reveal>
          <div className="flow-line" />
          <Reveal className="vision-node vision-node-main"><UsersRound /><span>{t("TALENTO HUMANO", "PEOPLE")}</span><p>{t("valida, toma decisiones críticas y garantiza la calidad del servicio.", "validate outcomes, make critical decisions and ensure service quality.")}</p></Reveal>
        </div>
        <Reveal className="impact-panel">
          <div><Gauge /><span>{t("IMPACTO DIRECTO", "DIRECT IMPACT")}</span></div>
          <p>{t("Reducción de gastos operativos (OPEX) y estandarización total de la calidad en cada interacción con el cliente.", "Lower operating expenses (OPEX) and consistent quality in every customer interaction.")}</p>
          <div><ShieldCheck /><p>{t("Implementamos soluciones a la medida para cada modelo de negocio.", "We tailor solutions to each business model.")}</p></div>
        </Reveal>
      </section>
      <section className="section about-methodology" id="metodologia">
        <Reveal className="section-heading-row">
          <div><p className="section-kicker">{t("NUESTRO PROCESO", "OUR PROCESS")}</p><h2>{t("METODOLOGÍA WORKFLOW", "THE WORKFLOW METHODOLOGY")}</h2></div>
          <p>{t("Un proceso claro para convertir retos operativos en soluciones medibles, adoptables y escalables.", "A clear process for turning operational challenges into measurable solutions that teams can adopt and scale.")}</p>
        </Reveal>
        <MethodologyGrid locale={locale} />
      </section>
      <section className="section about-presence">
        <Reveal className="contact-presence-heading">
          <p className="section-kicker">{t("PRESENCIA INTERNACIONAL", "INTERNATIONAL PRESENCE")}</p>
          <h2>{t("Estrategia global, acompañamiento cercano.", "Global strategy, local support.")}</h2>
        </Reveal>
        <LocationGrid locale={locale} compact />
      </section>
      <FinalCTA locale={locale} />
    </main>
  );
}
