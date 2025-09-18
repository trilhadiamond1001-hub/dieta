# 🍽️ SaaS Dieta Fácil - Sistema Completo

Sistema completo de criação e gerenciamento de dietas personalizadas com área do cliente, painel administrativo e sistema de pagamentos.

## 🚀 Deploy na Vercel - Guia Completo

### **Pré-requisitos**
1. Conta na Vercel
2. Repositório no GitHub
3. Banco PostgreSQL (Vercel Postgres recomendado)

### **Passo a Passo para Deploy**

#### **1. Preparar o Repositório**
```bash
# Clone o projeto
git clone https://github.com/trilhadiamond1001-hub/app-gerar-dieta.git
cd app-gerar-dieta

# Instalar dependências
npm install --force

# Testar localmente
npm run dev
```

#### **2. Configurar Banco de Dados na Vercel**
1. Acesse [vercel.com](https://vercel.com)
2. Vá em **Storage** → **Create** → **Postgres**
3. Copie as variáveis de ambiente geradas

#### **3. Configurar Variáveis de Ambiente**
Na Vercel, vá em **Settings** → **Environment Variables** e adicione:

```env
# Database (copie da Vercel Postgres)
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...

# Authentication (gere chaves seguras)
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters
NEXTAUTH_SECRET=your-nextauth-secret-key
NEXTAUTH_URL=https://your-app-name.vercel.app

# App
NODE_ENV=production
SKIP_ENV_VALIDATION=1
```

#### **4. Deploy Automático**
1. Conecte o repositório GitHub na Vercel
2. A Vercel detectará automaticamente que é um projeto Next.js
3. O deploy será feito automaticamente

#### **5. Configurar Banco (Primeira vez)**
Após o primeiro deploy, execute no terminal da Vercel:
```bash
npx prisma db push
npx prisma db seed
```

### **Acesso ao Sistema**
- **Site:** https://your-app-name.vercel.app
- **Admin:** https://your-app-name.vercel.app/admin-panel
- **Login Admin:** admin@dietafacil.com / admin123

## 🛠️ Funcionalidades

### **👨‍💼 Painel Administrativo**
- ✅ Dashboard com métricas em tempo real
- ✅ Gestão completa de usuários (5 abas)
- ✅ Editor de dietas (HTML + estruturado)
- ✅ CRUD de planos de assinatura
- ✅ Sistema de configurações
- ✅ Logs de auditoria completos

### **👤 Área do Cliente**
- ✅ Autenticação segura (JWT)
- ✅ Construtor de dieta interativo
- ✅ Seleção de alimentos por refeição
- ✅ Visualização da dieta personalizada
- ✅ Sistema de planos e pagamentos
- ✅ Acompanhamento de status

## 🔧 Solução de Problemas

### **Deploy Falha no Build**
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install --force
npm run build
```

### **Erro de Banco de Dados**
1. Verifique se as variáveis DATABASE_URL e DIRECT_URL estão corretas
2. Execute `npx prisma db push` no terminal da Vercel
3. Execute `npx prisma generate` se necessário

### **Erro de Autenticação**
1. Verifique se JWT_SECRET tem pelo menos 32 caracteres
2. Confirme se NEXTAUTH_URL aponta para o domínio correto
3. Regenere as chaves se necessário

## 📊 Tecnologias

- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes, Prisma ORM
- **Banco:** PostgreSQL (Vercel Postgres)
- **Deploy:** Vercel
- **Autenticação:** JWT + bcrypt

## 🔒 Segurança

- ✅ Autenticação JWT segura
- ✅ Hash de senhas com bcrypt
- ✅ Controle de acesso por função (RBAC)
- ✅ Proteção de rotas
- ✅ Logs de auditoria
- ✅ Validação de dados

## 📞 Suporte

Para problemas de deploy ou dúvidas:
- **GitHub Issues:** [Criar issue](https://github.com/trilhadiamond1001-hub/app-gerar-dieta/issues)
- **Email:** suporte@dietafacil.com

---

**Sistema pronto para produção!** 🎉