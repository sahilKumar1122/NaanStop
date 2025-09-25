/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
  },
  
  // Configure shorter build paths to avoid Windows path length issues
  distDir: '.next',
  generateBuildId: () => 'build',
  
  // Enable experimental features for better path handling
  experimental: {
    outputFileTracingRoot: process.cwd(),
  },
  
  // Configure webpack for better path handling
  webpack: (config, { isServer }) => {
    // Reduce path lengths in output
    config.output.filename = isServer 
      ? '[name].js' 
      : 'static/js/[name].[chunkhash:8].js';
    
    config.output.chunkFilename = isServer 
      ? '[name].js' 
      : 'static/js/[name].[chunkhash:8].chunk.js';
    
    return config;
  },
}

module.exports = nextConfig
