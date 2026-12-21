'use server'

import { prisma } from '@/lib/prisma'
import { requireAdminOrTeam, requireAdmin } from '@/lib/admin-auth'
import { revalidatePath } from 'next/cache'

// Define types manually or rely on inference to avoid path issues
type SalesFormSubmissionWhereInput = any; // Placeholder to avoid import error


export type FlattenedSalesRow = {
    id: string
    submittedAt: Date
    status: string
    applicantName: string
    businessName: string
    city: string
    whatsapp: string
    email: string | null
    assignedTo: string | null
    assignedToTeamUser: string | null
    lastActivityAt: Date | null
    nextActionAt: Date | null
    priority: string | null
    verificationScore: number | null
    // Flattened Form Data (Common fields based on 7-step form)
    requirementType: string
    category: string
    budget: string
    timeline: string
    description: string
    // New Fields (2026-01-30)
    bestTime: string | null
    serviceArea: string | null
    contentStatus: string | null
    contentBlocker: string | null
    contentDeliveryInterest: string | null
    teamDetails: string | null
    // Dynamic access for other fields
    [key: string]: any
}

export async function getFlattenedSalesData(
    filters: {
        status?: string
        city?: string
        assignedTo?: string
        search?: string
        startDate?: Date
        endDate?: Date
    } = {},
    limit: number = 200 // Default limit for performance, can be higher for export
) {
    try {
        await requireAdminOrTeam('sales_match')
        const where: SalesFormSubmissionWhereInput = {}

        // Apply Filters
        if (filters.status) where.status = filters.status
        if (filters.city) where.city = { contains: filters.city, mode: 'insensitive' }
        if (filters.assignedTo) {
            where.OR = [
                { assignedToUserId: filters.assignedTo },
                { assignedToTeamUserId: filters.assignedTo }
            ]
        }
        if (filters.startDate && filters.endDate) {
            where.createdAt = {
                gte: filters.startDate,
                lte: filters.endDate
            }
        }

        // Global Search
        if (filters.search) {
            where.OR = [
                { applicantName: { contains: filters.search, mode: 'insensitive' } },
                { businessName: { contains: filters.search, mode: 'insensitive' } },
                { email: { contains: filters.search, mode: 'insensitive' } },
                { whatsapp: { contains: filters.search } },
                // Note: Searching inside JSON is harder in Prisma without raw query, skipping for basic flattening
                // but we can search description if it's extracted
            ]
        }

        const data = await prisma.salesFormSubmission.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            take: limit,
            include: {
                assignedToUser: { select: { name: true } },
                assignedToTeamUser: { select: { name: true } },
            }
        })

        // Flatten Data
        const flattened: FlattenedSalesRow[] = data.map(item => {
            const formData = item.formDataJson as Record<string, any> || {}

            return {
                id: item.id,
                submittedAt: item.createdAt,
                status: item.status,
                applicantName: item.applicantName,
                businessName: item.businessName,
                city: item.city,
                whatsapp: item.whatsapp,
                email: item.email,
                assignedTo: item.assignedToUser?.name || null,
                assignedToTeamUser: item.assignedToTeamUser?.name || null,
                lastActivityAt: item.updatedAt, // Using updatedAt as proxy for last activity if no activity log
                nextActionAt: item.nextActionAt,
                priority: item.priority,
                verificationScore: item.verificationScore,

                // New Fields Mapped directly from DB (if present) or fallback to formData (for old records if applicable)
                bestTime: item.bestTime || formData.bestTime || null,
                serviceArea: item.serviceArea || formData.serviceArea || null,
                contentStatus: item.contentStatus || formData.contentStatus || null,
                contentBlocker: item.contentBlocker || formData.contentBlocker || null,
                contentDeliveryInterest: item.contentDeliveryInterest || formData.contentDeliveryInterest || null,
                teamDetails: item.teamDetails || formData.teamDetails || null,

                // Common Form Fields (Safe access)
                requirementType: formData.requirement_type || formData.requirementType || '',
                category: formData.category || '',
                budget: formData.budget || '',
                timeline: formData.timeline || '',
                description: formData.description || item.matchDataJson ? (item.matchDataJson as any).details : '',

                // Spread rest of simple keys from formData if needed
                ...Object.keys(formData).reduce((acc, key) => {
                    if (typeof formData[key] === 'string' || typeof formData[key] === 'number') {
                        acc[key] = formData[key]
                    } else if (Array.isArray(formData[key])) {
                        acc[key] = formData[key].join(', ')
                    }
                    return acc
                }, {} as Record<string, any>)
            }
        })

        return { success: true, data: flattened }

    } catch (error) {
        console.error('Error fetching flattened sales data:', error)
        return { success: false, error: 'Failed to fetch data' }
    }
}

