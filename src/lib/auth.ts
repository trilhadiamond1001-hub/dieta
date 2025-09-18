import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { NextRequest } from 'next/server'
import { prisma } from './prisma'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export interface JWTPayload {
  userId: string
  email: string
  role: 'USER' | 'ADMIN'
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch {
    return null
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export async function getAuthUser(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                request.cookies.get('auth-token')?.value

  if (!token) return null

  const payload = verifyToken(token)
  if (!payload) return null

  const user = await prisma.user.findUnique({
    where: { id: payload.userId, isActive: true },
    include: {
      userPlan: {
        include: { plan: true }
      }
    }
  })

  return user
}

export async function requireAdmin(request: NextRequest) {
  const user = await getAuthUser(request)
  
  if (!user || user.role !== 'ADMIN') {
    throw new Error('Acesso negado. Apenas administradores.')
  }

  return user
}

export async function createAuditLog(
  actorAdminId: string,
  action: string,
  userId?: string,
  payload?: any
) {
  return prisma.auditLog.create({
    data: {
      actorAdminId,
      userId,
      action,
      payload: payload || {}
    }
  })
}