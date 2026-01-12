/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Use standalone output for Vercel
  output: 'standalone',
};

export default nextConfig;