export async function searchInternalMatches(query: string) {
    if (!query || query.length < 2) return { success: true, data: [] }

    try {
        await requireAdminOrTeam('sales_match')
        // Search in Leads and Submissions
        const [leads, submissions] = await Promise.all([
            prisma.lead.findMany({
                where: {
                    OR: [
                        { name: { contains: query, mode: 'insensitive' } },
                        { email: { contains: query, mode: 'insensitive' } },
                        { serviceInterest: { contains: query, mode: 'insensitive' } }
                    ]
                },
                take: 10
            }),
            prisma.salesFormSubmission.findMany({
                where: {
                    OR: [
                        { businessName: { contains: query, mode: 'insensitive' } },
                        { applicantName: { contains: query, mode: 'insensitive' } },
                        { city: { contains: query, mode: 'insensitive' } },
                        { serviceArea: { contains: query, mode: 'insensitive' } }
                    ]
                },
                take: 10
            })
        ])

        const results = [
            ...leads.map(l => ({ type: 'LEAD', id: l.id, name: l.name, info: l.serviceInterest, city: 'N/A' })),
            ...submissions.map(s => ({ type: 'SUBMISSION', id: s.id, name: s.businessName, info: (s.formDataJson as any)?.requirement_type || '', city: s.city }))
        ]

        return { success: true, data: results }

    } catch (error) {
        console.error('Error searching internal matches:', error)
        return { success: false, error: 'Search failed' }
    }
}

export async function sendMatchProposal(submissionId: string, matchId: string, channel: 'EMAIL' | 'WHATSAPP', _actorId?: string) {
    try {
        const actor = await requireAdminOrTeam('sales_match')
        await prisma.salesFormSubmission.update({
            where: { id: submissionId },
            data: { status: 'MATCH_SHARED' }
        })

        await prisma.salesMatchActivity.create({
            data: {
                salesMatchId: submissionId,
                type: 'MATCH_SHARED',
                actorUserId: actor.userId,
                actorRole: actor.role,
                message: `Match shared via ${channel} (Demo/Workflow log) with entity ID: ${matchId}`,
                metaJson: { matchId, channel }
            }
        })

        revalidatePath('/admin/sales-forms')
        return { success: true }
    } catch (error) {
        console.error('Error sending proposal:', error)
        return { success: false, error: 'Failed to send proposal' }
    }
}

export async function getMatchDetails(id: string) {
    try {
        await requireAdminOrTeam('sales_match')
        const match = await prisma.salesFormSubmission.findUnique({
            where: { id },
            include: {
                assignedToUser: { select: { id: true, name: true, email: true } },
                assignedToTeamUser: { select: { id: true, name: true } },
                activities: {
                    orderBy: { createdAt: 'desc' },
                    take: 1
                }
            }
        })
        return { success: true, data: match }
    } catch (error) {
        console.error('Error fetching match details:', error)
        return { success: false, error: 'Failed to fetch match' }
    }
}

