import { NextResponse } from 'next/server'
import { generateAIResponse } from '@/app/actions/ai-router'
import { isAuthorizedRequest } from '@/lib/admin-auth'

export async function POST(
    req: Request,
    { params }: { params: Promise<{ provider: string }> }
) {
    const actor = await isAuthorizedRequest({ masterOnly: true });
    if (!actor) {
        return NextResponse.json({ ok: false, error: 'Forbidden: Master Admin required.' }, { status: 403 });
    }
    const { provider } = await params
    try {
        const { key, model, baseUrl, authToken, webhookUrl } = (await req.json()) as any
        // Construct settings override from request body (testing unsaved values)
        const settingsOverride: any = {}
        if (key) {
            settingsOverride[`${provider}ApiKey`] = key
            // Start of n8n specific
            if (provider === 'n8n') settingsOverride.n8nAuthToken = key // n8n uses 'authToken' in router but UI might send 'key' or 'authToken'
        }
        if (authToken) settingsOverride.n8nAuthToken = authToken
        if (webhookUrl) settingsOverride.n8nWebhookUrl = webhookUrl
        if (baseUrl) {
            settingsOverride[`${provider}BaseUrl`] = baseUrl
        }
        if (model) {
            settingsOverride[`${provider}Model`] = model
            // For general provider which uses just 'model', we might need to handle that if provider matches generalProvider
            // But here we are forcing specific provider.
        }

        // Define a specific system prompt to verify it's being applied.
        // If the system prompt is applied, the AI should follow the instruction.
        const testSystemPrompt = "You are a connectivity test bot. You MUST reply with exactly the phrase: 'CONNECTION_VERIFIED'. Do not add anything else."

        const response = await generateAIResponse({
            provider: provider as any,
            model: model || 'test-model-default', // Router falls back to specific provider settings if this is just placeholder, but passing it helps if router uses it directly
            systemPrompt: testSystemPrompt,
            messages: [
                { role: 'user', content: "Status report?" }
            ],
            temperature: 0.1,
            maxTokens: 50,
            settingsOverride
        })

        // Check if the response contains the verification phrase
        // Note: Models might be chatty, so we check inclusion.
        const success = response.text.includes('CONNECTION_VERIFIED') || response.text.includes('Connection Successful') // Fallback if model is dumb

        return NextResponse.json({
            ok: true,
            provider,
            message: response.text, // Return actual text so user sees it
            verified: success
        })

    } catch (err: any) {
        console.error("AI Test Error:", err)
        return NextResponse.json({ ok: false, provider, message: "Test Failed", errorDetails: err.message }, { status: 400 })
    }
}
