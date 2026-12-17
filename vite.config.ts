import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/", // Custom domain (davidansa.com) serves from root
  build: {
    outDir: "dist",
  },
});
