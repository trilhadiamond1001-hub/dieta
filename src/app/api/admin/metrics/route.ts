import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request)

    // Métricas principais
    const [
      totalUsers,
      activePlans,
      totalAdmins,
      pendingDiets,
      recentUsers
    ] = await Promise.all([
      // Total de usuários ativos
      prisma.user.count({
        where: { 
          isActive: true,
          deletedAt: null 
        }
      }),

      // Usuários com plano ativo
      prisma.userPlan.count({
        where: { 
          planActive: true,
          user: { 
            isActive: true,
            deletedAt: null 
          }
        }
      }),

      // Total de administradores
      prisma.user.count({
        where: { 
          role: 'ADMIN',
          isActive: true,
          deletedAt: null 
        }
      }),

      // Dietas pendentes (plano ativo mas dieta não publicada)
      prisma.user.count({
        where: {
          isActive: true,
          deletedAt: null,
          userPlan: {
            planActive: true
          },
          OR: [
            { diet: null },
            { diet: { dietActive: false } }
          ]
        }
      }),

      // Últimos 5 cadastros
      prisma.user.findMany({
        where: {
          deletedAt: null
        },
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
          role: true
        },
        orderBy: { createdAt: 'desc' },
        take: 5
      })
    ])

    return NextResponse.json({
      metrics: {
        totalUsers,
        activePlans,
        totalAdmins,
        pendingDiets
      },
      recentUsers
    })

  } catch (error: any) {
    console.error('Erro ao buscar métricas:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}