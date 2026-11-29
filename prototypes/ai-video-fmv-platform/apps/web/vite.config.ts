import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
const root = dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  root,
  plugins: [react()],
  server: { host: "0.0.0.0", port: 5173 },
  build: { outDir: resolve(root, "../../dist/web"), emptyOutDir: true }
});
