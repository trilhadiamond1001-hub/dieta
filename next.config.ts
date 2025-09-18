import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configurações essenciais para Vercel
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client", "bcryptjs", "jsonwebtoken"],
  },

  // Configurações de webpack para resolver problemas
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
      };
    }
    return config;
  },

  // Headers CORS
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
            value: "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization",
          },
        ],
      },
    ];
  },

  // Configurações de build
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  swcMinify: true,

  // Variáveis de ambiente
  env: {
    JWT_SECRET: process.env.JWT_SECRET || "",
    DATABASE_URL: process.env.DATABASE_URL || "",
  },
};

export default nextConfig;