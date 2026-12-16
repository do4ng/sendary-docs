import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { sendary } from "sendary";

import { sitemapAndLlms } from "./plugins/sitemap-llms";
import { searchIndex } from "./plugins/search-index";

export default defineConfig({
  plugins: [
    react(),
    sendary({ compileOptions: {} }),
    sitemapAndLlms(),
    searchIndex(),
  ],
});
