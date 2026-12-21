import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { checkRateLimit, getClientIp } from '@/lib/rate-limit'
import { isDemoMode } from '@/lib/demo-mode'

export async function POST(req: NextRequest) {
    try {
        const ip = getClientIp(req)
        const rl = checkRateLimit(`tts:${ip}`, 10, 60_000)
        if (!rl.allowed) {
            return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
        }
        if (isDemoMode()) {
            return NextResponse.json({ error: 'TTS is disabled in Demo Mode (no external API calls).' }, { status: 503 })
        }
        const { text, voiceId } = await req.json()

        const settings = await prisma.elevenLabsSettings.findUnique({ where: { id: 'default' } })
        if (!settings?.enabled || !settings?.apiKey) {
            return NextResponse.json({ error: 'ElevenLabs disabled or missing key' }, { status: 403 })
        }

        const targetVoice = voiceId || settings.defaultVoiceId
        if (!targetVoice) return NextResponse.json({ error: 'No Voice ID specified' }, { status: 400 })

        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${targetVoice}`, {
            method: 'POST',
            headers: {
                'xi-api-key': settings.apiKey,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                text,
                model_id: "eleven_turbo_v2_5", // Optimized for latency
                output_format: settings.ttsOutputFormat || "mp3_44100_128"
            })
        })

        if (!response.ok) {
            const err = await response.json().catch(() => ({}))
            return NextResponse.json({ error: err.detail?.message || 'ElevenLabs API Error' }, { status: response.status })
        }

        const audioBuffer = await response.arrayBuffer()

        return new NextResponse(audioBuffer, {
            headers: {
                'Content-Type': 'audio/mpeg',
                'Content-Length': audioBuffer.byteLength.toString()
            }
        })

    } catch (error: any) {
        console.error("TTS Proxy Error:", error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
