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
    const { 
      name, 
      price, 
      description, 
      features, 
      checkoutUrl, 
      isActive, 
      sortOrder 
    } = body

    const plan = await prisma.plan.update({
      where: { id: params.id },
      data: {
        name,
        price,
        description,
        features,
        checkoutUrl,
        isActive,
        sortOrder
      }
    })

    // Log da ação
    await createAuditLog(
      admin.id,
      'UPDATE_PLAN',
      undefined,
      { planId: plan.id, name }
    )

    return NextResponse.json({ plan })

  } catch (error: any) {
    console.error('Erro ao atualizar plano:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await requireAdmin(request)

    // Verificar se há usuários usando este plano
    const usersCount = await prisma.userPlan.count({
      where: { planId: params.id }
    })

    if (usersCount > 0) {
      return NextResponse.json(
        { error: 'Não é possível excluir plano com usuários associados' },
        { status: 400 }
      )
    }

    const plan = await prisma.plan.delete({
      where: { id: params.id }
    })

    // Log da ação
    await createAuditLog(
      admin.id,
      'DELETE_PLAN',
      undefined,
      { planId: plan.id, name: plan.name }
    )

    return NextResponse.json({ success: true })

  } catch (error: any) {
    console.error('Erro ao excluir plano:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}