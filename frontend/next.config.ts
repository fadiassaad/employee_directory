import type { NextConfig } from "next";

// Determine backend URL based on environment
const getBackendUrl = () => {
  return process.env.DOCKER_ENV === 'true' ? 'http://backend:3001' : 'http://localhost:3001';
};

const backendUrl = getBackendUrl();

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3001',
        pathname: '/uploads/**',
      }
    ],
  },
  async rewrites() {
    return [
      {
        source: '/uploads/:path*',
        destination: `${backendUrl}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;
