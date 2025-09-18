/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuração para funcionar no ambiente Vercel
  assetPrefix: "",
  basePath: "",
  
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
  
  // Configurações experimentais
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client", "bcryptjs", "jsonwebtoken"],
  },
  
  // Webpack config para resolver problemas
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