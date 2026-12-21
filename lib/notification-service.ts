
import { prisma } from '@/lib/prisma'
import nodemailer from 'nodemailer'
import { isExternalIntegrationsDisabled } from '@/lib/demo-mode'

// Basic Types
type EventType = 'new_lead' | 'contact_form' | 'payment_success' | 'payment_failed'

interface NotificationPayload {
    name?: string
    email?: string
    phone?: string
    page?: string
    message?: string
    amount?: string | number
    [key: string]: any
}

export const NOTIFICATION_EVENTS: Record<EventType, { label: string, defaultSubject: string, defaultTemplate: string }> = {
    new_lead: {
        label: 'New Lead Submission',
        defaultSubject: 'New Lead: {{name}}',
        defaultTemplate: 'You have a new lead!\n\nName: {{name}}\nEmail: {{email}}\nPhone: {{phone}}\nInterest: {{serviceInterest}}\n\nSource: {{source}}'
    },
    contact_form: {
        label: 'Contact Form Submission',
        defaultSubject: 'Contact Request from {{name}}',
        defaultTemplate: 'New contact form submission.\n\nName: {{name}}\nEmail: {{email}}\nMessage: {{message}}'
    },
    payment_success: {
        label: 'Payment Received',
        defaultSubject: 'Payment Received: {{amount}}',
        defaultTemplate: 'Success! Received payment of {{amount}} from {{customerName}}.'
    },
    payment_failed: {
        label: 'Payment Failed',
        defaultSubject: 'Payment Failed',
        defaultTemplate: 'Payment failed for {{customerName}}. Amount: {{amount}}.'
    }
}

import { renderTemplate } from './template-renderer';

export async function sendNotification(event: EventType, payload: NotificationPayload) {
    console.log(`[Notification] Triggered: ${event}`)

    // 1. Get Settings
    const settings = await prisma.notificationSettings.findUnique({ where: { id: 'notifications' } })
    if (!settings) {
        console.warn('[Notification] No settings found. Skipping.')
        return
    }

    const eventsConfig = (settings.eventsConfig as any) || {}
    const eventConfig = eventsConfig[event]

    if (!eventConfig || !eventConfig.enabled) {
        console.log(`[Notification] Event ${event} is disabled.`)
        return
    }

    const template = eventConfig.template || NOTIFICATION_EVENTS[event].defaultTemplate
    const messageBody = renderTemplate(template, payload)

    // 2. Send Email
    if (settings.emailEnabled && settings.emailRecipients) {
        await sendEmail(settings, event, messageBody, payload)
    }

    // 3. Telegram & WhatsApp Removed
    // Code paths for these channels have been disabled per user request.
}

async function sendEmail(settings: any, event: EventType, body: string, payload: NotificationPayload) {
    if (isExternalIntegrationsDisabled()) {
        console.log(`[DEMO EMAIL] Event=${event} Body=${body.slice(0, 120)}`)
        await logNotification(event, 'email', 'sent_demo', 'demo@example.test', 'Captured locally (Demo Mode)')
        return
    }
    try {
        // Get SMTP Settings
        const integrations = await prisma.integrationSettings.findUnique({ where: { id: 'integrations' } })
        if (!integrations || !integrations.smtpHost) {
            throw new Error('SMTP not configured in Integrations')
        }

        const transporter = nodemailer.createTransport({
            host: integrations.smtpHost,
            port: integrations.smtpPort || 587,
            secure: integrations.smtpSecure,
            auth: {
                user: integrations.smtpUser || '',
                pass: integrations.smtpPassword || '',
            },
        })

        const eventsConfig = (settings.eventsConfig as any) || {}
        const eventConfig = eventsConfig[event] || {}

        const recipients = settings.emailRecipients.split(',').map((e: string) => e.trim())
        const subjectTemplate = eventConfig.subject || NOTIFICATION_EVENTS[event].defaultSubject
        const subject = renderTemplate(subjectTemplate, payload)

        for (const recipient of recipients) {
            try {
                await transporter.sendMail({
                    from: `"${integrations.fromName || 'ShivAstra'}" <${integrations.fromEmail || integrations.smtpUser}>`,
                    to: recipient,
                    subject: subject,
                    text: body,
                })

                await logNotification(event, 'email', 'sent', recipient, 'Success')
            } catch (err: any) {
                console.error(`[Notification] Email failed to ${recipient}:`, err.message)
                await logNotification(event, 'email', 'failed', recipient, err.message)
            }
        }
    } catch (error: any) {
        console.error('[Notification] Email setup failed:', error.message)
        await logNotification(event, 'email', 'failed', 'system', 'SMTP Setup Error: ' + error.message)
    }
}

