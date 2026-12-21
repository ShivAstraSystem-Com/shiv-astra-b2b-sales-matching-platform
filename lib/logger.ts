import { prisma } from "@/lib/prisma"

export type LogLevel = 'INFO' | 'WARN' | 'ERROR'
export type LogCategory = 'PAGE' | 'MEDIA' | 'API' | 'SYSTEM' | 'AUTH' | 'SECTION' | 'PAYMENT' | 'LEAD' | 'TEMPLATE'

interface LogEntry {
    level: LogLevel
    category: LogCategory
    message: string
    details?: any
}

export async function logSystemEvent(entry: LogEntry) {
    try {
        await prisma.systemLog.create({
            data: {
                level: entry.level,
                category: entry.category,
                message: entry.message,
                details: entry.details || {}
            }
        })
    } catch (error) {
        // Fallback to console if DB logging fails
        console.error("Failed to write to SystemLog:", error)
        console.error("Original Log:", entry)
    }

    // Trigger n8n System Alert for ERRORs
    // Avoid recursion: Don't trigger if the error itself came from n8n dispatch
    if (entry.level === 'ERROR' && !entry.message.includes('n8n Webhook Failed')) {
        try {
            // Dynamic import to avoid circular dependency
            const { sendToN8n } = await import('./n8n-client')
            sendToN8n('system.alert', {
                type: 'error',
                message: entry.message,
                category: entry.category,
                details: entry.details,
                createdAt: new Date()
            }, 'alert').catch(console.error)
        } catch (e) {
            console.error("Failed to trigger n8n alert from logger:", e)
        }
    }
}
