# 🗺️ Rotas do Sistema Dieta Fácil

## 📋 Rotas Principais

### 🏠 Página Inicial
- **URL:** `/`
- **Descrição:** Landing page com informações sobre o sistema
- **Acesso:** Público
- **Redirecionamento:** Se logado → `/dashboard`

### 🔐 Autenticação
- **URL:** `/auth`
- **Descrição:** Página de login e registro
- **Acesso:** Público
- **Redirecionamento:** Se logado → `/dashboard`

### 📊 Dashboard (Área do Cliente)
- **URL:** `/dashboard`
- **Descrição:** Área principal do usuário logado
- **Acesso:** Privado (requer login)
- **Redirecionamento:** Se não logado → `/auth`

#### 📱 Páginas do Dashboard (via sidebar)
O dashboard tem um sistema de navegação interna via sidebar. As "páginas" são:

- **Início:** Página principal do dashboard
- **Construtor de Dieta:** Formulário completo de preferências
- **Minha Dieta:** Visualização da dieta (com estados)
- **Planos:** Seleção e pagamento de planos
- **Suporte:** Página de suporte (placeholder)
- **Perfil:** Configurações do usuário (placeholder)

### 👨‍💼 Painel Administrativo
- **URL:** `/admin`
- **Descrição:** Painel para gerenciar usuários e dietas
- **Acesso:** Restrito (senha: `admin123`)
- **Funcionalidades:**
  - Lista de usuários
  - Criação manual de dietas
  - Gerenciamento de status

## 🔄 Fluxo de Navegação

### Para Usuários Novos:
1. `/` → `/auth` (registro)
2. `/auth` → `/dashboard` (após registro)
3. `/dashboard` → Construtor de Dieta
4. Construtor → Planos
5. Planos → Pagamento → Minha Dieta

### Para Usuários Existentes:
1. `/` → `/auth` (login)
2. `/auth` → `/dashboard`
3. `/dashboard` → Navegação via sidebar

### Para Administradores:
1. `/admin` → Login com senha
2. Gerenciamento de usuários e dietas

## 🛡️ Proteção de Rotas

### Rotas Públicas:
- `/` - Landing page
- `/auth` - Login/Registro

### Rotas Privadas (requer login):
- `/dashboard` - Área do cliente

### Rotas Administrativas:
- `/admin` - Painel admin (senha específica)

## 📱 Estados do Sistema

### Estados do Usuário:
- **payment_status:** `unpaid` | `paid`
- **diet_status:** `pending_payment` | `pending_admin` | `active`

### Comportamento por Estado:
- **pending_payment:** Pode acessar construtor e planos
- **pending_admin:** Pagamento feito, aguardando dieta
- **active:** Dieta liberada e visível

## 🔧 Como Testar

### 1. Fluxo Completo do Usuário:
```
1. Acesse: http://localhost:3000/
2. Clique em "Entrar na Área do Cliente"
3. Registre-se ou faça login
4. Preencha o Construtor de Dieta
5. Escolha um plano e "pague"
6. Veja status em "Minha Dieta"
```

### 2. Painel Administrativo:
```
1. Acesse: http://localhost:3000/admin
2. Digite a senha: admin123
3. Vá na aba "Criar Dieta"
4. Selecione um usuário
5. Crie a dieta manualmente
6. Libere para o usuário
```

### 3. Verificar Liberação:
```
1. Volte para /dashboard
2. Vá em "Minha Dieta"
3. Veja a dieta liberada
```

## 🚀 URLs de Desenvolvimento

Assumindo que você está rodando em `localhost:3000`:

- **Landing Page:** http://localhost:3000/
- **Login/Registro:** http://localhost:3000/auth
- **Dashboard:** http://localhost:3000/dashboard
- **Admin:** http://localhost:3000/admin

## 📝 Notas Importantes

1. **Autenticação:** Sistema usa localStorage para simular JWT
2. **Estados:** Gerenciados via localStorage (em produção seria banco)
3. **Proteção:** Verificação de token em todas as rotas privadas
4. **Redirecionamentos:** Automáticos baseados no estado de login
5. **Responsivo:** Todas as páginas funcionam em mobile e desktop