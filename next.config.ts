import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
        port: '',
      },
    ],
  },
  async redirects() {
    return [
      // Core Arvix -> Breno route renames
      { source: '/arvix-for-desktop', destination: '/breno-for-desktop', permanent: true },
      { source: '/arvix-for-desktop/:path*', destination: '/breno-for-desktop/:path*', permanent: true },
      { source: '/arvix-live', destination: '/breno-live', permanent: true },
      { source: '/arvix-live/:path*', destination: '/breno-live/:path*', permanent: true },
      { source: '/download-arvix', destination: '/download-breno', permanent: true },
      { source: '/download-arvix/:path*', destination: '/download-breno/:path*', permanent: true },
      // Events Breno GO
      { source: '/events/arvix-go-2026', destination: '/events/breno-go-2026', permanent: true },
      { source: '/events/arvix-go-2025', destination: '/events/breno-go-2025', permanent: true },
      { source: '/events/arvix-go-2025-replay', destination: '/events/breno-go-2025-replay', permanent: true },
      // Compare
      { source: '/compare/arvix-vs-chatgpt-enterprise', destination: '/compare/breno-vs-chatgpt-enterprise', permanent: true },
      { source: '/compare/arvix-vs-copilot', destination: '/compare/breno-vs-copilot', permanent: true },
      { source: '/compare/arvix-vs-claude-enterprise', destination: '/compare/breno-vs-claude-enterprise', permanent: true },

    ];
  },
};

export default nextConfig;
