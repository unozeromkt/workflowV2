import Link from "next/link";
import { ArrowUpRight, BrainCircuit, ChartNoAxesCombined, CircleDollarSign, CloudCog, Compass, Cpu, Headset, ShoppingCart, Sparkles, Unplug, Workflow } from "lucide-react";
import { FinalCTA } from "@/components/FinalCTA";
import { HeroLottie } from "@/components/HeroLottie";
import { IndustryMarquee } from "@/components/IndustryMarquee";
import { ClientLogo } from "@/components/ClientLogo";
import { Reveal } from "@/components/Reveal";
import { clients, getServices, technologyNames } from "@/data/site";
import { translator, localizedPath, languageAlternates, type Locale } from "@/data/locale";
import type { Metadata } from "next";

const serviceIcons = [BrainCircuit, Workflow, ShoppingCart, Headset, Compass];
const problemIcons = [Unplug, CircleDollarSign, ChartNoAxesCombined];
export function getMetadata(locale: Locale): Metadata {
  return { alternates: languageAlternates(locale, "/") };
}

export function Home({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <main>
      <section className="hero">
        <div className="hero-noise" />
        <div className="hero-copy">
          <h1>{t("Soluciones integrales ", "End-to-end ")}<span>{t("con IA", "AI solutions")}</span>{t(" para potenciar tu empresa", " for your business")}</h1>
          <p className="hero-lead">{t("Diseñamos soluciones a la medida que integran estrategia focalizada y tecnología impulsada por inteligencia artificial que se adapta a las necesidades y desafíos de las industrias, transformando su operación e impulsando su crecimiento.", "We design tailored solutions that combine focused strategy with AI-powered technology to meet the needs of your industry, transform your operations and support your growth.")}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href={localizedPath(locale, "/servicios")}>{t("Conoce nuestras soluciones ", "Explore our solutions ")}<ArrowUpRight size={18} /></Link>
          </div>
        </div>
        <HeroLottie locale={locale} />
      </section>

      <section className="signal-strip" aria-label={t("Enfoque Workflow", "The Workflow approach")}>
        <div className="signal-strip-inner">
          {[
            ["01", t("INTELIGENCIA ARTIFICIAL", "ARTIFICIAL INTELLIGENCE"), "/servicios/inteligencia-artificial"],
            ["02", "SOFTWARE & RPA", "/servicios/crm-software-rpa"],
            ["03", "SMART BPO", "/servicios/smart-bpo"],
            ["04", t("CONSULTORÍA", "CONSULTING"), "/servicios/consultoria-interdisciplinar"],
          ].map(([number, title, href]) => (
            <Link className="signal-service" href={href} key={number}>
              <span>{number}</span><p>{title}</p><ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="client-marquee" aria-labelledby="client-marquee-title">
        <div className="client-marquee-heading">
          <span>{t("TRAYECTORIA", "TRACK RECORD")}</span>
          <h2 id="client-marquee-title">{t("Algunas organizaciones que confían en Workflow", "Organizations that trust Workflow")}</h2>
        </div>
        <div className="client-marquee-window">
          <div className="client-marquee-track">
            {[0, 1].map((copy) => (
              <div className="client-marquee-group" aria-hidden={copy === 1} key={copy}>
                {clients.map((client) => (
                  <ClientLogo client={client} decorative={copy === 1} key={`${copy}-${client.name}`} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <IndustryMarquee locale={locale} />

      <section className="section gap-section">
        <Reveal className="gap-layout">
          <div className="section-intro">
            <p className="section-kicker">{t("LA BRECHA TECNOLÓGICA", "THE TECHNOLOGY GAP")}</p>
            <h2>{t("EL COSTO DE LA FALSA DIGITALIZACIÓN", "THE COST OF INCOMPLETE DIGITALIZATION")}</h2>
            <p className="section-copy">{t("Las empresas malgastan casi la mitad de su jornada intentando coordinar herramientas desconectadas y corrigiendo tareas repetitivas.", "Companies waste nearly half their workday coordinating disconnected tools and fixing repetitive tasks.")}</p>
          </div>
          <div className="stat-panel"><strong>40%</strong><span>{t("DE TIEMPO PERDIDO", "OF TIME LOST")}</span></div>
        </Reveal>
        <div className="problem-grid">
          {[
            [t("Herramientas aisladas:", "Isolated tools:"), t("Recursos tecnologicos usados como \"islas\" , duplicando el trabajo sin generar un impacto positivo real.", "Disconnected systems duplicate work without delivering meaningful results.")],
            [t("Fugas de capital:", "Lost capital:"), t("La falta de integralidad mantiene la dependencia en procesos manuales propensos al error.", "Disconnected systems keep teams dependent on error-prone manual processes.")],
            [t("Decisiones a ciegas:", "Decisions without visibility:"), t("Datos fragmentados que impiden aprovechar el análisis predictivo para la toma asertiva de decisiones.", "Fragmented data keeps teams from using predictive analytics to make better decisions.")],
          ].map(([title, text], index) => {
            const Icon = problemIcons[index];
            return <Reveal className="problem-card" key={title}><Icon /><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></Reveal>;
          })}
        </div>
        <Reveal className="statement"><Sparkles /><p>{t("Tener Inteligencia Artificial en tu compañía no garantiza eficiencia, el adoptar herramientas sin estrategia solo digitaliza el caos operativo.", "AI alone does not guarantee efficiency. Adopting tools without a strategy only digitizes existing operational problems.")}</p></Reveal>
      </section>

      <section className="dark-section about-section">
        <Reveal className="about-layout">
          <div className="big-word" aria-hidden="true">WE<br />ARE</div>
          <div className="about-copy">
            <p>{t("Somos una compañía dedicada a potencializar la productividad e impulsar la transformación tecnológica de los modelos de negocio. Nuestro objetivo principal es liberar el máximo potencial de los equipos de trabajo, dejando que la Inteligencia Artificial asuma la carga operativa, mientras el talento humano aporta el criterio estratégico que marca la diferencia.", "We help companies improve productivity and transform how they operate. Our goal is to give teams room to do their best work by letting AI handle routine operations while people apply the strategic judgment that makes the difference.")}</p>
            <p>{t("Digitalizamos y optimizamos flujos de trabajo en áreas específicas o transversalmente en las organizaciones, entendiendo sus necesidades y apartir de nuestra experiencia interdisciplinar acompañamos las empresas a adoptar soluciones tecnológicas especializadas que den solución a sus problematicas.", "We digitize and optimize workflows within specific departments or across the organization. We draw on experience across disciplines to understand what companies need and help them adopt technology that solves their specific challenges.")}</p>
            <Link className="text-link" href={localizedPath(locale, "/nosotros")}>{t("Conocer más ", "Learn more ")}<ArrowUpRight size={17} /></Link>
          </div>
          <div className="human-loop">
            <Cpu />
            <span>{t("VISIÓN", "VISION")}</span>
            <h3>HUMAN IN THE LOOP</h3>
            <p>{t("Modelo operativo donde la IA procesa, aprende y escala tareas repetitivas, mientras el talento humano valida, toma decisiones críticas y garantiza la calidad del servicio.", "An operating model where AI processes, learns and scales repetitive tasks, while people validate the results, make critical decisions and ensure service quality.")}</p>
            <b>{t("IMPACTO DIRECTO", "DIRECT IMPACT")}</b>
            <p>{t("Reducción de gastos operativos (OPEX) y estandarización total de la calidad en cada interacción con el cliente.", "Lower operating expenses (OPEX) and consistent quality in every customer interaction.")}</p>
          </div>
        </Reveal>
      </section>

      <section className="section services-section">
        <Reveal className="section-heading-row">
          <div><p className="section-kicker">{t("SERVICIOS", "SERVICES")}</p><h2>{t("ENFOQUE WORKFLOW", "THE WORKFLOW APPROACH")}</h2></div>
          <p>{t("Implementamos soluciones a la medida para cada modelo de negocio.", "We tailor solutions to each business model.")}</p>
        </Reveal>
        <div className="service-grid">
          {getServices(locale).map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <Reveal className={`service-card service-card-${index + 1}`} key={service.slug}>
                <Link href={localizedPath(locale, `/servicios/${service.slug}`)}>
                  <Icon />
                  <h3>{service.title}</h3><ArrowUpRight className="card-arrow" />
                </Link>
              </Reveal>
            );
          })}
        </div>
        <Link className="text-link dark-link" href={localizedPath(locale, "/servicios")}>{t("Ver servicios ", "Explore services ")}<ArrowUpRight size={17} /></Link>
      </section>

      <section className="tech-section">
        <Reveal className="tech-heading"><CloudCog /><div><p className="section-kicker">{t("EXPERIENCIA CERTIFICADA", "CERTIFIED EXPERTISE")}</p><h2>{t("ESPECIALISTAS EN LA TECNOLOGÍA QUE LIDERA AL MUNDO", "EXPERTS IN WORLD-LEADING TECHNOLOGY")}</h2></div></Reveal>
        <div className="marquee"><div>{[...technologyNames, ...technologyNames].map((name, index) => <span key={`${name}-${index}`}>{name}</span>)}</div></div>
      </section>

      <FinalCTA locale={locale} />
    </main>
  );
}
