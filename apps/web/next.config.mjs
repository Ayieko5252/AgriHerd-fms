/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // design-tokens/types are workspace TS packages consumed directly (no prebuild).
  transpilePackages: ['@agriherd/design-tokens', '@agriherd/types'],
};

export default nextConfig;
