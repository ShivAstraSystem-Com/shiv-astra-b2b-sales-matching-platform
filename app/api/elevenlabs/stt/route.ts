import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { checkRateLimit, getClientIp } from '@/lib/rate-limit'
import { isDemoMode } from '@/lib/demo-mode'

export async function POST(req: NextRequest) {
    try {
        const ip = getClientIp(req)
        const rl = checkRateLimit(`stt:${ip}`, 10, 60_000)
        if (!rl.allowed) {
            return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
        }
        if (isDemoMode()) {
            return NextResponse.json({ error: 'STT is disabled in Demo Mode (no external API calls).' }, { status: 503 })
        }
        const formData = await req.formData()
        const file = formData.get('file') as Blob

        if (!file) return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })

        const settings = await prisma.elevenLabsSettings.findUnique({ where: { id: 'default' } })
        if (!settings?.enabled || !settings?.apiKey) {
            return NextResponse.json({ error: 'ElevenLabs disabled or missing key' }, { status: 403 })
        }

        const apiFormData = new FormData()
        apiFormData.append('file', file)
        apiFormData.append('model_id', settings.sttModel || 'scribe_v2')

        const response = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {
            method: 'POST',
            headers: {
                'xi-api-key': settings.apiKey
            },
            body: apiFormData
        })

        if (!response.ok) {
            const err = await response.json().catch(() => ({}))
            return NextResponse.json({ error: err.detail?.message || 'ElevenLabs API Error' }, { status: response.status })
        }

        const data = await response.json()
        return NextResponse.json(data)

    } catch (error: any) {
        console.error("STT Proxy Error:", error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
