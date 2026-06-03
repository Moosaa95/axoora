import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "./",
  preview: {
    allowedHosts: [
      "axoora-landing-web-hrbw2.ondigitalocean.app",
      "axoora.ai",
      "www.axoora.ai"
    ],
  },
  css: {
    postcss: {
      plugins: [tailwind()],
    },
  },
});
