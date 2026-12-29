import { env } from "node:process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// Keep the share image on this project's domain when Vercel assigns a URL.
const domain = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
const socialPreview = {
  name: "portfolio-social-preview",
  transformIndexHtml(html) {
    if (!domain || !/^[a-z0-9.-]+$/i.test(domain)) return html;
    return html.replace('content="/profile-photo.jpg"', `content="https://${domain}/profile-photo.jpg"`);
  },
};
export default defineConfig({
  plugins: [react(), tailwindcss(), socialPreview],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});