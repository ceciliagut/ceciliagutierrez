import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.ceciliagutierrez.me",
  output: "static",
  integrations: [
    react(),
    sitemap({ filter: (page) => !page.includes("/design-system") }),
  ],
  // Keep defaultLocale in sync with src/i18n/utils.ts
  i18n: {
    defaultLocale: "es",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    resolve: {
      alias: {
        "@": "/src",
      },
    },
  },
});