// function sendTelegram removed

// function sendWhatsApp removed

async function logNotification(event: string, channel: string, status: string, recipient: string, message: string, payload?: any) {
    await prisma.notificationLog.create({
        data: {
            event,
            channel,
            status,
            recipient,
            message,
            payload: payload || {}
        }
    })
}

export async function sendAutoReply(toEmail: string, payload: any, formId: string = 'contact_form', settingsOverride?: any) {
    console.log(`[Notification] Attempting Auto-Reply to: ${toEmail}`)

    let settings;

    if (settingsOverride) {
        console.log(`[Notification] Using Override Settings for ${formId}`);
        settings = settingsOverride;
    } else {
        settings = await prisma.formSettings.findFirst({
            where: {
                id: formId,
                autoReply: true
            }
        });
    }

    if (!settings || !settings.replySubject) {
        console.log(`[Notification] Auto-reply disabled or missing config for ${formId}.`)
        return { success: false, error: 'Auto-reply disabled or missing configuration.' }
    }

    if (isExternalIntegrationsDisabled()) {
        console.log(`[DEMO AUTO-REPLY] Form=${formId} To=${toEmail}`)
        await logNotification('auto_reply', 'email', 'sent_demo', toEmail, 'Captured locally (Demo Mode)', { formId })
        return { success: true, demo: true }
    }

    try {
        const integrations = await prisma.integrationSettings.findUnique({ where: { id: 'integrations' } })
        if (!integrations || !integrations.smtpHost) {
            console.warn('[Notification] SMTP not configured. Cannot send auto-reply.')
            await logNotification('auto_reply', 'email', 'failed', toEmail, 'SMTP Configuration Missing', { formId })
            return { success: false, error: 'SMTP not configured.' }
        }

        const transporter = nodemailer.createTransport({
            host: integrations.smtpHost,
            port: integrations.smtpPort || 587,
            secure: integrations.smtpSecure,
            auth: {
                user: integrations.smtpUser || '',
                pass: integrations.smtpPassword || '',
            },
        })

        // Prepare Content
        const s = settings as any;
        const mode = s.replyMode?.toUpperCase() || 'TEXT'; // Ensure uppercase

        // Variable Replacement
        const subject = renderTemplate(settings.replySubject, payload);
        const textRaw = settings.replyBody || '';
        const htmlRaw = s.replyBodyHtml || '';

        const textBody = renderTemplate(textRaw, payload);
        const htmlBody = renderTemplate(htmlRaw, payload);

        // Mail Options Construction
        const mailOptions: any = {
            from: `"${integrations.fromName || 'ShivAstra'}" <${integrations.fromEmail || integrations.smtpUser}>`,
            to: toEmail,
            subject: subject,
        };

        // Logic for Modes
        if (mode === 'HTML') {
            if (htmlBody) {
                mailOptions.html = htmlBody;
            } else {
                // Fallback if HTML mode but no HTML content
                mailOptions.text = textBody;
            }
        } else if (mode === 'BOTH') {
            if (htmlBody) mailOptions.html = htmlBody;
            if (textBody) mailOptions.text = textBody;
        } else {
            // TEXT mode
            mailOptions.text = textBody;
        }

        // Safety check
        if (!mailOptions.text && !mailOptions.html) {
            console.warn('[Notification] Auto-reply has no content. Skipping send.');
            return { success: false, error: 'Auto-reply has no content (Subject/Body is empty).' };
        }

        // Send Email
        await transporter.sendMail(mailOptions)

        // Log with modeUsed
        const modeUsed = mailOptions.html ? (mailOptions.text ? 'BOTH' : 'HTML') : 'TEXT';

        await logNotification('auto_reply', 'email', 'sent', toEmail, 'Auto-Reply Sent', {
            formId,
            modeUsed,
            subject,
            templateId: 'custom_form_reply'
        })
        console.log(`[Notification] Auto-Reply sent to ${toEmail} (Mode: ${modeUsed})`)

    } catch (error: any) {
        console.error(`[Notification] Auto-Reply failed to ${toEmail}:`, error.message)
        await logNotification('auto_reply', 'email', 'failed', toEmail, error.message, {
            formId,
            subject: settings?.replySubject
        })
        // Return failure instead of throwing
        return { success: false, error: error.message }
    }

    return { success: true }
}
