'use server'

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { verifyTurnstileToken } from '@/lib/turnstile';

export async function submitSalesForm(data: any) {
    try {
        console.log("Submitting Sales Form:", data);

        // Spam Protection (centralized guard; fails closed in production, safe bypass in Demo Mode)
        const spamCheck = await verifyTurnstileToken(data.turnstileToken);
        if (!spamCheck.success) {
            return { success: false, error: spamCheck.error || 'Spam check failed.' };
        }


        // Map frontend data to DB schema
        // Frontend: businessName, city, whatsappNumber, yourName, email
        // Backend: businessName, city, whatsapp, applicantName, email

        const submission = await prisma.salesFormSubmission.create({
            data: {
                applicantName: data.yourName,
                businessName: data.businessName,
                city: data.city,
                whatsapp: data.whatsappNumber,
                email: data.email || null,
                status: 'NEW',

                // Store full payload for fields not in top-level columns
                formDataJson: data,

                // New Fields Mapped
                bestTime: data.bestTime,
                serviceArea: data.serviceArea,
                contentStatus: data.contentStatus,
                contentBlocker: data.contentBlocker,
                contentDeliveryInterest: data.contentDeliveryInterest,
                teamDetails: data.teamDetails,
            }
        });

        console.log("Created SalesFormSubmission:", submission.id);

        // 3. Revalidate
        revalidatePath('/forms/sales');
        revalidatePath('/admin/sales-forms');

        // 4. Trigger Webhook (Async, best effort)
        import('@/lib/n8n-client').then(({ sendToN8n }) => {
            sendToN8n('sales_form.submitted', {
                submissionId: submission.id,
                applicantName: data.yourName,
                businessName: data.businessName,
                city: data.city,
                whatsapp: data.whatsappNumber,
                email: data.email,
                status: 'NEW',
                formData: data
            }, 'form')
        })

        // Internal Notifications
        import('@/lib/notification-service').then(({ sendNotification }) => {
            sendNotification('new_lead', {
                name: data.yourName,
                email: data.email || 'N/A',
                phone: data.whatsappNumber || 'N/A',
                message: `New Sales Inquiry.\nBusiness: ${data.businessName}\nCity: ${data.city}`,
                date: new Date().toLocaleString(),
                // Context for Template Engine
                BusinessName: data.businessName,
                City: data.city,
                BestTime: data.bestTime || 'N/A',
                ServiceArea: data.serviceArea || 'N/A',
                ContentStatus: data.contentStatus || 'N/A',
                ContentBlocker: data.contentBlocker || 'N/A',
                DeliveryInterest: data.contentDeliveryInterest || 'N/A',
                TeamDetails: data.teamDetails || 'N/A'
            })
        }).catch(err => console.error("Failed to send internal notification:", err))

        return { success: true, submissionId: submission.id };
    } catch (error) {
        console.error("Sales Form Submission Error:", error);
        return { success: false, error: 'Failed to submit form.' };
    }
}
