import { NextResponse } from 'next/server';
import { createOrMergeLead } from '@/lib/lead-manager';
import { isAuthorizedRequest } from '@/lib/admin-auth';

export async function POST(req: Request) {
    const actor = await isAuthorizedRequest({ allowTeamModule: 'leads' });
    if (!actor) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await req.json();
        const lead = await createOrMergeLead(body);
        return NextResponse.json({ success: true, lead });
    } catch {
        return NextResponse.json({ error: 'Merge failed' }, { status: 500 });
    }
}
