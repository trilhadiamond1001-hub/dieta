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
    const { role } = body

    if (!['USER', 'ADMIN'].includes(role)) {
      return NextResponse.json(
        { error: 'Role inválido' },
        { status: 400 }
      )
    }

    const user = await prisma.user.update({
      where: { 
        id: params.id,
        deletedAt: null 
      },
      data: {
        role,
        updatedAt: new Date()
      }
    })

    // Log da ação
    await createAuditLog(
      admin.id,
      role === 'ADMIN' ? 'PROMOTE_ADMIN' : 'DEMOTE_ADMIN',
      params.id,
      { newRole: role, previousRole: user.role }
    )

    return NextResponse.json({ user })

  } catch (error: any) {
    console.error('Erro ao alterar role:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}