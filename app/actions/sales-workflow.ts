'use server'

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { requireAdminOrTeam, requireAdmin } from '@/lib/admin-auth';
import { sendSalesEmail } from '@/lib/sales-emails';

export async function updateSalesStatus(id: string, status: string, notes?: string, _userId?: string) {
    try {
        const actor = await requireAdminOrTeam('sales_match');
        const userId = actor.userId;
        const submission = await prisma.salesFormSubmission.findUnique({ where: { id } });
        if (!submission) throw new Error("Submission not found");

        const auditEntry = {
            action: 'STATUS_CHANGE',
            from: submission.status,
            to: status,
            by: userId || 'SYSTEM',
            timestamp: new Date().toISOString(),
            note: notes
        };

        const currentLog = (submission.auditLogJson as any[]) || [];

        await prisma.salesFormSubmission.update({
            where: { id },
            data: {
                status,
                // Append verification notes if provided
                verificationNotes: notes ? (submission.verificationNotes ? submission.verificationNotes + '\n---\n' + notes : notes) : submission.verificationNotes,
                auditLogJson: [...currentLog, auditEntry]
            }
        });

        // Fetch sender details safely
        let senderName = 'ShivAstra Team';
        let senderRole = 'Account Manager';
        
        if (userId) {
            try {
                // Resolve name from DB (try both tables to be safe, admin vs team)
                const teamUser = await prisma.teamUser.findUnique({ where: { id: userId }, select: { name: true } });
                const adminUser = teamUser ? null : await prisma.user.findUnique({ where: { id: userId }, select: { name: true, role: true } });
                
                if (teamUser?.name) {
                    senderName = teamUser.name;
                } else if (adminUser?.name) {
                    senderName = adminUser.name;
                    senderRole = adminUser.role === 'SUPER_ADMIN' ? 'Administrator' : 'Account Manager';
                }
            } catch (e) {
                console.warn('Could not fetch sender details');
            }
        }

        // --- EMAIL TRIGGERS ---
        const data = submission.formDataJson as any;
        const placeholders = {
            Name: submission.applicantName || 'Valued Client',
            BusinessName: submission.businessName || 'Your Business',
            City: submission.city || 'your city',
            WhatsApp: submission.whatsapp || '',
            Requirement: data.requirementSummary || 'your requirements',
            // Required additions
            senderName: senderName,
            senderRole: senderRole,
            sessionId: id,
            MatchCompany: 'Verified Partner',
            MatchService: 'Requested Services',
            MatchLocation: 'Verified Location',
            // Default fallbacks for specific templates, logic can be refined
            MatchedBusinessName: 'Verified Partner',
            FitReason: notes || 'Matches your criteria',
            ContactMethod: 'WhatsApp',
            NextStep: 'Check your WhatsApp for details'
        };

        if (submission.email) {
            // Logic: Send email based on NEW status
            if (status === 'IN_REVIEW' && submission.status === 'NEW') {
                await sendSalesEmail('AUTO_REPLY', { submissionId: id, toEmail: submission.email, placeholders });
            } else if (status === 'VERIFIED') {
                await sendSalesEmail('VERIFIED', { submissionId: id, toEmail: submission.email, placeholders });
            } else if (status === 'MATCH_FOUND' || status === 'MATCH_SHARED') {
                await sendSalesEmail('MATCH_SHARED', { submissionId: id, toEmail: submission.email, placeholders });
            } else if (status === 'REJECTED' || status === 'NO_MATCH') {
                await sendSalesEmail('NO_MATCH', { submissionId: id, toEmail: submission.email, placeholders });
            }
        }

        // --- WEBHOOK TRIGGERS ---
        // Fire webhook based on status change
        let webhookEvent: 'sales_form.verified' | 'sales_form.match_shared' | 'sales_form.no_match' | null = null;

        if (status === 'VERIFIED') webhookEvent = 'sales_form.verified';
        else if (status === 'MATCH_SHARED' || status === 'MATCH_FOUND') webhookEvent = 'sales_form.match_shared';
        else if (status === 'NO_MATCH' || status === 'REJECTED') webhookEvent = 'sales_form.no_match';

        if (webhookEvent) {
            try {
                const { triggerSalesWebhook } = await import('@/lib/n8n/sales-webhook');
                await triggerSalesWebhook({ submissionId: id, eventType: webhookEvent });
            } catch (whErr) {
                console.error("Webhook trigger failed:", whErr);
            }
        }

        revalidatePath('/admin/sales-forms');
        revalidatePath(`/admin/sales-forms/${id}`);
        return { success: true };
    } catch (e: any) {
        console.error(e);
        return { success: false, error: 'Failed to update status' };
    }
}

export async function assignUser(id: string, userId: string) {
    try {
        await requireAdminOrTeam('sales_match');
        await prisma.salesFormSubmission.update({
            where: { id },
            data: { assignedToUserId: userId }
        });
        revalidatePath('/admin/sales-forms');
        return { success: true };
    } catch (e) {
        return { success: false, error: 'Failed to assign user' };
    }
}

export async function deleteSubmission(id: string) {
    try {
        await requireAdmin({ masterOnly: true });
        await prisma.salesFormSubmission.delete({ where: { id } });
        revalidatePath('/admin/sales-forms');
        return { success: true };
    } catch (e) {
        return { success: false, error: 'Failed to delete' };
    }
}
