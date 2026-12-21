'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/admin-auth'

export async function getNotificationSettings() {
    await requireAdmin({ masterOnly: true });
    let [settings, integrations] = await Promise.all([
        prisma.notificationSettings.findUnique({ where: { id: 'notifications' } }),
        prisma.integrationSettings.findUnique({ where: { id: 'integrations' } })
    ])

    if (!settings) {
        settings = await prisma.notificationSettings.create({
            data: {
                id: 'notifications',
                eventsConfig: {
                    new_lead: { enabled: true, template: '' },
                    contact_form: { enabled: true, template: '' },
                    payment_success: { enabled: true, template: '' }
                }
            }
        })
    }

    // Merge integration status into settings for UI convenience
    return {
        ...settings,
        telegramEnabled: integrations?.telegramEnabled ?? false,
        whatsappCloudEnabled: (integrations?.whatsappCloudApiAccessToken && integrations.whatsappPhoneNumberId) ? true : false
    }
}

export async function updateNotificationSettings(data: any) {
    await requireAdmin({ masterOnly: true });
    try {
        // 1. Update Notification Settings
        await prisma.notificationSettings.update({
            where: { id: 'notifications' },
            data: {
                emailEnabled: data.emailEnabled,
                emailRecipients: data.emailRecipients,
                whatsappEnabled: data.whatsappEnabled, // This is the old/simple global toggle
                whatsappNumber: data.whatsappNumber,
                eventsConfig: data.eventsConfig
            }
        })

        // 2. Update Integration Settings (for Telegram toggle)
        if (typeof data.telegramEnabled === 'boolean') {
            await prisma.integrationSettings.upsert({
                where: { id: 'integrations' },
                create: { id: 'integrations', telegramEnabled: data.telegramEnabled },
                update: { telegramEnabled: data.telegramEnabled }
            })
        }

        revalidatePath('/admin/notifications')
        return { success: true }
    } catch (error) {
        console.error('Failed to update notifications:', error)
        return { success: false, error: 'Update failed' }
    }
}

export async function getNotificationLogs(page = 1, limit = 20) {
    await requireAdmin({ masterOnly: true });
    try {
        const skip = (page - 1) * limit

        const [logs, total] = await Promise.all([
            prisma.notificationLog.findMany({
                orderBy: { createdAt: 'desc' },
                take: limit,
                skip
            }),
            prisma.notificationLog.count()
        ])

        // Serialize dates to regular strings to avoid "Date object" warnings in client components
        const safeLogs = logs.map(log => ({
            ...log,
            createdAt: log.createdAt.toISOString()
        }))

        return { logs: safeLogs, total, page, limit }
    } catch (error) {
        console.error('Failed to fetch notification logs:', error)
        return { logs: [], total: 0, page, limit, error: 'Failed to fetch logs' }
    }
}
