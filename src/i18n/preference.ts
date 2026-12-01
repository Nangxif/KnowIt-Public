import { parseLangParam } from "./params";
import type { Locale } from "./types";

export const LOCALE_STORAGE_KEY = "knowItLocale";
export const DEFAULT_LOCALE: Locale = "zh-CN";

export function readStoredLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  try {
    return parseLangParam(window.localStorage.getItem(LOCALE_STORAGE_KEY));
  } catch {
    return null;
  }
}

/** Keep in sync with src/i18n/localeBootstrap.js */
export function matchBrowserLanguage(language: string): Locale | null {
  const value = language.trim().toLowerCase().replace(/_/g, "-");
  if (!value) return null;
  if (
    value === "zh-tw" ||
    value === "zh-hk" ||
    value === "zh-mo" ||
    value.startsWith("zh-hant") ||
    (value.startsWith("zh") && value.includes("hant"))
  ) {
    return "zh-TW";
  }
  if (value === "zh" || value.startsWith("zh-")) return "zh-CN";
  if (value === "en" || value.startsWith("en-")) return "en-US";
  return null;
}

export function localeFromBrowser(): Locale | null {
  if (typeof navigator === "undefined") return null;
  const list =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : navigator.language
        ? [navigator.language]
        : [];
  for (const language of list) {
    const match = matchBrowserLanguage(language);
    if (match) return match;
  }
  return null;
}

/** Saved choice wins. Otherwise use the browser language, then zh-CN. */
export function preferredLocale(): Locale {
  return readStoredLocale() ?? localeFromBrowser() ?? DEFAULT_LOCALE;
}
