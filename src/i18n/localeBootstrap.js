/* Keep browser matching in sync with src/i18n/preference.ts */
(function () {
  var PREFIXES = [
    { prefix: "/zh-CN", locale: "zh-CN" },
    { prefix: "/zh-TW", locale: "zh-TW" },
    { prefix: "/en-US", locale: "en-US" },
  ];

  function matches(path, prefix) {
    return path === prefix || path.indexOf(prefix + "/") === 0;
  }

  function find(path, list) {
    for (var i = 0; i < list.length; i++) {
      if (matches(path, list[i].prefix)) return list[i];
    }
    return null;
  }

  function looksLikeFile(path) {
    var segment = path.split("/").pop() || "";
    return segment.indexOf(".") !== -1;
  }

  function trimSlash(path) {
    if (path.length > 1 && path.charAt(path.length - 1) === "/") {
      return path.slice(0, -1);
    }
    return path;
  }

  function strip(path) {
    var found = find(path, PREFIXES);
    if (!found) return path.charAt(0) === "/" ? path : "/" + path;
    if (path === found.prefix) return "/";
    return path.slice(found.prefix.length) || "/";
  }

  function localize(path, locale) {
    var bare = strip(path);
    var prefix = "/" + locale;
    return bare === "/" ? prefix : prefix + bare;
  }

  function parseStored(value) {
    if (!value) return null;
    var normalized = String(value).trim();
    if (normalized === "zh-CN" || normalized === "zh-TW" || normalized === "en-US") {
      return normalized;
    }
    normalized = normalized.toLowerCase();
    if (normalized === "zh" || normalized === "zh-cn" || normalized === "cn") return "zh-CN";
    if (normalized === "zh-tw" || normalized === "tw") return "zh-TW";
    if (normalized === "en" || normalized === "en-us") return "en-US";
    return null;
  }

  function matchBrowser(language) {
    var value = String(language || "")
      .trim()
      .toLowerCase()
      .replace(/_/g, "-");
    if (!value) return null;
    if (
      value === "zh-tw" ||
      value === "zh-hk" ||
      value === "zh-mo" ||
      value.indexOf("zh-hant") === 0 ||
      (value.indexOf("zh") === 0 && value.indexOf("hant") !== -1)
    ) {
      return "zh-TW";
    }
    if (value === "zh" || value.indexOf("zh-") === 0) return "zh-CN";
    if (value === "en" || value.indexOf("en-") === 0) return "en-US";
    return null;
  }

  function preferred() {
    try {
      var stored = parseStored(localStorage.getItem("knowItLocale"));
      if (stored) return stored;
    } catch (e) {}
    var list =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var match = matchBrowser(list[i]);
      if (match) return match;
    }
    return "zh-CN";
  }

  function htmlLang(locale) {
    return locale === "en-US" ? "en" : locale;
  }

  function go(path, locale) {
    var nextPath = localize(path, locale);
    if (trimSlash(nextPath) === trimSlash(path)) return;
    location.replace(nextPath + location.search + location.hash);
  }

  try {
    var path = location.pathname || "/";
    if (looksLikeFile(path)) return;
    var canonical = find(path, PREFIXES);
    if (canonical) {
      document.documentElement.lang = htmlLang(canonical.locale);
      go(path, canonical.locale);
      return;
    }
    var locale = preferred();
    document.documentElement.lang = htmlLang(locale);
    go(path, locale);
  } catch (e) {}
})();
