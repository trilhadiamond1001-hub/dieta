import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdmin(request)

    const user = await prisma.user.findUnique({
      where: { 
        id: params.id,
        deletedAt: null 
      },
      include: {
        userPlan: {
          include: {
            plan: true
          }
        },
        questionnaire: true,
        diet: true,
        auditLogs: {
          include: {
            admin: {
              select: {
                name: true,
                email: true
              }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 20
        }
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Usuário não encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json({ user })

  } catch (error: any) {
    console.error('Erro ao buscar usuário:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await requireAdmin(request)
    const body = await request.json()
    const { name, isActive } = body

    const user = await prisma.user.update({
      where: { 
        id: params.id,
        deletedAt: null 
      },
      data: {
        name,
        isActive,
        updatedAt: new Date()
      }
    })

    // Log da ação
    await prisma.auditLog.create({
      data: {
        actorAdminId: admin.id,
        userId: params.id,
        action: 'UPDATE_USER',
        payload: { name, isActive }
      }
    })

    return NextResponse.json({ user })

  } catch (error: any) {
    console.error('Erro ao atualizar usuário:', error)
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

    // Soft delete
    const user = await prisma.user.update({
      where: { 
        id: params.id,
        deletedAt: null 
      },
      data: {
        deletedAt: new Date(),
        isActive: false
      }
    })

    // Log da ação
    await prisma.auditLog.create({
      data: {
        actorAdminId: admin.id,
        userId: params.id,
        action: 'DELETE_USER',
        payload: { email: user.email }
      }
    })

    return NextResponse.json({ success: true })

  } catch (error: any) {
    console.error('Erro ao excluir usuário:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}