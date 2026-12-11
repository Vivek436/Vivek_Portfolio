import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Split big vendors so they cache independently of app code.
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (/[\\/](gsap|@gsap|lenis)[\\/]/.test(id)) return "anim-gsap";
          if (/[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return "anim-motion";
          if (/[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "react";
        },
      },
    },
  },
});
