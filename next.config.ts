import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/tattoo-styles', destination: '/tattoo', permanent: true }];
  },
};

export default nextConfig;
