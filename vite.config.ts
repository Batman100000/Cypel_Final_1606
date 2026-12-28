import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// The Web3Forms key is saved in Vercel as CYPE and stays on the server (api/lead.ts hands it out
// after its checks). The build only learns whether a key exists: without one it hides the form.
const formKey = (process.env.VITE_WEB3FORMS_KEY || process.env.CYPE || "").trim();
if (/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(formKey)) {
  process.env.VITE_CONTACT_FORM = "on";
} else {
  delete process.env.VITE_CONTACT_FORM;
  console.warn(`Contact form hidden: the Web3Forms key (CYPE) is ${formKey ? "not a valid key" : "missing"}.`);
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
