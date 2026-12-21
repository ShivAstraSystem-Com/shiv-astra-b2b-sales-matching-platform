import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { isDemoMode } from '@/lib/demo-mode';

export async function POST(req: Request) {
    try {
        const ip = getClientIp(req);
        const rl = checkRateLimit(`voice:${ip}`, 10, 60_000);
        if (!rl.allowed) {
            return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
        }
        if (isDemoMode()) {
            return NextResponse.json({ error: 'Voice sessions are disabled in Demo Mode.' }, { status: 503 });
        }
        const apiKey = process.env.ELEVENLABS_API_KEY;
        const agentId = process.env.ELEVENLABS_AGENT_ID;

        if (!apiKey || !agentId) {
            return NextResponse.json(
                { error: "Missing ElevenLabs configuration" },
                { status: 500 }
            );
        }

        // Call ElevenLabs to get a signed URL for the client
        const response = await fetch(
            `https://api.elevenlabs.io/v1/convai/conversation/get_signed_url?agent_id=${agentId}`,
            {
                method: "GET", // Note: Some docs say GET, some create-session might be POST. Usually get_signed_url is GET or POST. 
                // Official docs: GET /v1/convai/conversation/get_signed_url
                headers: {
                    "xi-api-key": apiKey,
                },
            }
        );

        if (!response.ok) {
            const err = await response.text();
            console.error("ElevenLabs API Error:", err);
            return NextResponse.json({ error: "Failed to create session" }, { status: 500 });
        }

        const data = await response.json();
        return NextResponse.json({ signedUrl: data.signed_url });

    } catch (error) {
        console.error("Create Session Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
