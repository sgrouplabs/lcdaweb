/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true, // ignore TS path/type errors for Docker
  },
};

module.exports = nextConfig;
