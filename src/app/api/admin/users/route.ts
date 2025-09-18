import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request)

    const { searchParams } = new URL(request.url)
    const query = searchParams.get('query') || ''
    const planFilter = searchParams.get('planFilter') // 'active', 'inactive', 'all'
    const dietFilter = searchParams.get('dietFilter') // 'active', 'pending', 'none', 'all'
    const roleFilter = searchParams.get('roleFilter') // 'USER', 'ADMIN', 'all'
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const skip = (page - 1) * limit

    // Construir filtros
    const where: any = {
      deletedAt: null,
      AND: []
    }

    // Filtro de busca por nome/email
    if (query) {
      where.AND.push({
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { email: { contains: query, mode: 'insensitive' } }
        ]
      })
    }

    // Filtro de plano
    if (planFilter && planFilter !== 'all') {
      if (planFilter === 'active') {
        where.AND.push({
          userPlan: {
            planActive: true
          }
        })
      } else if (planFilter === 'inactive') {
        where.AND.push({
          OR: [
            { userPlan: null },
            { userPlan: { planActive: false } }
          ]
        })
      }
    }

    // Filtro de dieta
    if (dietFilter && dietFilter !== 'all') {
      if (dietFilter === 'active') {
        where.AND.push({
          diet: {
            dietActive: true
          }
        })
      } else if (dietFilter === 'pending') {
        where.AND.push({
          userPlan: {
            planActive: true
          },
          OR: [
            { diet: null },
            { diet: { dietActive: false } }
          ]
        })
      } else if (dietFilter === 'none') {
        where.AND.push({
          diet: null
        })
      }
    }

    // Filtro de role
    if (roleFilter && roleFilter !== 'all') {
      where.AND.push({
        role: roleFilter
      })
    }

    // Se não há filtros AND, remover array vazio
    if (where.AND.length === 0) {
      delete where.AND
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        include: {
          userPlan: {
            include: {
              plan: true
            }
          },
          diet: {
            select: {
              dietActive: true
            }
          }
        },
        orderBy: { updatedAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.user.count({ where })
    ])

    const totalPages = Math.ceil(total / limit)

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    })

  } catch (error: any) {
    console.error('Erro ao buscar usuários:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}