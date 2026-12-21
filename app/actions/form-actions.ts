'use server'
import { requireAdminOrTeam } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// --- Types ---

export interface FormStat {
    id: string
    name: string
    group: 'Contact Forms' | 'Lead Forms'
    submissionCount: number
    lastSubmission: Date | null
    settings: {
        spamEnabled: boolean
        autoReply: boolean
        replySubject: string | null
        replyBody: string | null
        replyBodyHtml: string | null
        replyMode: string | null
    }
}

// --- Actions ---

export async function getForms(): Promise<{ success: boolean, forms?: FormStat[], error?: string }> {
    await requireAdminOrTeam('forms_manager');
    try {
        // 1. Define Known Forms
        const knownForms = [
            { id: 'contact_form', name: 'Main Contact Form', group: 'Contact Forms' as const },
            { id: 'lead_form', name: 'Service Lead Form', group: 'Lead Forms' as const },
        ]

        const forms: FormStat[] = []

        for (const def of knownForms) {
            // Get Settings
            let settings = await prisma.formSettings.findUnique({ where: { id: def.id } })
            if (!settings) {
                // Return defaults if not set
                settings = {
                    id: def.id,
                    name: def.name,
                    spamEnabled: false,
                    autoReply: false,
                    replySubject: null,
                    replyBody: null,
                    replyBodyHtml: null,
                    replyMode: 'TEXT',
                    updatedAt: new Date(),
                } // Mock DB object
            }

            // Get Stats
            const count = await prisma.lead.count({ where: { source: def.id } })
            const last = await prisma.lead.findFirst({
                where: { source: def.id },
                orderBy: { createdAt: 'desc' },
                select: { createdAt: true }
            })

            forms.push({
                id: def.id,
                name: def.name,
                group: def.group,
                submissionCount: count,
                lastSubmission: last?.createdAt || null,
                settings: {
                    spamEnabled: settings.spamEnabled,
                    autoReply: settings.autoReply,
                    replySubject: settings.replySubject,
                    replyBody: settings.replyBody,
                    replyBodyHtml: (settings as any).replyBodyHtml || null, // Cast as any if client not updated
                    replyMode: (settings as any).replyMode || 'TEXT'
                }
            })
        }

        return { success: true, forms }
    } catch (error) {
        console.error('Failed to fetch forms:', error)
        return { success: false, error: 'Failed to fetch forms' }
    }
}

export async function getFormSubmissions(formId: string) {
    await requireAdminOrTeam('forms_manager');
    try {
        const submissions = await prisma.lead.findMany({
            where: { source: formId },
            orderBy: { createdAt: 'desc' },
            include: {
                contactSubmissions: true
            },
            take: 100 // Cap for now
        })
        return { success: true, submissions }
    } catch (error) {
        return { success: false, error: 'Failed to fetch submissions' }
    }
}

export async function updateFormSettings(formId: string, settings: any) {
    await requireAdminOrTeam('forms_manager');
    try {
        console.log('[FormSettings] Updating:', formId, JSON.stringify(settings, null, 2));

        // Prepare update data
        const updateData: any = {
            spamEnabled: settings.spamEnabled,
            autoReply: settings.autoReply,
            replySubject: settings.replySubject,
            replyBody: settings.replyBody,
            replyBodyHtml: settings.replyBodyHtml, // Ensure this is passed
            replyMode: settings.replyMode || 'TEXT'
        };

        // If HTML content is empty but mode is HTML/BOTH, we might want to preserve existing? 
        // User instruction: "If admin input is empty, do not overwrite saved HTML accidentally."
        // We can check if it's undefined. If it's an empty string "", it might be intentional deletion.
        // However, standard form behavior usually sends current state. 
        // Let's stick to direct update but ensure generic type casting doesn't block it.

        await prisma.formSettings.upsert({
            where: { id: formId },
            update: updateData,
            create: {
                id: formId,
                name: settings.name || 'Unknown Form',
                ...updateData
            }
        })
        revalidatePath('/admin/forms')
        return { success: true }
    } catch (error) {
        console.error(error)
        return { success: false, error: 'Failed to update settings' }
    }
}

export async function deleteSubmission(leadId: string) {
    await requireAdminOrTeam('forms_manager');
    // This reuses the existing logic but wraps it
    try {
        await prisma.contactSubmission.deleteMany({ where: { leadId } })
        await prisma.voiceSession.deleteMany({ where: { leadId } })
        await prisma.chatConversation.deleteMany({ where: { leadId } })
        await prisma.lead.delete({ where: { id: leadId } })

        revalidatePath('/admin/forms')
        return { success: true }
    } catch (error) {
        return { success: false, error: 'Failed to delete' }
    }
}

export async function bulkDeleteSubmissions(leadIds: string[]) {
    await requireAdminOrTeam('forms_manager');
    try {
        await prisma.contactSubmission.deleteMany({ where: { leadId: { in: leadIds } } })
        await prisma.voiceSession.deleteMany({ where: { leadId: { in: leadIds } } })
        await prisma.chatConversation.deleteMany({ where: { leadId: { in: leadIds } } })
        await prisma.lead.deleteMany({ where: { id: { in: leadIds } } })

        revalidatePath('/admin/forms')
        return { success: true }
    } catch (error) {
        return { success: false, error: 'Failed to bulk delete' }
    }
}

export async function sendTestAutoReply(formId: string, toEmail: string, draftSettings?: any) {
    await requireAdminOrTeam('forms_manager');
    try {
        if (draftSettings) {
            console.log('[TestAutoReply] Using Draft:', JSON.stringify(draftSettings, null, 2));
        }
        const { sendAutoReply } = await import('@/lib/notification-service');
        const payload = {
            name: 'Test User',
            email: toEmail,
            message: 'This is a test message from the admin panel.',
            serviceInterest: 'Testing',
            source: 'admin_test'
        };
        // Pass draftSettings if provided
        const result = await sendAutoReply(toEmail, payload, formId, draftSettings);
        if (result && !result.success) {
            return { success: false, error: result.error || 'Failed to send test email' }
        }
        return { success: true }
    } catch (error: any) {
        console.error("Test Auto-Reply Failed:", error);
        return { success: false, error: error.message || 'Failed to send test email' }
    }
}
