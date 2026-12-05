import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { contentCatalogue } from "./src/catalogue/build/vitePlugin.ts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    contentCatalogue(fileURLToPath(new URL("./content", import.meta.url))),
  ],
});
