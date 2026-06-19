import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
// In production the site is served from https://kaiolsa.github.io/luciana/
// so we need the "/luciana/" base. In dev we keep "/" for convenience.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/luciana/" : "/",
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
}));
