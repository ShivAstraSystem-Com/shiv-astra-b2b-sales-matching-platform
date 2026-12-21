import { NextResponse } from 'next/server';
import { createOrMergeLead } from '@/lib/lead-manager';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // 1. Check Spam Protection (Turnstile)
        const settings = await prisma.integrationSettings.findUnique({
            where: { id: 'integrations' },
            select: { turnstileEnabled: true, turnstileSecretKey: true }
        });

        if (settings?.turnstileEnabled && settings?.turnstileSecretKey) {
            const token = body.turnstileToken;
            if (!token) {
                return NextResponse.json({ success: false, error: "Missing Turnstile Token" }, { status: 400 });
            }

            const formData = new FormData();
            formData.append('secret', settings.turnstileSecretKey);
            formData.append('response', token);
            // formData.append('remoteip', req.headers.get('x-forwarded-for') || req.socket.remoteAddress); // Optional

            const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
                method: 'POST',
                body: formData
            });

            const verifyData = await verifyRes.json();
            if (!verifyData.success) {
                console.error("Turnstile Verification Failed:", verifyData);
                return NextResponse.json({
                    success: false,
                    error: "Captcha Verification Failed (Invalid Token or Secret)."
                }, { status: 400 });
            }
        }

        // 2. Create/Merge Lead
        const lead = await createOrMergeLead({
            name: body.name,
            email: body.email,
            phone: body.phone,
            serviceInterest: body.serviceInterest,
            budgetMin: body.budgetMin ? parseFloat(body.budgetMin) : undefined,
            budgetMax: body.budgetMax ? parseFloat(body.budgetMax) : undefined,
            timeline: body.timeline,
            description: body.description,
            source: body.source || "contact_form",
            qualificationScore: body.qualificationScore,
            isQualified: body.isQualified
        });

        // 2. Log Contact Submission (if from contact form)
        // Even if merged, we log the raw submission
        await prisma.contactSubmission.create({
            data: {
                leadId: lead.id,
                formData: body
            }
        });

        // 3. Trigger Notifications
        // Using "import('...')" to avoid top-level import cycles if any, though standard import is fine usually.
        // We'll import at top level but for now let's just use the function.
        const { sendNotification, sendAutoReply } = await import('@/lib/notification-service');

        // Determine event type
        const eventType = body.source === 'contact_form' ? 'contact_form' : 'new_lead';

        // Send async (don't await to block response)
        sendNotification(eventType, {
            name: lead.name || 'Unknown',
            email: lead.email || 'No Email',
            phone: lead.phone || 'No Phone',
            message: body.description || 'No message',
            serviceInterest: lead.serviceInterest || 'Not specified',
            source: lead.source,
            page: body.page || 'Website'
        }).catch(err => console.error('Notification failed:', err));

        // 3a. Send Auto-Reply (Only for contact forms)
        // Await this to ensure it sends before the lambda exits, or use waitUntil if available (Next.js specific).
        // For reliability in this "Urgent Fix", we will await it.
        if (body.source === 'contact_form' && lead.email) {
            console.log(`[API] Triggering Auto-Reply for ${lead.email}`);
            const payload = {
                name: lead.name || 'Guest',
                email: lead.email,
                phone: lead.phone || '',
                message: body.description || body.message || '',
                serviceInterest: lead.serviceInterest || '',
                websiteUrl: 'https://example.test', // Default or from ENV
                companyName: 'ShivAstra'
            };
            await sendAutoReply(lead.email, payload, body.source || 'contact_form')
                .catch(err => console.error('[API] Auto-reply failed:', err));
        }

        // 4. n8n Automation Hook
        const { sendToN8n } = await import('@/lib/n8n-client');
        sendToN8n('lead.created', {
            id: lead.id,
            name: lead.name,
            email: lead.email,
            phone: lead.phone,
            message: body.description,
            serviceInterest: lead.serviceInterest,
            source: lead.source,
            pageSlug: body.page,
            createdAt: lead.createdAt
        }).catch(err => console.error('n8n dispatch failed:', err));

        return NextResponse.json({ success: true, leadId: lead.id, lead });
    } catch (error) {
        console.error("Error creating lead:", error);
        return NextResponse.json({
            success: false,
            error: "Failed to create lead",
            details: error instanceof Error ? error.message : String(error)
        }, { status: 500 });
    }
}
