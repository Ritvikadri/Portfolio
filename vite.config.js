import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { PROFILE } from "./src/content/profile.js";

// Puts siteTitle / siteDescription (from src/content/profile.js) into index.html
// where it says {{SITE_TITLE}} and {{SITE_DESCRIPTION}}.  ⛔ No need to edit this file.
const escapeHtml = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const injectProfile = () => ({
  name: "inject-profile",
  transformIndexHtml: html => html
    .replace(/\{\{SITE_TITLE\}\}/g, escapeHtml(PROFILE.siteTitle))
    .replace(/\{\{SITE_DESCRIPTION\}\}/g, escapeHtml(PROFILE.siteDescription)),
});

// Content Security Policy: the built site may only load its own files and Google Fonts.
// If you add an outside service (analytics, video embed, form), allow its address here.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "connect-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");
const securityMeta = () => ({
  name: "security-meta",
  apply: "build",
  transformIndexHtml: () => [
    { tag: "meta", attrs: { "http-equiv": "Content-Security-Policy", content: CSP }, injectTo: "head-prepend" },
    { tag: "meta", attrs: { name: "referrer", content: "strict-origin-when-cross-origin" }, injectTo: "head" },
  ],
});

export default defineConfig({ base: "./", plugins: [react(), injectProfile(), securityMeta()] });
