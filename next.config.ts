import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Otimizações para Vercel
  output: "standalone",

  // Configurações de imagem otimizadas
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        port: "",
        pathname: "/storage/v1/object/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  // Configurações experimentais estáveis
  experimental: {
    typedRoutes: false, // Desabilitado para evitar conflitos
    serverComponentsExternalPackages: ["@prisma/client", "bcryptjs", "jsonwebtoken"],
  },

  // Configurações de webpack para resolver problemas comuns
  webpack: (config, { isServer }) => {
    // Resolver problemas com módulos Node.js
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
      };
    }

    // Otimizações de bundle
    config.optimization = {
      ...config.optimization,
      splitChunks: {
        ...config.optimization.splitChunks,
        chunks: "all",
      },
    };

    return config;
  },

  // Headers de segurança
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET,OPTIONS,PATCH,DELETE,POST,PUT",
          },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization",
          },
        ],
      },
    ];
  },

  // ESLint configuração para não quebrar build
  eslint: {
    ignoreDuringBuilds: false, // Manter linting ativo para qualidade
  },

  // TypeScript configuração
  typescript: {
    ignoreBuildErrors: false, // Não ignorar erros TS
  },

  // Configurações de compilação
  swcMinify: true,

  // Configurações de ambiente otimizadas para Vercel
  env: {
    // Variáveis customizadas
    CUSTOM_KEY: process.env.CUSTOM_KEY,

    // Fallbacks para variáveis comuns
    JWT_SECRET: process.env.JWT_SECRET || "",
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || "",
    DATABASE_URL: process.env.DATABASE_URL || "",
  },

  // Configurações específicas para preview da Vercel
  ...(process.env.NODE_ENV === "development" && {
    // Configurações otimizadas para desenvolvimento
    reactStrictMode: false, // Para compatibilidade com preview
    swcMinify: false, // Desabilitar minify em dev para melhor debugging
  }),
};

export default nextConfig;