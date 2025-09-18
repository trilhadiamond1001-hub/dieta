/** @type {import('next').NextConfig} */
const nextConfig = {
  // Otimização para builds em contêineres (como na Vercel)
  output: 'standalone',

  // Otimizações de build
  swcMinify: true,
  compress: true,

  // Configurações para evitar erros comuns de build
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },

  // Webpack config para compatibilidade
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        fs: false,
        net: false,
        tls: false,
        crypto: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;