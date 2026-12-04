/** @type {import('next').NextConfig} */
const repoName = '/receive-stimulus'
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === 'true'
const deploymentPath = isGitHubPagesBuild ? repoName : ''

const nextConfig = {
  output: 'export',
  basePath: deploymentPath,
  assetPrefix: deploymentPath,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
