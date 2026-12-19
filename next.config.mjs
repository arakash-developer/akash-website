// Deployed on Vercel as a normal server build (not a static export) so /api/connect
// (the phone <-> PC pairing relay) can run as a serverless function.
const basePath = process.env.BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // false, not the (now-default) true: a trailing-slash redirect on /api/connect would
  // silently drop the PC's plain POST (it doesn't follow redirects).
  trailingSlash: false
};

export default nextConfig;
