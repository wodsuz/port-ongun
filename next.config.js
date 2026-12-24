/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Local public images work reliably on Cloudflare Workers without the Images binding.
  images: {
    unoptimized: true,
  },
  // Cloudflare reports the visitor's protocol in x-forwarded-proto.
  // Only the live domain is matched, so localhost keeps working on http.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          { type: "header", key: "x-forwarded-proto", value: "http" },
          { type: "host", value: "(?<host>(?:www\\.)?ongundemirag\\.com)" },
        ],
        destination: "https://:host/:path*",
        permanent: true,
      },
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
