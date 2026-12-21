'use server'

import { prisma } from '@/lib/prisma'
import { logSystemEvent } from '@/lib/logger'
import { isDemoMode } from '@/lib/demo-mode'

interface AIResponse {
    text: string
    meta?: any
}

interface AIRequest {
    provider: 'openai' | 'gemini' | 'openrouter' | 'ollama' | 'n8n'
    model: string
    systemPrompt: string
    messages: { role: string; content: string }[]
    temperature?: number
    maxTokens?: number
    settingsOverride?: any
}

/**
 * Single server function to generate AI response from multiple providers
 */
export async function generateAIResponse(params: AIRequest): Promise<AIResponse> {
    if (isDemoMode()) {
        const lastMsg = params.messages[params.messages.length - 1]?.content || ''
        return {
            text: `[DEMO MODE — Simulated ${params.provider} response] Received: "${lastMsg.slice(0, 120)}". No external AI provider API was called.`,
            meta: { demo: true, provider: params.provider, model: 'demo-mock' },
        }
    }
    const { provider, model, systemPrompt, messages, temperature = 1.0, maxTokens = 1000 } = params

    // Fetch settings for keys/configs (ensure we have them if not in env)
    // Fetch settings for keys/configs (ensure we have them if not in env)
    // Fetch settings from the unified AgentSettings table (used by Agent Configurator)
    const dbSettings = await prisma.agentSettings.findUnique({ where: { id: 'agent_settings' } })

    // Map AgentSettings fields (Table) to Router expected keys (CamelCase differences & legacy mapping)
    const baseSettings = dbSettings ? {
        ...dbSettings,
        // AI Keys mapping
        openaiApiKey: dbSettings.openAiApiKey,
        geminiApiKey: dbSettings.geminiApiKey,
        openrouterApiKey: dbSettings.openRouterApiKey, // Note capital R in DB

        // Models
        openaiModel: dbSettings.openAiModel,
        geminiModel: dbSettings.geminiModel,
        openrouterModel: dbSettings.openRouterModel,
        ollamaModel: dbSettings.ollamaModel,

        // N8n
        n8nWebhookUrl: dbSettings.n8nWebhookUrl,
        n8nAuthToken: dbSettings.n8nApiToken, // specific mapping

        // System Prompt (Use generic assistant prompt as default system prompt)
        systemPrompt: dbSettings.openAiSystemPrompt,
    } : {}

    const settings = { ...baseSettings, ...params.settingsOverride } // Merge overrides

    // Use provided system prompt, or fallback to global settings
    const activeSystemPrompt = systemPrompt || settings?.systemPrompt || ''

    // Update params to use the active prompt
    params.systemPrompt = activeSystemPrompt

    try {
        switch (provider) {
            case 'openai':
                return await callOpenAI(params, settings)
            case 'gemini':
                return await callGemini(params, settings)
            case 'openrouter':
                return await callOpenRouter(params, settings)
            case 'ollama':
                return await callOllama(params, settings)
            case 'n8n':
                return await callN8n(params, settings)
            default:
                throw new Error(`Unsupported provider: ${provider}`)
        }
    } catch (error: any) {
        console.error(`AI Provider Error (${provider}):`, error)
        await logSystemEvent({
            level: 'ERROR',
            category: 'API',
            message: `AI Provider Failed (${provider}): ${error.message}`,
            details: { provider, model, error: error.stack }
        })
        throw error
    }
}

async function callOpenAI(params: AIRequest, settings: any) {
    const apiKey = settings?.openaiApiKey || process.env.OPENAI_API_KEY
    const baseUrl = settings?.openaiBaseUrl || process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1'

    if (!apiKey) throw new Error("OpenAI API Key not configured")

    const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: params.model,
            messages: [
                { role: 'system', content: params.systemPrompt },
                ...params.messages
            ],
            temperature: params.temperature,
            max_tokens: params.maxTokens
        })
    })

    if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(`OpenAI Error: ${error.error?.message || response.statusText}`)
    }

    const data = await response.json()
    return {
        text: data.choices?.[0]?.message?.content || '',
        meta: { usage: data.usage, model: data.model }
    }
}

