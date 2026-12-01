import { copyFileSync, existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function injectLocaleBootstrap(): Plugin {
  const bootstrapPath = resolve(process.cwd(), "src/i18n/localeBootstrap.js");
  return {
    name: "inject-locale-bootstrap",
    transformIndexHtml(html) {
      const code = readFileSync(bootstrapPath, "utf8").trim();
      return html.replace("<!-- locale-bootstrap -->", () => `<script>${code}</script>`);
    },
  };
}

function spaFallback(): Plugin {
  return {
    name: "spa-404-fallback",
    apply: "build",
    closeBundle() {
      const distDir = resolve(process.cwd(), "dist");
      const index = join(distDir, "index.html");
      if (!existsSync(index)) return;
      copyFileSync(index, join(distDir, "404.html"));
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), injectLocaleBootstrap(), spaFallback()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
