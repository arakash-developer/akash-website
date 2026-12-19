// Deployed on Vercel as a normal server build (not a static export) so /api/connect
// (the phone <-> PC pairing relay) can run as a serverless function.
const basePath = process.env.BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true
};

export default nextConfig;
