/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    config.optimization.minimize = true;
    return config;
  },
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
