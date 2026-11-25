/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Local public images work reliably on Cloudflare Workers without the Images binding.
  images: {
    unoptimized: true,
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
