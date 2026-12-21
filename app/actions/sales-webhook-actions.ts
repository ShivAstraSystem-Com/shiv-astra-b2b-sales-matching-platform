'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma';
import { triggerSalesWebhook } from '@/lib/n8n/sales-webhook';
import { revalidatePath } from 'next/cache';

export async function retryWebhook(logId: string) {
    await requireAdmin({ masterOnly: true });
    try {
        // 1. Get Log to know submission and event
        const log = await (prisma as any).salesFormWebhookLog.findUnique({ where: { id: logId } });
        if (!log) return { success: false, error: 'Log not found' };

        // 2. Trigger
        // Note: triggerSalesWebhook creates a NEW log entry.
        // Should we update the old one or create new?
        // Standard pattern is create new attempt. 
        // But maybe the UI wants to see it as a "Retry".
        // The Request says "Retry button". usually retrying creates a new attempt log.

        const res = await triggerSalesWebhook({
            submissionId: log.submissionId,
            eventType: log.eventType as any
        });

        revalidatePath('/admin/sales-forms/webhook-logs');
        return res;
    } catch (e: any) {
        return { success: false, error: e.message };
    }
}
