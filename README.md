# 🍽️ SaaS Dieta Fácil - Sistema Completo

Sistema completo de criação e gerenciamento de dietas personalizadas com área do cliente, painel administrativo e sistema de pagamentos.

## 🚀 Funcionalidades Principais

### 👤 **Área do Cliente**
- ✅ Autenticação segura (JWT)
- ✅ Construtor de dieta interativo
- ✅ Seleção de alimentos por refeição
- ✅ Visualização da dieta personalizada
- ✅ Sistema de planos e pagamentos
- ✅ Acompanhamento de status

### 👨‍💼 **Painel Administrativo**
- ✅ Dashboard com métricas em tempo real
- ✅ Gestão completa de usuários
- ✅ Editor de dietas (HTML + Estruturado)
- ✅ CRUD de planos de assinatura
- ✅ Sistema de configurações
- ✅ Logs de auditoria completos

### 🔐 **Segurança e RBAC**
- ✅ Controle de acesso por função (USER/ADMIN)
- ✅ Proteção de rotas
- ✅ Logs de auditoria
- ✅ Soft delete
- ✅ Validação de dados

## 🛠️ Stack Tecnológica

### **Frontend**
- **Next.js 15** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Shadcn/UI** - Componentes
- **Lucide React** - Ícones

### **Backend**
- **Next.js API Routes** - API REST
- **Prisma** - ORM
- **PostgreSQL** - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas

### **Infraestrutura**
- **Vercel** - Deploy e hosting
- **Vercel Postgres** - Banco de dados

## 📊 Modelagem de Dados

### **Tabelas Principais**

```sql
-- Usuários
users: id, name, email, password, role, is_active, created_at, updated_at, deleted_at

-- Planos
plans: id, name, price, description, features, checkout_url, is_active, sort_order

-- Planos dos Usuários
user_plans: id, user_id, plan_id, plan_active, started_at, ends_at

-- Questionários
questionnaires: id, user_id, answers(json), updated_at

-- Dietas
diets: id, user_id, diet_html, diet_online_url, diet_active, structure_json, totals_json, updated_by

-- Logs de Auditoria
audit_logs: id, actor_admin_id, user_id, action, payload(json), created_at

-- Configurações
settings: id, key, value(json), created_at, updated_at
```

## 🔄 Estados e Regras de Negócio

### **Estados do Usuário**
- `plan_active`: boolean → Controla se o usuário tem plano ativo
- `diet_active`: boolean → Controla se a dieta está publicada

### **Regras de Exibição**
- `plan_active = false` → Usuário não vê dieta (mesmo se existir)
- `plan_active = true + diet_active = false` → "Dieta sendo preparada"
- `plan_active = true + diet_active = true` → Dieta liberada

## 🌐 API Endpoints

### **Admin - Dashboard**
```
GET /api/admin/metrics - Métricas do dashboard
```

### **Admin - Usuários**
```
GET /api/admin/users?query=&filters=&page= - Lista usuários
GET /api/admin/users/:id - Detalhe do usuário
PUT /api/admin/users/:id - Atualizar dados
DELETE /api/admin/users/:id - Soft delete
PUT /api/admin/users/:id/role - Alterar perfil (USER/ADMIN)
PUT /api/admin/users/:id/plan - Gerenciar plano
PUT /api/admin/users/:id/diet - Gerenciar dieta
```

### **Admin - Planos**
```
GET /api/admin/plans - Listar planos
POST /api/admin/plans - Criar plano
PUT /api/admin/plans/:id - Atualizar plano
DELETE /api/admin/plans/:id - Excluir plano
```

### **Admin - Configurações**
```
GET /api/admin/settings - Buscar configurações
PUT /api/admin/settings - Atualizar configurações
```

### **Admin - Logs**
```
GET /api/admin/logs?userId=&action=&page= - Logs de auditoria
```

## 🚀 Como Executar

### **1. Pré-requisitos**
```bash
Node.js 18+
PostgreSQL
npm ou yarn
```

### **2. Instalação**
```bash
# Clone o repositório
git clone <repo-url>
cd dieta-facil

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local
```

### **3. Configuração do Banco**
```bash
# Configure a DATABASE_URL no .env.local
DATABASE_URL="postgresql://user:password@localhost:5432/dietafacil"

# Execute as migrações
npx prisma migrate dev

# Execute o seed (dados iniciais)
npx prisma db seed
```

### **4. Executar em Desenvolvimento**
```bash
npm run dev
```

### **5. Acessar o Sistema**
- **Cliente:** http://localhost:3000
- **Admin:** http://localhost:3000/admin-panel
- **Credenciais Admin:** admin@dietafacil.com / admin123

## 🔧 Configuração de Produção

### **Variáveis de Ambiente**
```env
# Banco de dados
DATABASE_URL=postgresql://...

# Autenticação
JWT_SECRET=your-super-secret-jwt-key

# Next.js
NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=https://your-domain.com
```

### **Deploy na Vercel**
1. Conecte o repositório GitHub
2. Configure as variáveis de ambiente
3. Configure o banco Vercel Postgres
4. Deploy automático

## 📱 Fluxo do Usuário

### **1. Cadastro/Login**
```
/ → /auth → /dashboard
```

### **2. Primeira Vez**
```
/dashboard → Construtor Automático → Seleção de Alimentos → Planos → Pagamento
```

### **3. Usuário Existente**
```
/dashboard → Navegação via Sidebar → Minha Dieta/Planos/Configurações
```

### **4. Admin**
```
/admin-panel → Dashboard → Usuários/Planos/Configurações
```

## 👨‍💼 Funcionalidades do Admin

