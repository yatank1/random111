/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Allow images from local files
  webpack: (config) => {
    return config;
  },
};

module.exports = nextConfig;
