import { NextResponse } from 'next/server';
import { getAgentSettings } from '@/app/actions/agent-actions';
import { handleUserQuery } from '@/app/actions/agent-router';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { isDemoMode } from '@/lib/demo-mode';

export async function POST(req: Request) {
    try {
        const ip = getClientIp(req);
        const rl = checkRateLimit(`chat:${ip}`, 20, 60_000);
        if (!rl.allowed) {
            return NextResponse.json(
                { role: 'agent', text: 'Too many requests. Please slow down.' },
                { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } }
            );
        }

        const body = await req.json();
        const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 2000) : '';
        const history = Array.isArray(body?.history) ? body.history.slice(-10) : [];

        if (!message) {
            return NextResponse.json({ role: 'agent', text: 'Please enter a message.' }, { status: 400 });
        }

        if (isDemoMode()) {
            return NextResponse.json({
                role: 'agent',
                text: `[DEMO MODE — Simulated Response] You asked: "${message}". External AI APIs are disabled in local Demo Mode. Explore the Sales Matches module (/forms/sales and /admin/sales-forms) to test B2B demand-supply workflows.`,
                demo: true,
                sources: [
                    { title: 'Submit B2B Requirement', url: '/forms/sales' },
                    { title: 'About Platform', url: '/about' },
                    { title: 'Blog', url: '/blog' },
                ],
            });
        }

        const settings = await getAgentSettings();
        const mode = (settings as any)?.widgetDefaultMode || 'guide';
        const response = await handleUserQuery(message, mode, history, true);
        return NextResponse.json(response);
    } catch (error) {
        console.error('Chat API Error:', error);
        return NextResponse.json({ role: 'agent', text: 'Internal Server Error' }, { status: 500 });
    }
}