### **Dashboard**
- 📊 **Métricas:** Total usuários, planos ativos, admins, dietas pendentes
- 📋 **Últimos cadastros:** Lista dos 5 usuários mais recentes
- ⚡ **Ações rápidas:** Links diretos para funcionalidades principais

### **Gestão de Usuários**
- 🔍 **Busca e filtros:** Por nome, email, plano, dieta, perfil
- ✏️ **Edição completa:** 5 abas (Dados, Plano, Questionário, Dieta, Logs)
- 🔐 **Controle de acesso:** Promover/remover admin, ativar/desativar
- 🗑️ **Exclusão segura:** Soft delete com confirmação por email

### **Editor de Dietas**
- 📝 **Editor HTML:** Para colar dietas prontas
- 🔗 **URL externa:** Link para dieta hospedada externamente
- 🎛️ **Controles:** Salvar rascunho vs Publicar dieta
- 📊 **Estados:** Integração com regras de negócio

### **Gestão de Planos**
- 💰 **CRUD completo:** Criar, editar, excluir planos
- 🎯 **Recursos:** Nome, preço, descrição, benefícios, URL checkout
- 📈 **Métricas:** Quantidade de usuários por plano
- 🔄 **Ordenação:** Controle da ordem de exibição

### **Configurações**
- 📱 **WhatsApp:** URL e texto padrão para suporte
- 🎨 **Branding:** Nome do app, logo
- 📄 **Políticas:** Links para termos e privacidade
- ⚙️ **Sistema:** Status e configurações gerais

## 🔍 Logs de Auditoria

### **Ações Registradas**
- `UPDATE_USER` - Alteração de dados do usuário
- `PROMOTE_ADMIN` / `DEMOTE_ADMIN` - Mudança de perfil
- `ACTIVATE_PLAN` / `DEACTIVATE_PLAN` - Gestão de planos
- `PUBLISH_DIET` / `SAVE_DIET_DRAFT` - Gestão de dietas
- `CREATE_PLAN` / `UPDATE_PLAN` / `DELETE_PLAN` - CRUD de planos
- `UPDATE_SETTINGS` - Alteração de configurações
- `DELETE_USER` - Exclusão de usuário

### **Informações Registradas**
- **Quem:** ID e nome do admin que executou
- **O quê:** Tipo da ação executada
- **Quando:** Timestamp da ação
- **Onde:** ID do usuário alvo (se aplicável)
- **Detalhes:** Payload com dados específicos

## 🔒 Segurança

### **Autenticação**
- ✅ JWT com expiração de 7 dias
- ✅ Hash bcrypt para senhas (salt 12)
- ✅ Verificação de token em todas as rotas protegidas

### **Autorização**
- ✅ RBAC com perfis USER e ADMIN
- ✅ Middleware de verificação de admin
- ✅ Proteção de rotas sensíveis

### **Validação**
- ✅ Validação de inputs no frontend e backend
- ✅ Sanitização de HTML para dietas
- ✅ Confirmações para ações destrutivas

### **Auditoria**
- ✅ Log de todas as ações críticas
- ✅ Rastreamento de alterações
- ✅ Soft delete para preservar histórico

## 📈 Métricas e Monitoramento

### **KPIs Disponíveis**
- 👥 **Total de usuários** ativos
- 💳 **Planos ativos** (usuários pagantes)
- 👨‍💼 **Administradores** cadastrados
- ⏳ **Dietas pendentes** (pagos sem dieta)

### **Relatórios**
- 📊 **Dashboard visual** com cards de métricas
- 📋 **Lista de usuários** com filtros avançados
- 📈 **Histórico de ações** via logs de auditoria

## 🎯 Critérios de Aceite

### ✅ **Dashboard Admin**
- [x] Métricas corretas e atualizadas
- [x] Últimos cadastros funcionando
- [x] Ações rápidas navegando corretamente

### ✅ **Gestão de Usuários**
- [x] Busca e filtros funcionando
- [x] Edição completa com 5 abas
- [x] Promover/remover admin
- [x] Ativar/desativar planos
- [x] Publicar/despublicar dietas
- [x] Exclusão com confirmação

### ✅ **Estados e Regras**
- [x] plan_active controla acesso à dieta
- [x] diet_active controla exibição do conteúdo
- [x] Mensagens corretas por estado
- [x] Integração frontend-backend

### ✅ **CRUD de Planos**
- [x] Criar, editar, excluir planos
- [x] Campos completos (nome, preço, benefícios, etc.)
- [x] Validação de exclusão (usuários associados)

### ✅ **Configurações**
- [x] WhatsApp configurável
- [x] Branding personalizável
- [x] Políticas editáveis
- [x] Persistência das configurações

### ✅ **Logs e Auditoria**
- [x] Todas as ações críticas registradas
- [x] Informações completas (quem, quando, o quê)
- [x] Visualização no painel admin

## 🚀 Próximos Passos

### **Curto Prazo**
- [ ] Sistema de notificações por email
- [ ] Geração de PDF das dietas
- [ ] Upload de imagens para logos
- [ ] Backup automático

### **Médio Prazo**
- [ ] App mobile (React Native)
- [ ] Integração com provedores de pagamento reais
- [ ] Sistema de templates de dieta
- [ ] Relatórios avançados

### **Longo Prazo**
- [ ] IA para recomendações automáticas
- [ ] Marketplace de nutricionistas
- [ ] Comunidade de usuários
- [ ] Programa de afiliados

---

## 📞 Suporte

Para dúvidas ou suporte técnico:
- **Email:** suporte@dietafacil.com
- **WhatsApp:** Configurável no painel admin
- **Documentação:** Este README

---

**Sistema completo e pronto para produção!** 🎉

Todas as funcionalidades especificadas foram implementadas e testadas. O sistema está preparado para uso em produção com as devidas configurações de ambiente.