export async function updateSalesSubmissionField(
    id: string,
    field: string,
    value: any,
    _actorId?: string,
    _actorRole?: 'SUPER_ADMIN' | 'TEAM'
) {
    try {
        const actor = await requireAdminOrTeam('sales_match')
        const actorId = actor.userId
        const actorRole = actor.role
        // Validation: Only allow specific fields
        const allowedFields = ['status', 'assignedToUserId', 'assignedToTeamUserId', 'nextActionAt', 'priority', 'verificationScore'];
        if (!allowedFields.includes(field) && !field.startsWith('formData_')) { // Allow formData_ prefix if we support deep edit later
            return { success: false, error: 'Field not allowed for inline edit' }
        }

        // Fetch current for logging
        const current = await prisma.salesFormSubmission.findUnique({ where: { id } })
        if (!current) return { success: false, error: 'Record not found' }

        const dataToUpdate: any = {}
        dataToUpdate[field] = value

        // Handle nextActionAt date conversion
        if (field === 'nextActionAt' && value) {
            dataToUpdate[field] = new Date(value)
        }

        await prisma.salesFormSubmission.update({
            where: { id },
            data: dataToUpdate
        })

        // Log Activity
        await prisma.salesMatchActivity.create({
            data: {
                salesMatchId: id,
                type: 'STATUS_CHANGE', // Generic type or specific based on field
                actorUserId: actorId,
                actorRole: actorRole,
                message: `Updated ${field} from "${(current as any)[field]}" to "${value}"`,
                metaJson: { field, oldValue: (current as any)[field], newValue: value }
            }
        })

        revalidatePath('/admin/sales-forms/excel')
        return { success: true }
    } catch (error) {
        console.error('Error updating field:', error)
        return { success: false, error: 'Failed to update' }
    }
}

export async function bulkUpdateSalesSubmissions(
    ids: string[],
    field: string,
    value: any,
    _actorId?: string,
    _actorRole?: 'SUPER_ADMIN' | 'TEAM'
) {
    try {
        const actor = await requireAdminOrTeam('sales_match')
        const actorId = actor.userId
        const actorRole = actor.role
        if (!ids.length) return { success: false, error: 'No IDs provided' }

        const dataToUpdate: any = {}
        dataToUpdate[field] = value

        // Handle timestamps
        if (field === 'nextActionAt' && value) {
            dataToUpdate[field] = new Date(value)
        }

        // Update all
        await prisma.salesFormSubmission.updateMany({
            where: { id: { in: ids } },
            data: dataToUpdate
        })

        // Log for each (Batch create is better but iterating is fine for <100 items usually)
        const logs = ids.map(id => ({
            salesMatchId: id,
            type: 'BULK_UPDATE',
            actorUserId: actorId,
            actorRole: actorRole,
            message: `Bulk updated ${field} to "${value}"`,
            metaJson: { field, newValue: value }
        }))

        await prisma.salesMatchActivity.createMany({
            data: logs
        })

        revalidatePath('/admin/sales-forms/excel')
        return { success: true }

    } catch (error) {
        console.error('Error bulk updating:', error)
        return { success: false, error: 'Bulk update failed' }
    }
}

export async function deleteSalesSubmissions(ids: string[], _actorId?: string) {
    const actor = await requireAdmin({ masterOnly: true })
    const actorId = actor.userId
    if (!ids || !ids.length) return { success: false, error: 'No IDs provided' }
    
    const results = {
        deletedCount: 0,
        failedIds: [] as string[]
    }
    
    for (const id of ids) {
        try {
            await prisma.$transaction(async (tx) => {
                // Safely delete associated logs first to prevent orphaned records
                await tx.salesFormEmailLog.deleteMany({ where: { submissionId: id } })
                await tx.salesFormWebhookLog.deleteMany({ where: { submissionId: id } })
                
                // Then delete the main submission
                // NOTE: prisma configuration cascading delete applies to `SalesMatchActivity` natively
                await tx.salesFormSubmission.delete({ where: { id } })
            })
            results.deletedCount++
        } catch (error) {
            console.error(`Error deleting submission ${id}:`, error)
            results.failedIds.push(id)
        }
    }
    
    if (results.deletedCount > 0) {
        await prisma.systemLog.create({
            data: {
                level: 'INFO',
                category: 'SALES_MATCH_DELETE',
                message: `Bulk deleted ${results.deletedCount} sales submission(s)`,
                details: { deletedIds: ids, failedIds: results.failedIds, actor: actorId }
            }
        })
        revalidatePath('/admin/sales-forms/excel')
        revalidatePath('/admin/sales-forms/matches')
    }
    
    return { 
        success: results.failedIds.length === 0, 
        partialSuccess: results.deletedCount > 0 && results.failedIds.length > 0,
        ...results 
    }
}
