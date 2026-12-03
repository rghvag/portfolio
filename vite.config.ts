import { defineConfig } from "vite";

// base: "./" keeps asset paths relative so it works on Vercel AND GitHub Pages.
export default defineConfig({
  base: "./",
});
