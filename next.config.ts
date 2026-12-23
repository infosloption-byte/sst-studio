import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'i.ytimg.com', pathname: '/vi/**' }],
  },
  async redirects() {
    return [{ source: '/tattoo-styles', destination: '/tattoo', permanent: true }];
  },
};

export default nextConfig;
