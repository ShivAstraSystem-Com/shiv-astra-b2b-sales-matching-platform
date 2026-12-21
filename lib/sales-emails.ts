
import { prisma } from './prisma';
import nodemailer from 'nodemailer';
import { renderTemplate } from './template-renderer';
import { isExternalIntegrationsDisabled } from './demo-mode';

// Placeholder list: {{Name}}, {{BusinessName}}, {{City}}, {{MatchedBusinessName}}, {{Requirement}}, {{NextStep}}, {{WhatsApp}}, {{FitReason}}, {{ContactMethod}}

type SalesEmailKey = 'AUTO_REPLY' | 'VERIFIED' | 'MATCH_SHARED' | 'NO_MATCH';

interface SendContext {
    submissionId: string;
    toEmail: string;
    placeholders: Record<string, string>;
}

export async function sendSalesEmail(key: SalesEmailKey, context: SendContext) {
    const { submissionId, toEmail, placeholders } = context;

    try {
        // 1. Fetch Template
        const template = await prisma.salesFormEmailTemplate.findUnique({
            where: { templateKey: key }
        });

        if (!template) {
            console.error(`Missing template: ${key}`);
            await logEmail(submissionId, key, toEmail, 'NONE', 'FAILED', 'Template not found');
            return { success: false, error: 'Template not found' };
        }

        // 2. Fetch SMTP Settings
        const settings = await prisma.integrationSettings.findUnique({ where: { id: 'integrations' } });

        if (!settings || !settings.smtpHost) {
            console.warn('SMTP settings missing or incomplete. Using Mock/Log Mode.');
            // Fallback to mock behavior if no SMTP, but log as warning
            // Ideally we might want to fail here, but for now we'll just log
        }

        // 3. Prepare Content
        const format = template.format || 'TEXT';

        const subject = renderTemplate(template.subject, placeholders);
        const textBody = renderTemplate(template.text_body || template.bodyText || '', placeholders);
        const htmlBody = renderTemplate(template.html_body || template.bodyHtml || '', placeholders);


        // 4. Construct Email
        // If we have SMTP, setup transporter
        let transporter;
        if (settings?.smtpHost) {
            transporter = nodemailer.createTransport({
                host: settings.smtpHost,
                port: settings.smtpPort || 587,
                secure: settings.smtpSecure,
                auth: {
                    user: settings.smtpUser || '',
                    pass: settings.smtpPassword || '',
                },
            });
        }

        const mailOptions: any = {
            from: `"${settings?.fromName || 'ShivAstra'}" <${settings?.fromEmail || settings?.smtpUser || 'notifications@example.com'}>`,
            to: toEmail,
            subject: subject,
            headers: {
                'X-MS-TNEF-Correlator': '',
                'X-MS-Has-Attach': 'no'
            }
        };

        // Handle Formats: Always ensure a text body exists to prevent winmail.dat
        const fallbackText = htmlBody ? htmlBody.replace(/<[^>]*>?/gm, '\n').replace(/\n\s*\n/g, '\n').trim() : 'View message in your dashboard.';
        const cleanTextBody = textBody ? textBody : fallbackText;

        if (format === 'HTML' || format === 'BOTH') {
            if (htmlBody) mailOptions.html = htmlBody;
            mailOptions.text = cleanTextBody;
        } else {
            // Text
            mailOptions.text = cleanTextBody;
        }

        if (isExternalIntegrationsDisabled()) {
            console.log(`[DEMO SALES EMAIL] Key=${key} To=${toEmail} Subject=${subject}`);
            await logEmail(submissionId, key, toEmail, format, 'SENT (DEMO)');
            return { success: true, demo: true };
        }

        // 5. Send
        if (transporter) {
            console.log(`[EMAIL] Sending ${format} email to ${toEmail}`);
            await transporter.sendMail(mailOptions);
            await logEmail(submissionId, key, toEmail, format, 'SENT');
        } else {
            console.log(`[MOCK EMAIL - NO SMTP] To: ${toEmail}, Subject: ${subject}`);
            await logEmail(submissionId, key, toEmail, format, 'SENT (MOCK)');
        }

        return { success: true };

    } catch (e: any) {
        console.error('Email Send Error:', e);
        await logEmail(submissionId, key, toEmail, 'UNKNOWN', 'FAILED', e.message);
        return { success: false, error: e.message };
    }
}

async function logEmail(submissionId: string, templateKey: string, toEmail: string, format: string, status: string, error?: string) {
    try {
        await prisma.salesFormEmailLog.create({
            data: {
                submissionId,
                templateKey,
                sentTo: toEmail,
                status,
                error: error,
                metadataJson: { formatUsed: format }
            }
        });
    } catch (logErr) {
        console.error('Failed to write email log:', logErr);
    }
}
