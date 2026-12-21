'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getAnalyticsSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const settings = await prisma.analyticsSettings.findFirst()
        if (!settings) return {}

        return {
            ...settings,
            gaServiceAccount: settings.gaServiceAccount ? '********' : '',
            metaAccessToken: settings.metaAccessToken ? '********' : ''
        }
    } catch (error) {
        console.error('Failed to fetch analytics settings:', error)
        return {}
    }
}

// --- Safe Mode Helper ---
function resolveUpdateValue(newValue: any, existingValue: any, isSecret = false) {
    const val = typeof newValue === 'string' ? newValue.trim() : newValue

    // 1. Secret Masking: If masked, keep existing
    if (isSecret && val === '********') {
        return existingValue
    }

    // 2. Secret Safety: If secret is empty, keep existing (strict safe mode)
    if (isSecret && (val === '' || val === undefined || val === null)) {
        return existingValue
    }

    // 3. Standard Fields: If undefined/null, keep existing (missing from form)
    // BUT if it's an empty string "", we ALLOW it (User intentionally cleared it)
    if (val === undefined || val === null) {
        return existingValue
    }

    return val
}

export async function updateAnalyticsSettings(formData: FormData) {
    await requireAdmin({ masterOnly: true });
    console.log('[AnalyticsUpdate] Received Update Request (Safe Mode)')
    try {
        const existing = await prisma.analyticsSettings.findFirst() || {} as any

        // Prepare Update Data
        const updateData = {
            // GA4
            gaEnabled: formData.get('gaEnabled') === 'on',
            gaMeasurementId: resolveUpdateValue(formData.get('gaMeasurementId'), existing.gaMeasurementId),
            ga4PropertyId: resolveUpdateValue(formData.get('ga4PropertyId'), existing.ga4PropertyId),
            gaServiceAccount: resolveUpdateValue(formData.get('gaServiceAccount'), existing.gaServiceAccount, true), // Secret-like (JSON)

            // Meta Pixel
            fbPixelEnabled: formData.get('fbPixelEnabled') === 'on',
            fbPixelId: resolveUpdateValue(formData.get('fbPixelId'), existing.fbPixelId),
            metaAccessToken: resolveUpdateValue(formData.get('metaAccessToken'), existing.metaAccessToken, true), // Secret

            // Scripts
            customHeadScripts: resolveUpdateValue(formData.get('customHeadScripts'), existing.customHeadScripts),
            customBodyScripts: resolveUpdateValue(formData.get('customBodyScripts'), existing.customBodyScripts),
        }

        // Handle JSON Events (GA) - if passed
        const gaEventsString = formData.get('gaEvents') as string
        if (gaEventsString) {
            try {
                (updateData as any).gaEvents = JSON.parse(gaEventsString)
            } catch (e) {
                console.error('Invalid JSON for gaEvents')
            }
        }

        await prisma.analyticsSettings.upsert({
            where: { id: 'analytics' },
            update: updateData,
            create: {
                id: 'analytics',
                ...updateData
            }
        })

        revalidatePath('/', 'layout')
        revalidatePath('/admin/settings')
        return { success: true }
    } catch (error) {
        console.error('Failed to update analytics settings:', error)
        return { success: false, error: 'Failed to update settings: ' + (error instanceof Error ? error.message : String(error)) }
    }
}
