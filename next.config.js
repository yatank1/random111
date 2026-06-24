/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Disable ESLint during build so warnings don't fail deployment
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Disable TypeScript errors from failing the build
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
