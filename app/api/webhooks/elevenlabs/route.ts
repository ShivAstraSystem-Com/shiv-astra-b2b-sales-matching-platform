import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { createOrMergeLead } from '@/lib/lead-manager';
import { prisma } from '@/lib/prisma';

function verifyWebhookSecret(req: Request, expectedSecret?: string): { ok: boolean; status?: number; error?: string } {
    if (!expectedSecret) {
        return { ok: false, status: 503, error: 'Webhook secret not configured on server.' };
    }
    const provided = req.headers.get('x-webhook-secret') || req.headers.get('xi-signature') || '';
    const a = Buffer.from(provided);
    const b = Buffer.from(expectedSecret);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return { ok: false, status: 401, error: 'Invalid webhook secret.' };
    }
    return { ok: true };
}

export async function POST(req: Request) {
    const auth = verifyWebhookSecret(req, process.env.ELEVENLABS_WEBHOOK_SECRET);
    if (!auth.ok) {
        return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
    }

    try {
        const body = await req.json();
        const { conversation_id, transcript, analysis } = body;

        if (!conversation_id || typeof conversation_id !== 'string') {
            return NextResponse.json({ success: false, error: 'conversation_id is required.' }, { status: 400 });
        }

        const extractedData = analysis?.data_collection_results || {};
        const name = extractedData.name?.value || null;
        const email = extractedData.email?.value || null;
        const phone = extractedData.phone?.value || null;
        const intent = extractedData.intent?.value || null;
        const budget = extractedData.budget?.value || null;

        let lead = null;
        if (name || email || phone) {
            lead = await createOrMergeLead({
                name,
                email,
                phone,
                description: typeof transcript === 'string' ? transcript : JSON.stringify(transcript),
                source: 'voice_agent',
                budgetMin: budget ? parseFloat(budget) : undefined,
            });
        }

        await prisma.voiceSession.create({
            data: {
                elevenLabsSessionId: conversation_id,
                transcript: typeof transcript === 'string' ? transcript : JSON.stringify(transcript),
                status: 'completed',
                extractedName: name,
                extractedEmail: email,
                extractedPhone: phone,
                extractedIntent: intent,
                leadId: lead?.id,
            },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('ElevenLabs webhook error:', error);
        return NextResponse.json({ success: false, error: 'Webhook processing failed' }, { status: 500 });
    }
}
