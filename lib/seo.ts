import { locales } from "@/lib/i18n/config";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bedouintrails.com"
).replace(/\/+$/, "");

/**
 * Returns every locale for which a blog post has translated content.
 * English is always included; Arabic requires a non-empty titleAr; all
 * other locales require an entry in the titleI18n JSON object.
 */
export function getTranslatedLocales(blog: {
  titleAr?: string | null;
  titleI18n?: unknown;
}): string[] {
  return locales.filter((loc) => {
    if (loc === "en") return true;
    if (loc === "ar") return !!blog.titleAr;
    const i18n = blog.titleI18n as Record<string, string> | null | undefined;
    return !!(i18n?.[loc]);
  });
}

/**
 * Returns every locale for which a trip has translated content.
 * English is always included; Arabic requires a non-empty nameAr; all
 * other locales require an entry in the nameI18n JSON object.
 */
export function getTripTranslatedLocales(trip: {
  nameAr?: string | null;
  nameI18n?: unknown;
}): string[] {
  return locales.filter((loc) => {
    if (loc === "en") return true;
    if (loc === "ar") return !!trip.nameAr;
    const i18n = trip.nameI18n as Record<string, string> | null | undefined;
    return !!(i18n?.[loc]);
  });
}

/**
 * Builds the Next.js `alternates` metadata block.
 * Pass `includedLocales` to restrict hreflang to a subset (e.g. only
 * locales that have actual translated content for a blog post).
 */
export function buildAlternates(
  path: string,
  locale: string,
  includedLocales?: readonly string[],
) {
  const suffix = path === "/" ? "" : path;
  const supported = includedLocales ?? locales;
  const languages: Record<string, string> = {};
  for (const loc of supported) {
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
