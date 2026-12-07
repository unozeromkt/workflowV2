import type { Metadata } from "next";
import { Archivo, Archivo_Black } from "next/font/google";
import { headers } from "next/headers";
import { Footer, Header, WhatsAppCTA } from "@/components/SiteChrome";
import { alternateLocale, openGraphLocale, siteTitle, translator, type Locale } from "@/data/locale";
import { getServices } from "@/data/site";
import "@/app/globals.css";

const archivo = Archivo({ variable: "--font-body", subsets: ["latin"] });
const archivoBlack = Archivo_Black({ variable: "--font-display", subsets: ["latin"], weight: "400" });

export async function getSiteMetadata(locale: Locale): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "weareworkflow.com";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const title = siteTitle(locale);
  const description = translator(locale)("ESTRATEGIA, TECNOLOGÍA Y OPERACIÓN INTELIGENTE", "STRATEGY, TECHNOLOGY AND INTELLIGENT OPERATIONS");
  return {
    metadataBase,
    title,
    description,
    icons: {
      icon: [{ url: "/favicon.png", type: "image/png", sizes: "64x62" }],
      apple: [{ url: "/apple-touch-icon.png", type: "image/png" }],
    },
    openGraph: { title, description, locale: openGraphLocale(locale), alternateLocale: [openGraphLocale(alternateLocale[locale])], images: [{ url: new URL("/og.jpg", metadataBase).toString(), width: 1536, height: 864 }] },
    twitter: { card: "summary_large_image", title, description, images: [new URL("/og.jpg", metadataBase).toString()] },
  };
}

export function SiteLayout({
  children,
  locale,
}: Readonly<{
  children: React.ReactNode;
  locale: Locale;
}>) {
  const services = getServices(locale).map(({ slug, title }) => ({ slug, title }));

  return (
    <html lang={locale}>
      <body className={`${archivo.variable} ${archivoBlack.variable}`}>
        <Header locale={locale} services={services} />
        {children}
        <Footer locale={locale} services={services} />
        <WhatsAppCTA locale={locale} />
      </body>
    </html>
  );
}
