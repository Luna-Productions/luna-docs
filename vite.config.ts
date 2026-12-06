import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Project site is served from https://luna-productions.github.io/luna-docs/
export default defineConfig({
  base: "/luna-docs/",
  plugins: [react()],
});
