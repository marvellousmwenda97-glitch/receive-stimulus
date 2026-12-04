/** @type {import('next').NextConfig} */
const repoName = '/receive-stimulus'

const nextConfig = {
  output: 'export',
  basePath: repoName,
  assetPrefix: repoName,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
