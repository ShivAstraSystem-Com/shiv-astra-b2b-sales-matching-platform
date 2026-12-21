'use server'

import { prisma } from '@/lib/prisma'
import { v4 as uuidv4 } from 'uuid'

/**
 * Creates a new secure chat session linked to a new (or existing) Lead.
 */
export async function createChatSession(params: {
    source: string
    mode: string
    language: string
}) {
    // 1. Create a "Lead" first to anchor this session
    // In future, we could look up by cookie/IP if we wanted to merge, 
    // but for now "Anonymous Agent User" is fine.
    const lead = await prisma.lead.create({
        data: {
            name: 'Anonymous Agent User',
            source: 'ai_agent_chat',
            isRead: false,
            status: 'new'
        }
    })

    // 2. Generate a secure session ID (short enough to be readable? User said "ID: XXXX", 
    // maybe 8 chars is enough for display, but UUID is safer for collisions.
    // Let's use a 4-segment formatted string or just top 8 chars of a UUID.)
    const fullUuid = uuidv4()
    const displayId = fullUuid.substring(0, 8).toUpperCase() // "A1B2C3D4"

    // 3. Create Conversation
    const conversation = await prisma.chatConversation.create({
        data: {
            sessionId: displayId,
            mode: params.mode,
            language: params.language,
            platform: 'website',
            leadId: lead.id,
            transcript: []
        }
    })

    return { sessionId: displayId, leadId: lead.id }
}

/**
 * Appends a message to the chat transcript.
 */
export async function logChatMessage(sessionId: string, message: { role: string, text: string, timestamp?: string }) {
    if (!sessionId) return

    try {
        const conversation = await prisma.chatConversation.findUnique({
            where: { sessionId }
        })

        if (!conversation) return

        // Append to existing transcript array
        const currentTranscript = (conversation.transcript as any[]) || []

        let safeText = message.text

        // Capture Lead Details if User Message
        if (message.role === 'user') {
            // 1. EXTRACT (No Masking)
            const { extractContactInfo } = await import('@/lib/pii-extractor')
            const { name, email, phone } = extractContactInfo(safeText)

            // 2. UPDATE LEAD
            if (conversation.leadId && (name || email || phone)) {
                await prisma.lead.update({
                    where: { id: conversation.leadId },
                    data: {
                        name: name || undefined,
                        email: email || undefined,
                        phone: phone || undefined,
                        updatedAt: new Date()
                    }
                })
            }
        }

        const newEntry = {
            role: message.role,
            text: safeText,
            timestamp: message.timestamp || new Date().toISOString()
        }

        await prisma.chatConversation.update({
            where: { sessionId },
            data: {
                transcript: [...currentTranscript, newEntry]
            }
        })
    } catch (error) {
        console.error('Failed to log chat message:', error)
    }
}
