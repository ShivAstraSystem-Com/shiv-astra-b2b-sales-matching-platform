'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getAiSettings() {
    try {
        const settings = await prisma.aiSettings.findUnique({
            where: { id: 'default' }
        })

        if (!settings) {
            return {
                enabled: true,
                generalProvider: 'openai',
                model: 'gpt-4o-mini',
                systemPrompt: "You are ShivAstra's MSME automation assistant...",
                temperature: 1.0,
                maxTokens: 1000,
                openaiBaseUrl: "https://api.openai.com/v1",
                geminiBaseUrl: "https://generativelanguage.googleapis.com/v1beta",
                geminiModel: "gemini-2.0-flash",
                openrouterBaseUrl: "https://openrouter.ai/api/v1",
                openrouterModel: "meta-llama/llama-3-8b-instruct",
                ollamaBaseUrl: "http://ollama:11434",
                ollamaModel: "llama3:8b",
                hasOpenaiKey: false,
                hasGeminiKey: false,
                hasOpenrouterKey: false,
                hasN8nToken: false
            }
        }

        // Return settings with masked keys for UI
        return {
            ...settings,
            openaiApiKey: settings.openaiApiKey ? '********' : '',
            geminiApiKey: settings.geminiApiKey ? '********' : '',
            openrouterApiKey: settings.openrouterApiKey ? '********' : '',
            n8nAuthToken: settings.n8nAuthToken ? '********' : '',
            hasOpenaiKey: !!settings.openaiApiKey,
            hasGeminiKey: !!settings.geminiApiKey,
            hasOpenrouterKey: !!settings.openrouterApiKey,
            hasN8nToken: !!settings.n8nAuthToken
        }
    } catch (error) {
        console.error('Error fetching AI settings:', error)
        return null
    }
}

export async function updateAiSettings(formData: FormData) {
    await requireAdmin({ masterOnly: true });
    try {
        const existing = await prisma.aiSettings.findUnique({ where: { id: 'default' } })

        const getString = (key: string) => {
            const val = formData.get(key)
            return (val === null || val === undefined) ? '' : (val as string).trim()
        }
        const getBool = (key: string) => formData.get(key) === 'on' || formData.get(key) === 'true'
        const getNumber = (key: string, def: number) => {
            const val = parseFloat(formData.get(key) as string)
            return isNaN(val) ? def : val
        }

        const data: any = {
            enabled: getBool('enabled'),
            generalProvider: getString('generalProvider'),
            model: getString('model'),
            systemPrompt: getString('systemPrompt'),
            temperature: getNumber('temperature', 1.0),
            maxTokens: getNumber('maxTokens', 1000),

            openaiBaseUrl: getString('openaiBaseUrl'),
            geminiBaseUrl: getString('geminiBaseUrl'),
            geminiModel: getString('geminiModel'),
            openrouterBaseUrl: getString('openrouterBaseUrl'),
            openrouterModel: getString('openrouterModel'),
            ollamaBaseUrl: getString('ollamaBaseUrl'),
            ollamaModel: getString('ollamaModel'),
            n8nWebhookUrl: getString('n8nWebhookUrl'),
        }

        // SECURE KEY HANDLING
        const updateKey = (field: string, formKey: string) => {
            const newVal = getString(formKey)
            // Only update if not masked and not empty
            if (newVal && !newVal.includes('****')) {
                data[field] = newVal
            }
        }

        updateKey('openaiApiKey', 'openaiApiKey')
        updateKey('geminiApiKey', 'geminiApiKey')
        updateKey('openrouterApiKey', 'openrouterApiKey')
        updateKey('n8nAuthToken', 'n8nAuthToken')

        await prisma.aiSettings.upsert({
            where: { id: 'default' },
            create: { id: 'default', ...data },
            update: data
        })

        revalidatePath('/admin/agents')
        revalidatePath('/', 'layout')
        revalidatePath('/agent')

        return { success: true }
    } catch (error: any) {
        console.error('Error updating AI settings:', error)
        return { success: false, error: `AiSettings Error: ${error.message}` }
    }
}
