/** @type {import('next').NextConfig} */
const nextConfig = {
  // Desabilitar telemetria
  telemetry: false,
  
  // Configurações para melhor compatibilidade de deploy
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  
  // Otimizações básicas
  swcMinify: true,
  
  // Webpack config básico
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