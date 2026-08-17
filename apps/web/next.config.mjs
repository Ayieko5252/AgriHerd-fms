/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  // design-tokens/types are workspace TS packages consumed directly (no prebuild).
  transpilePackages: ['@agriherd/design-tokens', '@agriherd/types'],
};

export default nextConfig;
