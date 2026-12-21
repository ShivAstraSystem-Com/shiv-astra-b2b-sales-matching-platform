'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getElevenLabsSettings() {
    try {
        const settings = await prisma.elevenLabsSettings.findUnique({
            where: { id: 'default' }
        })

        if (!settings) return null

        // Mask usage for UI
        return {
            ...settings,
            apiKey: settings.apiKey ? (settings.apiKey.length > 4 ? `****${settings.apiKey.slice(-4)}` : '****') : '',
            hasApiKey: !!settings.apiKey
        }
    } catch (error) {
        console.error('Error fetching ElevenLabs settings:', error)
        return null
    }
}

export async function updateElevenLabsSettings(formData: FormData) {
    await requireAdmin({ masterOnly: true });
    try {
        const existing = await prisma.elevenLabsSettings.findUnique({ where: { id: 'default' } })

        const getString = (key: string) => {
            const val = formData.get(key)
            return (val === null || val === undefined) ? '' : (val as string).trim()
        }
        const getBool = (key: string) => formData.get(key) === 'on' || formData.get(key) === 'true'

        const apiKeyInput = getString('apiKey')
        // Only update key if user provided a new value (not masked)
        const finalApiKey = (apiKeyInput && !apiKeyInput.includes('****'))
            ? apiKeyInput
            : (existing?.apiKey || '')

        const data = {
            enabled: getBool('enabled'),
            apiKey: finalApiKey,
            defaultVoiceId: getString('defaultVoiceId'),
            defaultAgentId: getString('defaultAgentId'),
            enableTTS: getBool('enableTTS'),
            enableSTT: getBool('enableSTT'),
            ttsOutputFormat: getString('ttsOutputFormat') || 'mp3_44100_128',
            sttModel: getString('sttModel') || 'scribe_v2',
            useConvAIWebsocket: getBool('useConvAIWebsocket')
        }

        await prisma.elevenLabsSettings.upsert({
            where: { id: 'default' },
            create: { id: 'default', ...data },
            update: data
        })

        revalidatePath('/admin/agents')
        revalidatePath('/agent')
        return { success: true }
    } catch (error) {
        console.error('Error updating ElevenLabs settings:', error)
        return { success: false, error: 'Failed to update settings' }
    }
}

// --- Test Actions ---

export async function testElevenLabsTTSAction(text: string) {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await prisma.elevenLabsSettings.findUnique({ where: { id: 'default' } })
        if (!settings?.apiKey) throw new Error("No API Key configured")
        if (!settings?.defaultVoiceId) throw new Error("No Voice ID configured")

        const voiceId = settings.defaultVoiceId
        const url = `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'xi-api-key': settings.apiKey,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                text: text,
                model_id: "eleven_monolingual_v1", // or flash_v2
                output_format: settings.ttsOutputFormat
            })
        })

        if (!response.ok) {
            const err = await response.json().catch(() => ({}))
            throw new Error(err.detail?.message || response.statusText)
        }

        const arrayBuffer = await response.arrayBuffer()
        const base64 = Buffer.from(arrayBuffer).toString('base64')
        return { success: true, audioBase64: base64 }

    } catch (error: any) {
        return { success: false, error: error.message }
    }
}

export async function testElevenLabsSTTAction(formData: FormData) {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await prisma.elevenLabsSettings.findUnique({ where: { id: 'default' } })
        if (!settings?.apiKey) throw new Error("No API Key configured")

        const file = formData.get('audio') as File
        if (!file) throw new Error("No audio file provided")

        const url = `https://api.elevenlabs.io/v1/speech-to-text`

        const apiFormData = new FormData()
        apiFormData.append('file', file)
        apiFormData.append('model_id', settings.sttModel || 'scribe_v2')

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'xi-api-key': settings.apiKey
            },
            body: apiFormData
        })

        if (!response.ok) {
            const err = await response.json().catch(() => ({}))
            throw new Error(err.detail?.message || response.statusText)
        }

        const data = await response.json()
        return { success: true, text: data.text }

    } catch (error: any) {
        return { success: false, error: error.message }
    }
}
