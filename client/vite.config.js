
import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          const inPackage = (name) =>
            id.includes(`/node_modules/${name}/`);

          // React core
          if (
            inPackage("react") ||
            inPackage("react-dom") ||
            inPackage("scheduler")
          ) {
            return "react-vendor";
          }

          // React Router
          if (
            inPackage("react-router") ||
            inPackage("react-router-dom") ||
            inPackage("@remix-run/router")
          ) {
            return "router-vendor";
          }

          // Redux
          if (
            inPackage("@reduxjs/toolkit") ||
            inPackage("redux") ||
            inPackage("react-redux") ||
            inPackage("redux-thunk") ||
            inPackage("reselect")
          ) {
            return "redux-vendor";
          }

          // Axios
          if (inPackage("axios")) {
            return "axios-vendor";
          }
        },
      },
    },
  },
});
