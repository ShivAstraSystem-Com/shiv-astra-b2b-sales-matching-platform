import { PrismaClient } from './generated/prisma-client'

const globalForPrisma = globalThis as unknown as { prismaFreshV3: PrismaClient }
export const prisma = globalForPrisma.prismaFreshV3 || new PrismaClient()
if (process.env.NODE_ENV !== 'production') globalForPrisma.prismaFreshV3 = prisma

// Ensure singleton in dev
