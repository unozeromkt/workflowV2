export type Locale = "es" | "en";

export const alternateLocale = { es: "en", en: "es" } as const;

export function translator(locale: Locale) {
  return (spanish: string, english: string) => locale === "en" ? english : spanish;
}

export function localizedPath(locale: Locale, path: string) {
  return locale === "en" ? `/en${path === "/" ? "" : path}` : path;
}

export function unlocalizedPath(pathname: string) {
  return pathname.replace(/^\/en(?=\/|$)/, "").replace(/\/$/, "") || "/";
}

export function languageAlternates(locale: Locale, path: string) {
  return {
    canonical: localizedPath(locale, path),
    languages: {
      es: localizedPath("es", path),
      en: localizedPath("en", path),
      "x-default": localizedPath("es", path),
    },
  };
}

export function siteTitle(locale: Locale) {
  return translator(locale)("Workflow International | Soluciones integrales con IA", "Workflow International | End-to-end AI solutions");
}

export function openGraphLocale(locale: Locale) {
  return locale === "en" ? "en_US" : "es_ES";
}
