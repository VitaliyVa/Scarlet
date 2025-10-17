// next.config.js
const DOMAIN_SERVER = 'yankees-backend-dev.starway.agency'
console.log(DOMAIN_SERVER)
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  reactStrictMode: true,
  trailingSlash: false,
  poweredByHeader: false,
  compress: true,
  images: {
    domains: [DOMAIN_SERVER],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: DOMAIN_SERVER,
        port: '',
        pathname: '/backend/media/**',
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: [{ loader: '@svgr/webpack', options: { icon: true } }],
    })
    return config
  },
}

module.exports = nextConfig
