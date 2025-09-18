#!/bin/bash

echo "🔧 Configurando projeto para deploy na Vercel..."

# Remover arquivos de lock problemáticos
echo "📦 Limpando arquivos de lock..."
rm -f pnpm-lock.yaml
rm -f package-lock.json

# Limpar node_modules
echo "🧹 Limpando node_modules..."
rm -rf node_modules

# Instalar dependências com yarn
echo "📥 Instalando dependências com yarn..."
yarn install

# Gerar cliente Prisma
echo "🗄️ Gerando cliente Prisma..."
yarn prisma generate

echo "✅ Projeto configurado para Vercel com Yarn!"
echo "🚀 Agora você pode fazer deploy na Vercel"