import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// The Web3Forms key is saved in Vercel as CYPE and stays on the server (api/lead.ts hands it out
// after its checks). The build only learns whether a key exists: without one it hides the form.
const formKey = (process.env.VITE_WEB3FORMS_KEY || process.env.CYPE || "").trim();
const hasKey = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(formKey);
if (!hasKey) console.warn(`The Web3Forms key (CYPE) is ${formKey ? "not a valid key" : "missing"}: the contact form cannot send.`);
// Previews show the form even without a key, so the checks in front of it can be tested.
if (hasKey || process.env.VERCEL_ENV === "preview") {
  process.env.VITE_CONTACT_FORM = "on";
} else {
  delete process.env.VITE_CONTACT_FORM;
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
