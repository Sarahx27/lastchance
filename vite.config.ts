import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  base: "/", // 👈 مهم يكون الجذر فقط
  plugins: [react()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
