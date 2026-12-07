import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

async function htmlFor(pathname) {
  const response = await render(pathname);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

test("Voice24 requests product access and scopes the AI tariff correctly", async () => {
  const html = await htmlFor("/productos/voice24");
  assert.match(html, /Solicitar acceso a Voice24/);
  assert.match(html, /https:\/\/wa\.me\/573005243896\?text=[^"]*Voice24/);
  assert.match(html, /0,025/);
  assert.match(html, /Solo el componente de IA/);
  assert.doesNotMatch(html, /Instalar Voice24|workflow\.bitrix24\.es\/marketplace/);
  assert.doesNotMatch(html, /class="site-header"|class="site-footer"/);
  assert.match(html, /aria-label="Reproducir video de Voice24"/);
  assert.match(html, /src="\/products\/voice24\/voice24-explainer-es\.mp4"/);
  assert.match(html, /poster="\/products\/voice24\/voice24-video-poster\.webp"/);
  assert.doesNotMatch(html.match(/<video\b[^>]*>/)?.[0] ?? "", /autoplay/i);
  for (const file of ["home", "numbers", "pbx", "voice-ai", "history"]) {
    const path = `/products/voice24/${file}.webp`;
    assert.ok(html.includes(path), `Missing product capture: ${file}`);
    assert.equal(existsSync(join(process.cwd(), "public", path)), true);
  }
});

test("server-renders the updated home experience", async () => {
  const html = await htmlFor("/");
  assert.match(html, /<title>Workflow International \| Soluciones integrales con IA<\/title>/);
  assert.match(html, />WE ARE<\/a>/);
  assert.match(html, />Contacto<\/a>/);
  assert.match(html, /Algunas organizaciones que confían en Workflow/);
  assert.match(html, /clients\/2026\/epm\.webp/);
  assert.match(html, /clients\/2026\/comfacundi\.webp/);
  assert.match(html, /--client-logo-scale:0\.62/);
  assert.match(html, /clients\/2026\/auros\.webp/);
  assert.match(html, /clients\/2026\/uam\.svg/);
  assert.doesNotMatch(html, /clients\/fadesa\.webp/);
  assert.match(html, /INDUSTRIAS IMPLEMENTADAS/);
  assert.match(html, /industries-01-05\.webp/);
  assert.match(html, /Soluciones integrales <span>con IA<\/span> para potenciar tu empresa/);
  const hero = html.match(/<section class="hero">([\s\S]*?)<\/section>/)?.[1] ?? "";
  assert.doesNotMatch(hero, /TRANSFORMAMOS VIDAS Y MODELOS DE NEGOCIO/);
  assert.doesNotMatch(html, /Atenea Multiservicios/);
  assert.match(html, /bitrix24\.co\/partners\/\?ID=11605791/);
  assert.match(html, /class="bitrix-logo"/);
  assert.match(html, /class="bitrix-gold-partner"/);
  assert.doesNotMatch(html, /Certified Gold Partner/);
  assert.doesNotMatch(html, /<section class="section methodology-section">/);
  assert.doesNotMatch(html, /class="card-number"/);

  const heroActions = html.match(/<div class="hero-actions">([\s\S]*?)<\/div>/)?.[1] ?? "";
  assert.doesNotMatch(heroActions, /Hablar con un especialista/);
});

test("integrates methodology and international presence into WE ARE", async () => {
  const html = await htmlFor("/nosotros");
  assert.match(html, /METODOLOGÍA WORKFLOW/);
  assert.match(html, /methodology-editorial-image/);
  assert.match(html, /we-are-team\.webp/);
  assert.doesNotMatch(html, /editorial-number/);
  assert.match(html, /location-presence-layout/);
  assert.doesNotMatch(html, /contact-country-chips/);
  assert.match(html, /Medellín/);
  assert.match(html, /Buenos Aires/);
});

test("renders sector client logos and Bitrix partner proof", async () => {
  const experience = await htmlFor("/experiencia");
  assert.match(experience, /industry-clients/);
  assert.match(experience, /Cajamag/);
  assert.match(experience, /Alcaldía de Medellín/);
  assert.match(experience, /Alcaldía Mayor de Tunja/);
  assert.match(experience, /industry-card-image/);
  assert.match(experience, /industry-clients-track/);
  assert.match(experience, /industry-clients-group/);
  const experienceLogoPaths = [...experience.matchAll(/src="(\/experience-logos\/[a-z0-9/-]+\.webp)"/g)].map((match) => match[1]);
  const uniqueExperienceLogoPaths = [...new Set(experienceLogoPaths)];
  assert.equal(uniqueExperienceLogoPaths.length, 76);
  for (const logoPath of uniqueExperienceLogoPaths) {
    assert.equal(existsSync(join(process.cwd(), "public", logoPath)), true, `Missing experience logo: ${logoPath}`);
  }
  assert.match(experience, /experience-logos\/cajas-compensacion\/01\.webp/);
  assert.match(experience, /experience-logos\/educacion\/06\.webp/);
  assert.match(experience, /experience-logos\/servicios\/01\.webp/);
  assert.match(experience, /experience-logos\/servicios\/05\.webp/);
  assert.match(experience, /experience-logos\/construccion\/05\.webp/);
  assert.doesNotMatch(experience, /WEAREWORKFLOW_2026E/);
  assert.match(experience, />SERVICIOS</);
  assert.doesNotMatch(experience, />DEPORTE</);
  assert.match(experience, /AKUO Operación de Equipos/);
  assert.match(experience, /Primer/);
  assert.match(experience, /Viajes y Viajes/);
  assert.match(experience, /Root\+Co/);

  const crm = await htmlFor("/servicios/crm-software-rpa");
  assert.match(crm, /service-bitrix-badge/);
  assert.match(crm, /class="service-bitrix-logo"/);
  assert.match(crm, /class="service-bitrix-gold"/);
  assert.match(crm, /alt="Gold Partner"/);
  assert.match(crm, /bitrix24-gold-partner\.webp/);
  assert.match(crm, /bitrix24-certified-gold-partner\.webp/);
  assert.match(crm, /service-visual/);
  assert.doesNotMatch(crm, /<span>01<\/span>/);
  assert.match(crm, /bitrix24\.co\/partners\/\?ID=11605791/);

  const artificialIntelligence = await htmlFor("/servicios/inteligencia-artificial");
  for (const image of [
    "sales-front-office.webp",
    "hr-tech.webp",
    "finance-legal.webp",
    "intelligent-workflows.webp",
    "field-iot.webp",
    "executive-analytics.webp",
  ]) {
    assert.match(artificialIntelligence, new RegExp(image.replace(".", "\\.")));
  }
  assert.match(artificialIntelligence, /<title>Workflow International \| Soluciones integrales con IA<\/title>/);
});

test("renders the reorganized contact form and flag locations", async () => {
  const html = await htmlFor("/contacto");
  assert.match(html, /Transformemos tu negocio con IA especializada/);
  assert.match(html, /location-flag/);
  assert.match(html, /contact-country-chips/);
  assert.match(html, /Estrategia global, acompañamiento cercano/);
  assert.match(html, /mailto:info@weareworkflow\.com/);
  assert.match(html, /info@weareworkflow\.com/);
  assert.doesNotMatch(html, /01 \/ PRIMER CONTACTO/);
  assert.doesNotMatch(html, /UNA RED · OCHO CIUDADES/);
  assert.doesNotMatch(html, /WEAREWORKFLOW\.COM/);
});

test("renders English pages with reciprocal language links and localized navigation", async () => {
  const pages = [
    ["/", /End-to-end <span>AI solutions<\/span> for your business/],
    ["/nosotros", /THE WORKFLOW METHODOLOGY/],
    ["/servicios", /THE WORKFLOW APPROACH/],
    ["/servicios/inteligencia-artificial", /PREDICTIVE MAINTENANCE AND CONTROL/],
    ["/servicios/crm-software-rpa", /Sales Funnel Automation/],
    ["/servicios/ai-websites-ecommerce", /DYNAMIC PRODUCT RECOMMENDATIONS/],
    ["/servicios/smart-bpo", /OUTSOURCING SPECIALISTS/],
    ["/servicios/consultoria-interdisciplinar", /Strategic direction and corporate governance/],
    ["/experiencia", /INDUSTRIES WE SERVE/],
    ["/contacto", /Send via WhatsApp/],
    ["/productos/aibot24", /Schedule meetings/],
    ["/productos/wapp24", /Choose your billing period/],
    ["/productos/voice24", /Request access to Voice24/],
  ];

  for (const [path, englishCopy] of pages) {
    const englishPath = path === "/" ? "/en" : `/en${path}`;
    const [spanish, english] = await Promise.all([htmlFor(path), htmlFor(englishPath)]);
    assert.match(spanish, /<html lang="es">/);
    assert.match(english, /<html lang="en">/);
    assert.ok(spanish.includes(`href="${englishPath}" hrefLang="en"`), path);
    assert.ok(english.includes(`href="${path}" hrefLang="es"`), englishPath);
    assert.equal(new URL(english.match(/rel="canonical" href="([^"]+)"/)?.[1]).pathname, englishPath);
    assert.equal(new URL(english.match(/rel="alternate" href="([^"]+)" hreflang="en"/)?.[1]).pathname, englishPath);
    assert.equal(new URL(english.match(/rel="alternate" href="([^"]+)" hreflang="es"/)?.[1]).pathname, path);
    assert.match(english, englishCopy, englishPath);

    if (path.startsWith("/productos/")) {
      assert.doesNotMatch(english, /class="site-header"|class="site-footer"/);
      const product = path.split("/").at(-1);
      const subtitlesPath = `/products/${product}/explainer-en.vtt`;
      const englishTrack = english.match(/<track\b[^>]*>/)?.[0] ?? "";
      const spanishTrack = spanish.match(/<track\b[^>]*>/)?.[0] ?? "";
      assert.ok(englishTrack.includes(`src="${subtitlesPath}" srcLang="en" label="English"`));
      assert.ok(spanishTrack.includes(`src="${subtitlesPath}" srcLang="en" label="English"`));
      assert.match(englishTrack, /\bdefault=/);
      assert.doesNotMatch(spanishTrack, /\bdefault=/);
      assert.ok(existsSync(join(process.cwd(), "public", subtitlesPath)));
    } else {
      assert.ok(english.includes('href="/en/contacto"'), englishPath);
    }
  }
});
