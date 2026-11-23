import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    // Hashed bundles go to /static so they can be cached for a year (see vercel.json)
    // without clashing with the hand-managed files in public/assets.
    assetsDir: "static",
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});
