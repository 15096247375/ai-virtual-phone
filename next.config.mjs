/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { dev }) => {
    // 生产构建时禁用 Webpack 持久化缓存，避免超出 Cloudflare Pages 的 25 MiB 文件限制
    if (!dev) {
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
