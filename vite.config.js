import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base relative : fonctionne aussi bien à la racine d'un domaine
// que sous https://<pseudo>.github.io/<nom-du-depot>/
export default defineConfig({
  plugins: [react()],
  base: "./",
});
