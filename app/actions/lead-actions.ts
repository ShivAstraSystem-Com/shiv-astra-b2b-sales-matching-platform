'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { requireAdminOrTeam } from '@/lib/admin-auth'

// --- Single Operations ---

export async function deleteLead(leadId: string) {
    if (!leadId) return { success: false, error: 'No ID provided' }

    try {
        await requireAdminOrTeam('leads')
        await prisma.contactSubmission.deleteMany({ where: { leadId } })
        await prisma.voiceSession.deleteMany({ where: { leadId } })
        await prisma.chatConversation.deleteMany({ where: { leadId } })

        await prisma.lead.delete({
            where: { id: leadId }
        })

        revalidatePath('/admin/leads')
        return { success: true }
    } catch (error) {
        console.error('Failed to delete lead:', error)
        return { success: false, error: 'Failed to delete lead' }
    }
}

export async function updateLeadStatus(leadId: string, status: string) {
    try {
        await requireAdminOrTeam('leads')
        await prisma.lead.update({
            where: { id: leadId },
            data: { status }
        })


        // n8n Hook (Fire and forget)
        import('@/lib/n8n-client').then(({ sendToN8n }) => {
            sendToN8n('lead.updated', {
                id: leadId,
                status,
                updatedAt: new Date(),
                action: 'status_change'
            }, 'lead')
        })

        revalidatePath('/admin/leads')
        return { success: true }
    } catch (error) {
        console.error('Failed to update status:', error)
        return { success: false, error: 'Failed to update status' }
    }
}

export async function toggleLeadRead(leadId: string, isRead: boolean) {
    try {
        await requireAdminOrTeam('leads')
        await prisma.lead.update({
            where: { id: leadId },
            data: { isRead }
        })
        revalidatePath('/admin/leads')
        return { success: true }
    } catch (_error) {
        return { success: false, error: 'Failed to update read status' }
    }
}

export async function toggleLeadImportant(leadId: string, isImportant: boolean) {
    try {
        await requireAdminOrTeam('leads')
        await prisma.lead.update({
            where: { id: leadId },
            data: { isImportant }
        })
        revalidatePath('/admin/leads')
        return { success: true }
    } catch (_error) {
        return { success: false, error: 'Failed to update important status' }
    }
}

// --- Bulk Operations ---

export async function bulkDeleteLeads(leadIds: string[]) {
    if (!leadIds || leadIds.length === 0) return { success: false, error: 'No IDs provided' }

    try {
        await requireAdminOrTeam('leads')
        // Delete related data
        await prisma.contactSubmission.deleteMany({ where: { leadId: { in: leadIds } } })
        await prisma.voiceSession.deleteMany({ where: { leadId: { in: leadIds } } })
        await prisma.chatConversation.deleteMany({ where: { leadId: { in: leadIds } } })

        // Delete leads
        await prisma.lead.deleteMany({
            where: { id: { in: leadIds } }
        })

        revalidatePath('/admin/leads')
        return { success: true }
    } catch (error) {
        console.error('Bulk delete failed:', error)
        return { success: false, error: 'Bulk delete failed' }
    }
}

export async function markAllRead(leadIds: string[]) {
    if (!leadIds || leadIds.length === 0) return { success: false }
    try {
        await requireAdminOrTeam('leads')
        await prisma.lead.updateMany({
            where: { id: { in: leadIds } },
            data: { isRead: true }
        })
        revalidatePath('/admin/leads')
        return { success: true }
    } catch (_error) {
        return { success: false }
    }
}
