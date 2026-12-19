// Static site (plain HTML/CSS/JS in "out/"), so it can be hosted anywhere, e.g. GitHub Pages.
// For a GitHub Pages project site set BASE_PATH=/akashtv-website when building.
const basePath = process.env.BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true
};

export default nextConfig;
