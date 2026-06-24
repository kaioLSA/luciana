import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
// The base path depends on where the site is hosted:
//   - GitHub Pages  -> served from https://kaiolsa.github.io/luciana/  (base "/luciana/")
//   - HostGator     -> served from the subdomain root, e.g. links.seudominio.com  (base "/")
// You can override it with the VITE_BASE env var (used by the "build:hostgator" script).
export default defineConfig(({ command }) => ({
  base: process.env.VITE_BASE ?? (command === "build" ? "/luciana/" : "/"),
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
}));
