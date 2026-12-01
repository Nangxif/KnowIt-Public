import type { Locale } from "./types";

export const LOCALE_PREFIX: Record<Locale, string> = {
  "zh-CN": "/zh-CN",
  "zh-TW": "/zh-TW",
  "en-US": "/en-US",
};

const CANONICAL_PREFIXES: readonly { prefix: string; locale: Locale }[] = [
  { prefix: "/zh-CN", locale: "zh-CN" },
  { prefix: "/zh-TW", locale: "zh-TW" },
  { prefix: "/en-US", locale: "en-US" },
];

function matchesPrefix(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function findPrefix(
  pathname: string,
  prefixes: readonly { prefix: string; locale: Locale }[],
) {
  return prefixes.find((entry) => matchesPrefix(pathname, entry.prefix)) ?? null;
}

function trimTrailingSlash(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

export function stripLocalePrefix(pathname: string): string {
  const path = pathname || "/";
  const match = findPrefix(path, CANONICAL_PREFIXES);
  if (!match) return path.startsWith("/") ? path : `/${path}`;
  if (path === match.prefix) return "/";
  return path.slice(match.prefix.length) || "/";
}

export function localeFromPathname(pathname: string): Locale | null {
  return findPrefix(pathname, CANONICAL_PREFIXES)?.locale ?? null;
}

export function localizePath(path: string, locale: Locale): string {
  const hashIndex = path.indexOf("#");
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const queryIndex = withoutHash.indexOf("?");
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : "";
  const pathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  const bare = stripLocalePrefix(pathname || "/");
  const prefix = LOCALE_PREFIX[locale];
  const localized = bare === "/" ? prefix || "/" : `${prefix}${bare}`;
  return `${localized}${query}${hash}`;
}

export function isCanonicalLocalePath(pathname: string) {
  const canonical = findPrefix(pathname, CANONICAL_PREFIXES);
  if (!canonical) return false;
  return (
    trimTrailingSlash(localizePath(pathname, canonical.locale)) ===
    trimTrailingSlash(pathname)
  );
}

export function isPromoPath(pathname: string) {
  const bare = stripLocalePrefix(pathname);
  return bare === "/promo" || bare.startsWith("/promo/");
}
