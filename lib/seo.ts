import { locales } from "@/lib/i18n/config";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bedouintrails.com"
).replace(/\/+$/, "");

export function buildAlternates(path: string, locale: string) {
  const suffix = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[loc] = `${SITE_URL}/${loc}${suffix}`;
  }
  languages["x-default"] = `${SITE_URL}/en${suffix}`;
  return {
    canonical: `${SITE_URL}/${locale}${suffix}`,
    languages,
  };
}

/** Maps a next-intl locale code to its OpenGraph locale string. */
const OG_LOCALE_MAP: Record<string, string> = {
  ar: "ar_EG",
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
  es: "es_ES",
  it: "it_IT",
  nl: "nl_NL",
  pt: "pt_PT",
  zh: "zh_CN",
};

export function ogLocale(locale: string): string {
  return OG_LOCALE_MAP[locale] ?? "en_US";
}

/** Returns all OG alternate locale strings except the current one. */
export function ogAlternateLocales(locale: string): string[] {
  return Object.entries(OG_LOCALE_MAP)
    .filter(([k]) => k !== locale)
    .map(([, v]) => v);
}
