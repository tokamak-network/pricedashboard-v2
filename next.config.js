/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages 등에 올릴 수 있는 정적 내보내기 (출력 폴더: out)
  output: 'export',
  images: { unoptimized: true },
  webpack: (config) => {
    config.resolve.fallback = { fs: false };
    return config;
  },
};

module.exports = nextConfig;
