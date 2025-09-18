import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Criar usuário admin padrão
  const adminPassword = await bcrypt.hash('admin123', 12)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@dietafacil.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@dietafacil.com',
      password: adminPassword,
      role: 'ADMIN',
      isActive: true
    }
  })

  // Criar planos padrão
  const plans = [
    {
      name: 'Plano Básico',
      price: 29.90,
      description: 'Dieta personalizada com acompanhamento básico',
      features: [
        'Dieta personalizada completa',
        'Baseada nas suas preferências',
        'Cálculo de calorias',
        'Suporte por email',
        'Acesso por 30 dias'
      ],
      isActive: true,
      sortOrder: 1
    },
    {
      name: 'Plano Premium',
      price: 49.90,
      description: 'Dieta personalizada com recursos avançados',
      features: [
        'Tudo do plano básico',
        'Lista de compras incluída',
        'Receitas detalhadas',
        'Suporte prioritário',
        'Atualizações mensais',
        'Acesso por 90 dias'
      ],
      isActive: true,
      sortOrder: 2
    },
    {
      name: 'Plano Pro',
      price: 79.90,
      description: 'Dieta personalizada com acompanhamento completo',
      features: [
        'Tudo do plano premium',
        'Consultoria nutricional',
        'Acompanhamento semanal',
        'Ajustes personalizados',
        'Suporte via WhatsApp',
        'Acesso ilimitado'
      ],
      isActive: true,
      sortOrder: 3
    }
  ]

  for (const planData of plans) {
    await prisma.plan.upsert({
      where: { name: planData.name },
      update: {},
      create: planData
    })
  }

  // Configurações padrão
  const defaultSettings = [
    { key: 'app_name', value: 'Dieta Fácil' },
    { key: 'whatsapp_url', value: 'https://wa.me/5511999999999' },
    { key: 'whatsapp_text', value: 'Olá! Preciso de ajuda com minha dieta personalizada.' },
    { key: 'support_email', value: 'suporte@dietafacil.com' }
  ]

  for (const setting of defaultSettings) {
    await prisma.settings.upsert({
      where: { key: setting.key },
      update: {},
      create: setting
    })
  }

  console.log('Seed executado com sucesso!')
  console.log('Admin criado:', admin.email)
  console.log('Planos criados:', plans.length)
  console.log('Configurações criadas:', defaultSettings.length)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })