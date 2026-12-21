'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { verifyTurnstileToken } from '@/lib/turnstile';

export async function submitContactForm(data: any) {
    try {
        const { name, email, phone, serviceInterest, message, source = 'contact_form' } = data;

        // Basic validation
        if (!email && !phone) {
            return { success: false, error: 'Email or Phone is required.' };
        }

        // Spam Protection (always enforce when enabled in DB; never skip when token is omitted)
        const spamCheck = await verifyTurnstileToken(data.turnstileToken);
        if (!spamCheck.success) {
            return { success: false, error: spamCheck.error || 'Spam check failed.' };
        }


        // 1. Find existing Lead by Email or Phone
        // Build OR conditions only if values exist
        const conditions: any[] = [];
        if (email) conditions.push({ email: { equals: email, mode: 'insensitive' } });
        if (phone) conditions.push({ phone: { equals: phone } });

        let lead = null;
        if (conditions.length > 0) {
            lead = await prisma.lead.findFirst({
                where: { OR: conditions }
            });
        }

        // 2. Create or Update Lead
        if (lead) {
            lead = await prisma.lead.update({
                where: { id: lead.id },
                data: {
                    name: name || lead.name, // Don't overwrite if not provided
                    phone: phone || lead.phone,
                    email: email || lead.email,
                    description: message ? (lead.description + '\n\n' + message) : lead.description,
                    // Optionally update interest if missing
                    serviceInterest: lead.serviceInterest || serviceInterest,
                    updatedAt: new Date()
                }
            });
        } else {
            lead = await prisma.lead.create({
                data: {
                    name,
                    email,
                    phone,
                    serviceInterest,
                    description: message,
                    source
                }
            });
        }

        // 3. Create Contact Submission Record
        const submission = await prisma.contactSubmission.create({
            data: {
                leadId: lead.id,
                formData: data
            }
        });

        // n8n Hook
        import('@/lib/n8n-client').then(({ sendToN8n }) => {
            sendToN8n('form.contact_submission', {
                submissionId: submission.id,
                leadId: lead!.id,
                name: lead!.name,
                email: lead!.email,
                phone: lead!.phone,
                message: data.message,
                source
            }, 'form')
        })

        // Internal Notifications (Email, WA, Telegram)
        import('@/lib/notification-service').then(({ sendNotification }) => {
            sendNotification('contact_form', {
                name: lead!.name || 'N/A',
                email: lead!.email || 'N/A',
                phone: lead!.phone || 'N/A',
                message: data.message || 'No message',
                date: new Date().toLocaleString()
            })
        }).catch(err => console.error("Failed to send internal notification:", err))

        // Auto-Reply (via Notification Service)
        if (email) {
            import('@/lib/notification-service').then(({ sendAutoReply }) => {
                sendAutoReply(email, {
                    name: name || 'Valued Customer',
                    email: email,
                    message: message || '',
                    serviceInterest: serviceInterest || 'General Inquiry'
                }, 'contact_form') // Using 'contact_form' as the ID for settings
            }).catch(err => console.error("Failed to send auto-reply:", err))
        }

        // Revalidate admin leads path if needed (e.g., /admin/leads)
        revalidatePath('/admin/leads');

        return { success: true, leadId: lead.id };
    } catch (error) {
        console.error('Error submitting contact form:', error);
        return { success: false, error: 'Failed to submit form.' };
    }
}
