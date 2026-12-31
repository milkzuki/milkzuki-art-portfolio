import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://milkzuki.github.io",
  base: "/milkzuki-art-portfolio",
  vite: {
    plugins: [tailwindcss()],
  },
});