import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAuthorizedRequest } from '@/lib/admin-auth';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const actor = await isAuthorizedRequest({ allowTeamModule: 'leads' });
    if (!actor) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;

        const lead = await prisma.lead.findUnique({
            where: { id },
            include: {
                voiceSessions: true,
                chatConversations: true,
                contactSubmissions: true,
            },
        });

        if (!lead) {
            return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
        }

        return NextResponse.json(lead);
    } catch {
        return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
    }
}
