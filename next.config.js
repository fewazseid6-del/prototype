/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Prevent Turbopack root detection issues during build
    turbopack: { root: '.' },
    // Allow the local HTTPS origin used for mobile testing
    allowedDevOrigins: ['https://10.152.85.246:3000']
  }
}

module.exports = nextConfig
