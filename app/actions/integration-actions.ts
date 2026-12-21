'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/admin-auth'
import { isExternalIntegrationsDisabled } from '@/lib/demo-mode'
import nodemailer from 'nodemailer'

// --- Actions ---

export async function getIntegrationSettings() {
    try {
        const settings = await prisma.integrationSettings.findUnique({
            where: { id: 'integrations' }
        })

        if (!settings) return { success: true, settings: null }

        // Mask Password
        const masked = {
            ...settings,
            smtpPassword: settings.smtpPassword ? '********' : null,
            turnstileSecretKey: settings.turnstileSecretKey ? '********' : null,
            n8nSecretToken: settings.n8nSecretToken ? '********' : null,
            // Messaging secrets removed
        }

        return { success: true, settings: masked }
    } catch (error) {
        console.error('Failed to get integration settings:', error)
        return { success: false, error: 'Failed to load settings' }
    }
}

// --- Safe Mode Helper (Duplicate to avoid export issues, keeping it self-contained) ---
function resolveUpdateValue(newValue: any, existingValue: any, isSecret = false) {
    const val = typeof newValue === 'string' ? newValue.trim() : newValue

    // Secrets: Strict protection
    if (isSecret && (val === '********' || val === '' || val === undefined || val === null)) {
        return existingValue
    }

    // Normal Fields: Allow empty string (Clear), but protect against missing/undefined
    if (val === undefined || val === null) return existingValue

    return val
}

export async function updateIntegrationSettings(data: any) {
    try {
        await requireAdmin({ masterOnly: true })
        const existing = await prisma.integrationSettings.findUnique({
            where: { id: 'integrations' }
        }) || {} as any

        // Prepare Update Data with Safe Mode
        // We carefully only take what is passed in 'data', but if 'data' comes from a form, 
        // it might have empty strings.

        // Note: The UI for this action (integrations/page.tsx) uses a state object `settings`.
        // If the user clears an input in internal state and hits save, it sends "".
        // Our Safe Mode rule says "Don't save empty string".
        // This means the user CANNOT clear a field using the normal inputs.
        // This is the "Safe Mode" tradeoff requested to prevent accidental wipes.

        const updatePayload = {
            // SMTP
            smtpHost: resolveUpdateValue(data.smtpHost, existing.smtpHost),
            smtpPort: data.smtpPort ? (typeof data.smtpPort === 'string' ? parseInt(data.smtpPort) : data.smtpPort) : existing.smtpPort,
            smtpUser: resolveUpdateValue(data.smtpUser, existing.smtpUser),
            smtpPassword: resolveUpdateValue(data.smtpPassword, existing.smtpPassword, true),
            smtpSecure: data.smtpSecure !== undefined ? data.smtpSecure : existing.smtpSecure,
            fromName: resolveUpdateValue(data.fromName, existing.fromName),
            fromEmail: resolveUpdateValue(data.fromEmail, existing.fromEmail),

            // WhatsApp Routing (Legacy/Frontend)
            waDefaultNumber: resolveUpdateValue(data.waDefaultNumber, existing.waDefaultNumber),
            waMessageTemplate: resolveUpdateValue(data.waMessageTemplate, existing.waMessageTemplate),
            waOpenInNewTab: data.waOpenInNewTab !== undefined ? data.waOpenInNewTab : existing.waOpenInNewTab,
            waUrlFormat: resolveUpdateValue(data.waUrlFormat, existing.waUrlFormat),
            // waGlobalEnabled removed/ignored
        }

        await prisma.integrationSettings.upsert({
            where: { id: 'integrations' },
            create: { id: 'integrations', ...updatePayload },
            update: updatePayload
        })

        revalidatePath('/admin/integrations')
        revalidatePath('/admin/settings')
        return { success: true }
    } catch (error) {
        console.error('Failed to update integration settings:', error)
        return { success: false, error: 'Failed to update settings' }
    }
}

export async function sendTestEmail(toEmail: string) {
    try {
        await requireAdmin({ masterOnly: true })
        if (isExternalIntegrationsDisabled()) {
            return { success: true, message: `[DEMO MODE] Simulated test email to ${toEmail} (no SMTP call made).` }
        }
        const settings = await prisma.integrationSettings.findUnique({
            where: { id: 'integrations' }
        })

        if (!settings || !settings.smtpHost || !settings.smtpUser || !settings.smtpPassword) {
            return { success: false, error: 'SMTP Settings are incomplete.' }
        }

        const transporter = nodemailer.createTransport({
            host: settings.smtpHost,
            port: settings.smtpPort || 587,
            secure: settings.smtpSecure, // true for 465, false for other ports
            auth: {
                user: settings.smtpUser,
                pass: settings.smtpPassword,
            },
        })

        const info = await transporter.sendMail({
            from: `"${settings.fromName || 'Admin'}" <${settings.fromEmail || settings.smtpUser}>`,
            to: toEmail,
            subject: "Test Email from ShivAstra Admin",
            text: "This is a test email to verify your SMTP settings.",
            html: "<b>This is a test email</b> to verify your SMTP settings.",
        })

        return { success: true, messageId: info.messageId }
    } catch (error: any) {
        console.error('Test email failed:', error)
        return { success: false, error: error.message || 'Failed to send test email' }
    }
}
