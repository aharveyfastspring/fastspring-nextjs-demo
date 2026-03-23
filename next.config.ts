/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // No trailing slash here
  basePath: '/demos/nextjs', 
  // Must include the trailing slash here
  assetPrefix: '/demos/nextjs/', 
  images: {
    unoptimized: true,
  },
  // Ensures index.html files are created for every route
  trailingSlash: true, 
};

export default nextConfig;