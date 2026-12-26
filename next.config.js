const fs = require("node:fs");
const path = require("node:path");

const VISIT_COUNTER = "https://ai-project-manager.ongun-demirag.workers.dev";

// Report-only: browsers list problems in their console and block nothing.
// Once the console stays clean, rename the header to Content-Security-Policy to enforce it.
// The pages are built ahead of time, so their inline scripts (theme, analytics) need 'unsafe-inline'.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${VISIT_COUNTER} https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://client.crisp.chat`,
  "style-src 'self' 'unsafe-inline' https://client.crisp.chat",
  "img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com https://googleads.g.doubleclick.net https://www.google.com https://*.crisp.chat",
  "font-src 'self' data: https://client.crisp.chat",
  "media-src 'self' https://client.crisp.chat",
  `connect-src 'self' ${VISIT_COUNTER} https://www.googletagmanager.com https://*.google-analytics.com https://stats.g.doubleclick.net https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://www.googleadservices.com https://www.google.com https://*.crisp.chat wss://*.relay.crisp.chat`,
  "frame-src https://td.doubleclick.net https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

// Cloudflare serves the files in public/ itself: keep public/_headers in step with this list.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** Each printed thing has its own address, so its visits can be counted, and leads to this page. */
const PRINTED = {
  "/card": "/",
  "/flyer": "/resources/automation-time-calculator",
  "/sticker": "/",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Shared pages show the profile photo until "npm run share-images" has drawn their own pictures.
  env: {
    SHARE_IMAGES: fs.existsSync(path.join(__dirname, "public/images/share")) ? "yes" : "",
  },
  // Local public images work reliably on Cloudflare Workers without the Images binding.
  images: {
    unoptimized: true,
  },
  // One address for every page: https://www.ongundemirag.com, the one in the sitemap and canonical links.
  // Cloudflare reports the visitor's protocol in x-forwarded-proto.
  // Only the live domain is matched, so localhost keeps working on http.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "ongundemirag\\.com" }],
        destination: "https://www.ongundemirag.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          { type: "header", key: "x-forwarded-proto", value: "http" },
          { type: "host", value: "www\\.ongundemirag\\.com" },
        ],
        destination: "https://www.ongundemirag.com/:path*",
        permanent: true,
      },
      // Short addresses for QR codes on paper (docs/marketing/print.md). Keep each one for as long as the paper is in use.
      ...Object.entries(PRINTED).map(([source, page]) => ({
        source,
        destination: `${page}?utm_source=${source.slice(1)}&utm_medium=print`,
        permanent: false,
      })),
    ];
  },
  async headers() {
    // Public pages stay in the cache for 5 minutes; after that the browser checks for a newer version.
    const cached = [{ key: "Cache-Control", value: "public, max-age=300, must-revalidate" }];
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/", headers: cached },
      {
        source: "/:page(projects|resume|contact|faq|services|resources|glossary|press|privacy|terms|tr)",
        headers: cached,
      },
      { source: "/:section(services|resources|glossary|tr)/:page", headers: cached },
      // Answers from the server, such as payment details, are never stored.
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/stat/:region",
        destination: "https://:region.google-analytics.com/g/collect",
      },
    ];
  },
};

module.exports = nextConfig;
