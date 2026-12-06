import { createMDX } from 'fumadocs-mdx/next'
import type { NextConfig } from 'next'

// 静的書き出し（Cloudflare Pages 等の静的ホスティング向け）
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  turbopack: {
    root: process.cwd()
  }
}

const withMDX = createMDX()

export default withMDX(nextConfig)
