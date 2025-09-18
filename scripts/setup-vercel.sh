#!/bin/bash

echo "🔧 Configurando projeto para deploy na Vercel..."

# Remover arquivos de lock do pnpm
echo "📦 Removendo arquivos do pnpm..."
rm -f pnpm-lock.yaml
rm -f yarn.lock

# Limpar node_modules
echo "🧹 Limpando node_modules..."
rm -rf node_modules

# Instalar dependências com npm
echo "📥 Instalando dependências com npm..."
npm install --legacy-peer-deps

# Gerar cliente Prisma
echo "🗄️ Gerando cliente Prisma..."
npx prisma generate

echo "✅ Projeto configurado para Vercel!"
echo "🚀 Agora você pode fazer deploy na Vercel"