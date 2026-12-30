import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { fileURLToPath } from "node:url"

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// The demo page. `npm run dev` to preview every component; `npm run build` makes /dist for GitHub Pages.
export default defineConfig({
  root: "demo",
  base: "./",
  publicDir: r("public"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@/lib", replacement: r("registry/default/lib") },
      { find: "@/components/ui", replacement: r("registry/default/ui") },
    ],
  },
  build: { outDir: r("dist"), emptyOutDir: true, rollupOptions: { input: [r("demo/index.html"), r("demo/system.html")] } },
})
