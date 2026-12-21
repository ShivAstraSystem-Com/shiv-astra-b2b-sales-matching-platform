'use server'
import { requireAdmin } from '@/lib/admin-auth';

import type { Prisma } from '@/lib/generated/prisma-client'
import { prisma } from '@/lib/prisma'

type AgentSettings = Prisma.AgentSettingsGetPayload<{}>

// Helper to get fresh settings (no cache)
async function getFreshSettings(): Promise<AgentSettings | null> {
    return await prisma.agentSettings.findUnique({
        where: { id: 'agent_settings' },
    })
}

export async function testOpenAIConnection(apiKeyInput?: string, model?: string) {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await getFreshSettings()
        const apiKey = apiKeyInput || settings?.openAiApiKey
        if (!apiKey) return { success: false, error: 'No API Key provided' }

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: model || settings?.openAiModel || 'gpt-4o-mini',
                messages: [{ role: 'user', content: 'Test connection. Say "ok".' }],
                max_tokens: 5
            })
        })

        if (response.ok) {
            return { success: true, message: 'OpenAI Connection Verified!' }
        } else {
            const err = await response.json()
            return { success: false, error: `OpenAI Error: ${err.error?.message || response.statusText}` }
        }
    } catch (e: any) {
        return { success: false, error: e.message }
    }
}

export async function testGeminiConnection(apiKeyInput?: string, model?: string) {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await getFreshSettings()
        const apiKey = apiKeyInput || settings?.geminiApiKey
        if (!apiKey) return { success: false, error: 'No API Key provided' }

        const targetModel = model || settings?.geminiModel || 'gemini-2.0-flash'
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${apiKey}`

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Test connection. Say ok." }] }]
            })
        })

        if (response.ok) {
            return { success: true, message: 'Gemini Connection Verified!' }
        } else {
            const err = await response.json()
            return { success: false, error: `Gemini Error: ${err.error?.message || response.statusText}` }
        }
    } catch (e: any) {
        return { success: false, error: e.message }
    }
}

export async function testOpenRouterConnection(apiKeyInput?: string) {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await getFreshSettings()
        const apiKey = apiKeyInput || settings?.openRouterApiKey
        if (!apiKey) return { success: false, error: 'No API Key provided' }

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: settings?.openRouterModel || 'deepseek/deepseek-r1:free',
                messages: [{ role: 'user', content: 'Test connection' }]
            })
        })

        if (response.ok) {
            return { success: true, message: 'OpenRouter Connection Verified!' }
        } else {
            const err = await response.json()
            return { success: false, error: `OpenRouter Error: ${err.error?.message || response.statusText}` }
        }
    } catch (e: any) {
        return { success: false, error: e.message }
    }
}

export async function testOllamaConnection(baseUrlInput?: string, model?: string) {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await getFreshSettings()
        const baseUrl = baseUrlInput || settings?.ollamaBaseUrl || 'http://localhost:11434'
        const targetModel = model || settings?.ollamaModel || 'llama3'

        // Test tags endpoint first to check connectivity
        const response = await fetch(`${baseUrl}/api/tags`)

        if (response.ok) {
            return { success: true, message: 'Ollama Server Reachable!' }
        } else {
            return { success: false, error: `Ollama Error: ${response.statusText}` }
        }
    } catch (e: any) {
        return { success: false, error: e.message }
    }
}

export async function testElevenLabsConnection(apiKeyInput?: string) {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await getFreshSettings()
        const apiKey = apiKeyInput || settings?.elevenLabsApiKey
        if (!apiKey) return { success: false, error: 'No API Key provided' }

        const response = await fetch('https://api.elevenlabs.io/v1/user', {
            method: 'GET',
            headers: { 'xi-api-key': apiKey }
        })

        if (response.ok) {
            const data = await response.json()
            return { success: true, message: `Verified: Hello ${data.subscription?.sub_tier || 'User'}` }
        } else {
            return { success: false, error: 'Invalid API Key' }
        }
    } catch (e: any) {
        return { success: false, error: e.message }
    }
}

export async function testN8nConnection(webhookUrl?: string) {
    await requireAdmin({ masterOnly: true });
    if (!webhookUrl) return { success: false, message: 'No Webhook URL provided' }
    try {
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'test_connection', timestamp: new Date().toISOString() })
        })
        if (response.ok) {
            return { success: true, message: 'Connection Successful!' }
        } else {
            return { success: false, message: `Failed: ${response.status} ${response.statusText}` }
        }
    } catch (error: any) {
        return { success: false, message: `Error: ${error.message}` }
    }
}

export async function triggerRebuildIndex() {
    await requireAdmin({ masterOnly: true });
    // Placeholder - would call actual RAG rebuild logic
    return { success: true, count: 0, error: 'Not implemented' }
}
