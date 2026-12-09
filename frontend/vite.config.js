import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/": "http://backend-service:3000",
      "/uploads/": "http://backend-service:3000",
    },
  },
});
