import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { createOrMergeLead } from '@/lib/lead-manager';
import { prisma } from '@/lib/prisma';

function verifyWebhookSecret(req: Request, expectedSecret?: string): { ok: boolean; status?: number; error?: string } {
    if (!expectedSecret) {
        return { ok: false, status: 503, error: 'Webhook secret not configured on server.' };
    }
    const provided = req.headers.get('x-webhook-secret') || req.headers.get('x-n8n-secret') || '';
    const a = Buffer.from(provided);
    const b = Buffer.from(expectedSecret);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return { ok: false, status: 401, error: 'Invalid webhook secret.' };
    }
    return { ok: true };
}

export async function POST(req: Request) {
    const auth = verifyWebhookSecret(req, process.env.N8N_WEBHOOK_SECRET);
    if (!auth.ok) {
        return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
    }

    try {
        const body = await req.json();
        const { sessionId, transcript, summary, lead: leadData } = body;

        if (!sessionId || typeof sessionId !== 'string') {
            return NextResponse.json({ success: false, error: 'sessionId is required.' }, { status: 400 });
        }

        let lead = null;
        if (leadData && typeof leadData === 'object') {
            lead = await createOrMergeLead({
                name: leadData.name,
                email: leadData.email,
                phone: leadData.phone,
                serviceInterest: leadData.service_interest,
                budgetMin: leadData.budget_min,
                budgetMax: leadData.budget_max,
                timeline: leadData.timeline,
                description:
                    summary ||
                    (Array.isArray(transcript) ? transcript.map((t: any) => t.content).join('\n') : 'Chat Session'),
                source: 'chat_bot',
                qualificationScore: leadData.qualification_score,
                isQualified: leadData.is_qualified,
            });
        }

        await prisma.chatConversation.create({
            data: {
                sessionId,
                transcript: transcript ?? [],
                summary,
                extractedBudget:
                    leadData?.budget_range ||
                    (leadData?.budget_min ? `${leadData.budget_min}-${leadData.budget_max}` : null),
                extractedTimeline: leadData?.timeline,
                leadId: lead?.id,
                platform: 'website',
            },
        });

        return NextResponse.json({ success: true, leadId: lead?.id });
    } catch (error) {
        console.error('n8n webhook error:', error);
        return NextResponse.json({ success: false, error: 'Webhook processing failed' }, { status: 500 });
    }
}
