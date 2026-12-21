'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { sendNotification } from "@/lib/notification-service"

export async function testEmailAlert(email: string) {
    await requireAdmin({ masterOnly: true });
    try {
        console.log('[Test] Triggering Email Test to:', email)
        await sendNotification('new_lead', {
            name: 'Test Email User',
            email: email || 'test@example.com',
            phone: '+0000000000',
            serviceInterest: 'Email Alert Test',
            source: 'Admin Config Test'
        })
        return { success: true }
    } catch (error) {
        return { success: false, error: String(error) }
    }
}


