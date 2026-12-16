import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { PROFILE } from "./src/content/profile.js";

// Puts siteTitle / siteDescription into index.html
const escapeHtml = t => String(t)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const injectProfile = () => ({
  name: "inject-profile",
  transformIndexHtml: html => html
    .replace(/\{\{SITE_TITLE\}\}/g, escapeHtml(PROFILE.siteTitle))
    .replace(/\{\{SITE_DESCRIPTION\}\}/g, escapeHtml(PROFILE.siteDescription)),
});

export default defineConfig({
  base: "/",
  plugins: [react(), injectProfile()]
});