async function callGemini(params: AIRequest, settings: any) {
    const apiKey = settings?.geminiApiKey || process.env.GEMINI_API_KEY
    const baseUrl = settings?.geminiBaseUrl || process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta'
    const model = params.model || settings?.geminiModel || process.env.GEMINI_DEFAULT_MODEL || 'gemini-2.0-flash'

    if (!apiKey) throw new Error("Gemini API Key not configured")

    // Construct history for Gemini native format
    // Gemini generateContent parts: { contents: [{ role: 'user', parts: [{ text: '...' }] }] }
    // Note: Gemini roles are 'user' and 'model'
    const contents = params.messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
    }))

    // Prepend system prompt if exists (System Instructions API preferred but this is compatible)
    if (params.systemPrompt) {
        // Option A: System instruction in config
        // Option B: Prepended to first user message
        if (contents.length > 0 && contents[0].role === 'user') {
            contents[0].parts[0].text = `[System: ${params.systemPrompt}]\n\n${contents[0].parts[0].text}`
        } else {
            contents.unshift({ role: 'user', parts: [{ text: `[System Instruction: ${params.systemPrompt}]` }] })
        }
    }

    const response = await fetch(`${baseUrl}/models/${model}:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents,
            generationConfig: {
                temperature: params.temperature,
                maxOutputTokens: params.maxTokens
            }
        })
    })

    if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(`Gemini Error: ${error.error?.message || response.statusText}`)
    }

    const data = await response.json()
    return {
        text: data.candidates?.[0]?.content?.parts?.[0]?.text || '',
        meta: { model: model }
    }
}

async function callOpenRouter(params: AIRequest, settings: any) {
    const apiKey = settings?.openrouterApiKey || process.env.OPENROUTER_API_KEY
    const baseUrl = settings?.openrouterBaseUrl || process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1'

    if (!apiKey) throw new Error("OpenRouter API Key not configured")

    const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://example.test',
            'X-Title': 'ShivAstra'
        },
        body: JSON.stringify({
            model: params.model,
            messages: [
                { role: 'system', content: params.systemPrompt },
                ...params.messages
            ],
            temperature: params.temperature,
            max_tokens: params.maxTokens
        })
    })

    if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(`OpenRouter Error: ${error.error?.message || response.statusText}`)
    }

    const data = await response.json()
    return {
        text: data.choices?.[0]?.message?.content || '',
        meta: { model: data.model }
    }
}

async function callOllama(params: AIRequest, settings: any) {
    const baseUrl = settings?.ollamaBaseUrl || process.env.OLLAMA_BASE_URL || 'http://localhost:11434'

    const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            model: params.model,
            messages: [
                { role: 'system', content: params.systemPrompt },
                ...params.messages
            ],
            stream: false,
            options: {
                temperature: params.temperature,
                num_predict: params.maxTokens
            }
        })
    })

    if (!response.ok) {
        throw new Error(`Ollama Error: ${response.statusText}`)
    }

    const data = await response.json()
    return {
        text: data.message?.content || '',
        meta: { model: data.model }
    }
}

async function callN8n(params: AIRequest, settings: any) {
    const webhookUrl = settings?.n8nWebhookUrl || process.env.N8N_AI_WEBHOOK_URL
    const authToken = settings?.n8nAuthToken || process.env.N8N_AI_AUTH_TOKEN

    if (!webhookUrl) throw new Error("n8n Webhook URL not configured")

    const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Authorization': authToken ? `Bearer ${authToken}` : '',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            message: params.messages[params.messages.length - 1]?.content || '',
            history: params.messages.slice(0, -1),
            systemPrompt: params.systemPrompt,
            model: params.model,
            temperature: params.temperature
        })
    })

    if (!response.ok) {
        throw new Error(`n8n Error: ${response.statusText}`)
    }

    const data = await response.json()
    // n8n often returns { "output": "..." } or { "text": "..." }
    const text = data.output || data.text || data.response || JSON.stringify(data)
    return { text }
}
