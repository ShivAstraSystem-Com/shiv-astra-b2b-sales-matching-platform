'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { generateAIResponse } from '@/app/actions/ai-router'
import { prisma } from '@/lib/prisma'

export async function testAiSystemPrompt(provider: string) {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await prisma.aiSettings.findUnique({ where: { id: 'default' } })

        if (!settings) return { success: false, error: 'No settings found' }

        // We use a specific test prompt to verify the system prompt is working.
        // If we tell the system prompt "You are a cow", and the user says "Hello", it should Moo.

        // However, we want to test the *configured* system prompt.
        // So we will ask it a question that requires the context of the system prompt if possible,
        // OR we just verify it returns *something* valid.

        // Better Test: We temporarily override the request to use the stored system prompt explicitly 
        // (which we just fixed in ai-router to happen automatically).

        const response = await generateAIResponse({
            provider: provider as any,
            // model property is set below dynamically
            // checking callOpenAI: uses params.model. 
            // We should fetch the model from settings too! 
            // checking ai-router again... callOpenAI uses params.model.
            // We need to pass the model too or ai-router should fallback.
            // Looking at ai-router:
            // callGemini uses `params.model || settings?.geminiModel` -> Good.
            // callOpenAI uses `params.model`. -> Bad if we pass dummy.

            // Let's get the model from settings for the chosen provider.
            model: getModelForProvider(provider, settings),

            systemPrompt: settings.systemPrompt || 'You are a helpful assistant.',
            messages: [
                { role: 'user', content: 'Test connection. Reply with "OK".' }
            ]
        })

        return { success: true, response: response.text, provider }
    } catch (error: any) {
        return { success: false, error: error.message }
    }
}

function getModelForProvider(provider: string, settings: any) {
    switch (provider) {
        case 'openai': return settings.model || 'gpt-4o-mini' // 'model' is generic or specific? ai-actions says 'model' (general)
        case 'gemini': return settings.geminiModel || 'gemini-2.0-flash'
        case 'openrouter': return settings.openrouterModel || 'meta-llama/llama-3-8b-instruct'
        case 'ollama': return settings.ollamaModel || 'llama3:8b'
        default: return 'default'
    }
}
