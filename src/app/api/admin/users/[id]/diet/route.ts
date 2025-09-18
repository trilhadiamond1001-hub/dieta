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
      dietHtml, 
      dietOnlineUrl, 
      dietActive, 
      structureJson, 
      totalsJson 
    } = body

    // Verificar se o usuário existe
    const user = await prisma.user.findUnique({
      where: { 
        id: params.id,
        deletedAt: null 
      },
      include: {
        diet: true
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Usuário não encontrado' },
        { status: 404 }
      )
    }

    let diet

    if (user.diet) {
      // Atualizar dieta existente
      diet = await prisma.diet.update({
        where: { userId: params.id },
        data: {
          dietHtml,
          dietOnlineUrl,
          dietActive,
          structureJson,
          totalsJson,
          updatedAt: new Date(),
          updatedBy: admin.id
        }
      })
    } else {
      // Criar nova dieta
      diet = await prisma.diet.create({
        data: {
          userId: params.id,
          dietHtml,
          dietOnlineUrl,
          dietActive,
          structureJson,
          totalsJson,
          updatedBy: admin.id
        }
      })
    }

    // Log da ação
    await createAuditLog(
      admin.id,
      dietActive ? 'PUBLISH_DIET' : 'SAVE_DIET_DRAFT',
      params.id,
      { dietActive, hasContent: !!(dietHtml || structureJson) }
    )

    return NextResponse.json({ diet })

  } catch (error: any) {
    console.error('Erro ao atualizar dieta:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: error.message?.includes('Acesso negado') ? 403 : 500 }
    )
  }
}