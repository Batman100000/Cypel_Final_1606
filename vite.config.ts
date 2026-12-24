import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Without the key the site hides the contact form, so say so in the build log (names only, never values).
if (!process.env.VITE_WEB3FORMS_KEY?.trim()) {
  const similar = Object.keys(process.env).filter((name) => /web3|form/i.test(name));
  console.warn(`VITE_WEB3FORMS_KEY is not set; the contact form is hidden. Similar names: ${similar.join(", ") || "none"}`);
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
