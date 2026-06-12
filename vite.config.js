import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import episodesPlugin from "./vite-plugin-episodes.js";

export default defineConfig({
  plugins: [react(), tailwindcss(), episodesPlugin()],
});
