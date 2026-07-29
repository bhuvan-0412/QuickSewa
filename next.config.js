/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  images: {
    unoptimized: true,
  },
  ...(process.env.GH_PAGES === "true"
    ? {
        output: "export",
        basePath: "/QuickSewa",
        assetPrefix: "/QuickSewa",
      }
    : {}),
  trailingSlash: true,
};

module.exports = nextConfig;
