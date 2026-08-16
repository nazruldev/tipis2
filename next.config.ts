import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['better-sqlite3'],
  outputFileTracingIncludes: {
    '/': ['./data/products.json'],
    '/*': ['./data/products.json'],
  },
};

export default nextConfig;
