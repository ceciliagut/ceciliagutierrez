import { translations, type Locale, type Translations } from "./translations";

// Keep in sync with astro.config.mjs i18n.defaultLocale
export const defaultLocale: Locale = "es";
export const locales: Locale[] = ["en", "es"];

export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}

export function getLocalePrefix(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

export function getLocalePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}/`;
}

export function getOtherLocalePath(locale: Locale): string {
  return getLocalePath(getOtherLocale(locale));
}

export function getLocaleFromPath(pathname: string): Locale {
  for (const l of locales) {
    if (l !== defaultLocale && pathname.startsWith(`/${l}`)) {
      return l;
    }
  }
  return defaultLocale;
}
