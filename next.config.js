/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (isServer) {
      // 将原生可选模块设为外部依赖，避免 webpack 尝试打包它们
      config.externals = [
        ...config.externals,
        'bufferutil',
        'utf-8-validate',
      ];
    }
    // 也可以使用 resolve.fallback 直接标记为 false（客户端侧）
    config.resolve.fallback = {
      ...config.resolve.fallback,
      bufferutil: false,
      'utf-8-validate': false,
    };
    return config;
  },
};

module.exports = nextConfig;
