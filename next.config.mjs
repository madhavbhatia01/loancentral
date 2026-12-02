/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  staticPageGenerationTimeout: 300,
  experimental: { cpus: 2 },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  webpack: (config, { dev }) => {
    if (dev) {
      // Disable persistent packfile cache to prevent memory bloat during repeated route navigations
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
