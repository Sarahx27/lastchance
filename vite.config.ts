import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  base: "/seenjeemv2/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
