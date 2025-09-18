import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin, createAuditLog } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await requireAdmin(request)
    const body = await request.json()
    const { planId, planActive } = body

    // Verificar se o usuário existe
    const user = await prisma.user.findUnique({
      where: { 
        id: params.id,
        deletedAt: null 
      },
      include: {
        userPlan: true
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Usuário não encontrado' },
        { status: 404 }
      )
    }

    let userPlan

    if (user.userPlan) {
      // Atualizar plano existente
      userPlan = await prisma.userPlan.update({
        where: { userId: params.id },
        data: {
          planId,
          planActive,
          startedAt: planActive ? new Date() : user.userPlan.startedAt,
          updatedAt: new Date()
        },
        include: {
          plan: true
        }
      })
    } else {
      // Criar novo plano
      userPlan = await prisma.userPlan.create({
        data: {
          userId: params.id,
          planId,
          planActive,
          startedAt: planActive ? new Date() : null
        },
        include: {
          plan: true
        }
      })
    }

    // Log da ação
    await createAuditLog(
      admin.id,
      planActive ? 'ACTIVATE_PLAN' : 'DEACTIVATE_PLAN',
      params.id,
      { planId, planActive }
    )

    return NextResponse.json({ userPlan })

  } catch (error: any) {
    console.error('Erro ao atualizar plano:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}