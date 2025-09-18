import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin, createAuditLog } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request)

    const settings = await prisma.settings.findMany()
    
    // Converter para objeto chave-valor com tipagem correta
    const settingsObj = settings.reduce((acc: Record<string, any>, setting: any) => {
      acc[setting.key] = setting.value
      return acc
    }, {})

    return NextResponse.json({ settings: settingsObj })

  } catch (error: any) {
    console.error('Erro ao buscar configurações:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const admin = await requireAdmin(request)
    const body = await request.json()

    // Atualizar ou criar configurações
    const updates = []
    for (const [key, value] of Object.entries(body)) {
      updates.push(
        prisma.settings.upsert({
          where: { key },
          update: { value, updatedAt: new Date() },
          create: { key, value }
        })
      )
    }

    await Promise.all(updates)

    // Log da ação
    await createAuditLog(
      admin.id,
      'UPDATE_SETTINGS',
      undefined,
      { keys: Object.keys(body) }
    )

    return NextResponse.json({ success: true })

  } catch (error: any) {
    console.error('Erro ao atualizar configurações:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}