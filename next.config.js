/** @type {import('next').NextConfig} */
const nextConfig = {
  // Desabilitar telemetria
  telemetry: false,
  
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
  
  // Otimizações de build
  swcMinify: true,
  compress: true,
  
  // Configurações experimentais
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client", "bcryptjs", "jsonwebtoken"],
    optimizePackageImports: ["lucide-react"],
  },
  
  // Webpack config para resolver problemas
  webpack: (config, { isServer, dev }) => {
    if (!isServer) {
      config.resolve.fallback = {
        fs: false,
        net: false,
        tls: false,
        crypto: false,
      };
    }
    
    // Otimizações para produção
    if (!dev) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
            },
          },
        },
      };
    }
    
    return config;
  },
  
  // Headers de segurança
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;