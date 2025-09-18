import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Fallback para quando o Prisma não está disponível
export const safeQuery = async (queryFn: () => Promise<any>) => {
  try {
    return await queryFn()
  } catch (error) {
    console.error('Database query failed:', error)
    return null
  }
}