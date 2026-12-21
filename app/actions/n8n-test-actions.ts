'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { sendToN8n } from "@/lib/n8n-client"

export async function testN8nLead() {
    await requireAdmin({ masterOnly: true });
    try {
        const result = await sendToN8n('lead.created', {
            id: 'test-lead-id',
            name: 'Test User',
            email: 'test@example.com',
            phone: '+0000000000',
            message: 'This is a test lead from the admin panel',
            source: 'admin_test',
            createdAt: new Date()
        }, 'lead')
        return result
    } catch (error) {
        return { success: false, error: String(error) }
    }
}

export async function testN8nPayment() {
    await requireAdmin({ masterOnly: true });
    try {
        const result = await sendToN8n('payment.success', {
            id: 'test-order-id',
            amount: 999,
            currency: 'INR',
            customerEmail: 'test@example.com',
            gateway: 'SETUP_TEST',
            transactionId: 'tx_test_12345',
            paidAt: new Date()
        }, 'payment')
        return result
    } catch (error) {
        return { success: false, error: String(error) }
    }
}

export async function testN8nAlert() {
    await requireAdmin({ masterOnly: true });
    try {
        // We trigger the logger, which triggers the hook
        // OR we can call sendToN8n directly with 'system.alert' to verifying specific targeting
        // The user requirement says "Trigger a test critical error log entry" for verification.
        // But for the BUTTON, it says "call sendToN8n()".
        // Calling sendToN8n directly is safer for a "Test Button" to avoid cluttering real logs if possible,
        // but `system.alert` usually comes from logs.
        // Let's call sendToN8n direct to match the 'Test Button' requirement of "Call sendToN8n()".

        const result = await sendToN8n('system.alert', {
            type: 'TEST_ALERT',
            message: 'This is a test system alert from the admin panel',
            category: 'SYSTEM',
            createdAt: new Date()
        }, 'system')
        return result
    } catch (error) {
        return { success: false, error: String(error) }
    }
}

export async function testN8nReport() {
    await requireAdmin({ masterOnly: true });
    try {
        const result = await sendToN8n('analytics.weekly_report', {
            reportDate: new Date(),
            totalLeads: 15,
            totalSales: 4500,
            activeUsers: 120,
            summary: 'This is a test analytics report from the admin panel.',
            metrics: {
                visitors: 1250,
                bounceRate: "45%"
            }
        }, 'analytics')
        return result
    } catch (error) {
        return { success: false, error: String(error) }
    }
}
