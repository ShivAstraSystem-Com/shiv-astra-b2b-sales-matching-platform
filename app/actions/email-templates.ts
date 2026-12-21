'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function updateEmailTemplate(key: string, data: {
    subject: string;
    text_body: string;
    html_body: string;
    format: string; // TEXT, HTML, BOTH
}) {
    await requireAdmin({ masterOnly: true });
    try {
        await prisma.salesFormEmailTemplate.update({
            where: { templateKey: key },
            data: {
                subject: data.subject,

                // New Fields
                format: data.format,
                text_body: data.text_body,
                html_body: data.html_body,

                // Sync Legacy Fields for backward compat
                mode: data.format,
                bodyText: data.text_body || '',
                bodyHtml: data.html_body
            }
        });
        revalidatePath('/admin/sales-forms/templates');
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: 'Failed to update template' };
    }
}

export async function testEmailTemplate(data: {
    to: string;
    subject: string;
    text_body: string;
    html_body: string;
    format: string;
}) {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await prisma.integrationSettings.findUnique({ where: { id: 'integrations' } });

        if (!settings?.smtpHost) {
            return { success: false, error: 'SMTP not configured' };
        }

        const nodemailer = (await import('nodemailer')).default;
        console.log('[TestEmail] Config:', {
            host: settings.smtpHost,
            port: settings.smtpPort,
            user: settings.smtpUser,
            secure: settings.smtpSecure
        });

        const transporter = nodemailer.createTransport({
            host: settings.smtpHost,
            port: settings.smtpPort || 587,
            secure: settings.smtpSecure,
            auth: {
                user: settings.smtpUser || '',
                pass: settings.smtpPassword || '',
            },
        });

        const { renderTemplate } = await import('@/lib/template-renderer');

        // Mock Context for Test Send
        const mockContext = {
            name: 'Test User',
            email: data.to,
            phone: '123-456-7890',
            businessName: 'Test Business Inc.',
            serviceInterest: 'Test Service',
            message: 'This is a test message content.'
        };

        const subject = renderTemplate(data.subject, mockContext);
        const textBody = renderTemplate(data.text_body || '', mockContext);
        const htmlBody = renderTemplate(data.html_body || '', mockContext);

        const mailOptions: any = {
            from: `"${settings.fromName || 'ShivAstra'}" <${settings.fromEmail || settings.smtpUser}>`,
            to: data.to,
            subject: `[TEST] ${subject}`,
        };

        if (data.format === 'HTML') {
            mailOptions.html = htmlBody || '<p>No HTML Body</p>';
            if (!htmlBody) mailOptions.text = textBody;
        } else if (data.format === 'BOTH') {
            mailOptions.text = textBody || 'No Text Body';
            mailOptions.html = htmlBody || '<p>No HTML Body</p>';
        } else {
            // TEXT
            mailOptions.text = textBody || 'No Text Body';
        }

        await transporter.sendMail(mailOptions);
        return { success: true };

    } catch (e: any) {
        console.error('Test Send Error:', e);
        return { success: false, error: e.message };
    }
}
