'use server'

import { prisma } from '@/lib/prisma'

export type LogLevel = 'INFO' | 'WARN' | 'ERROR'
export type LogCategory = 'PAGE' | 'MEDIA' | 'API' | 'SYSTEM' | 'AUTH' | 'SECTION' | 'PAYMENT' | 'LEAD' | 'TEMPLATE'

export async function createLog(
    level: LogLevel,
    category: LogCategory,
    message: string,
    details?: any
) {
    try {
        // Safe check if model exists (in case prisma client isn't fully reloaded)
        if (!(prisma as any).systemLog) {
            console.warn('[SystemLog] Model not found in client, skipping log DB write:', message)
            console.log(`[${level}] ${category}: ${message}`, details)
            return
        }

        await (prisma as any).systemLog.create({
            data: {
                level,
                category,
                message,
                details: details ? JSON.parse(JSON.stringify(details)) : undefined // Ensure JSON compatibility
            }
        })
    } catch (error) {
        // Fallback to console if DB write fails
        console.error('[SystemLog] Failed to write log:', error)
        console.log(`[${level}] ${category}: ${message}`, details)
    }
}

export async function getLogs(limit = 100, filterLevel?: string) {
    try {
        if (!(prisma as any).systemLog) return { success: false, logs: [] }

        const where: any = {}
        if (filterLevel && filterLevel !== 'ALL') {
            where.level = filterLevel
        }

        const logs = await (prisma as any).systemLog.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            take: limit
        })

        return { success: true, logs }
    } catch (error) {
        console.error('Failed to fetch logs:', error)
        return { success: false, logs: [] }
    }
}
