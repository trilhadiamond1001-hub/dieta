import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin, createAuditLog } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request)

    const plans = await prisma.plan.findMany({
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: {
          select: {
            userPlans: {
              where: {
                planActive: true
              }
            }
          }
        }
      }
    })

    return NextResponse.json({ plans })

  } catch (error: any) {
    console.error('Erro ao buscar planos:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}

export async function POST(request: NextRequest) {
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

    const plan = await prisma.plan.create({
      data: {
        name,
        price,
        description,
        features,
        checkoutUrl,
        isActive,
        sortOrder: sortOrder || 0
      }
    })

    // Log da ação
    await createAuditLog(
      admin.id,
      'CREATE_PLAN',
      undefined,
      { planId: plan.id, name }
    )

    return NextResponse.json({ plan })

  } catch (error: any) {
    console.error('Erro ao criar plano:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}