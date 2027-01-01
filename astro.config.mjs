import {defineConfig} from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    site: "https://milkzukicozyspot.art",
    // base: "/milkzuki-art-portfolio",
    vite: {
        plugins: [tailwindcss()],
    },
});