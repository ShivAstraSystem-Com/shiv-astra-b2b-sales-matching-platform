'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath, revalidateTag } from 'next/cache'

// Define the shape of Agent Settings based on Schema
export interface AgentSettingsData {
    activeAgent: string
    generalAssistantProvider: string

    // n8n
    n8nWebhookUrl?: string
    n8nApiToken?: string
    n8nShuffle: boolean
    n8nGlobalBubble: boolean
    n8nBubblePosition: string
    n8nBubbleLabel: string
    n8nPageCtas: any[]
    n8nSupportWebhookEnabled: boolean

    // ElevenLabs
    elevenLabsApiKey?: string
    elevenLabsAgentId?: string
    elevenLabsScript?: string
    elevenLabsStartVoice: boolean
    elevenLabsAllowText: boolean
    elevenLabsAutoOpen: boolean

    // OpenAI
    openAiEnabled: boolean
    openAiApiKey?: string
    openAiModel?: string
    openAiTemperature?: number
    openAiMaxTokens?: number
    openAiSystemPrompt?: string

    // Gemini
    geminiApiKey?: string
    geminiModel?: string

    // OpenRouter
    openRouterApiKey?: string
    openRouterModel?: string

    // Ollama
    ollamaBaseUrl?: string
    ollamaModel?: string

    standalonePageEnabled: boolean

    // Floating Widget
    widgetEnabled: boolean
    widgetDefaultMode: string
    widgetDefaultOutput: string
    widgetWelcomeMessage?: string
    widgetAgentRotationEnabled: boolean

    // Log Retention
    chatLogRetention: string
}

export async function getAgentSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const settings = await prisma.agentSettings.findUnique({
            where: { id: 'agent_settings' }
        })

        const chatAgents = await prisma.chatAgent.findMany({
            orderBy: { createdAt: 'asc' }
        })

        if (!settings) {
            // Return default structure if not found
            return {
                settings: {
                    activeAgent: 'NONE',
                    generalAssistantProvider: 'n8n',
                    n8nWebhookUrl: '',
                    n8nShuffle: true,
                    n8nGlobalBubble: true,
                    n8nBubblePosition: 'bottom-right',
                    n8nBubbleLabel: 'Chat with ShivAstra',
                    n8nPageCtas: [],
                    elevenLabsStartVoice: false,
                    elevenLabsAllowText: true,
                    elevenLabsAutoOpen: false,
                    standalonePageEnabled: false,
                    widgetEnabled: false,
                    widgetDefaultMode: 'guide',
                    widgetDefaultOutput: 'chat',
                    widgetAgentRotationEnabled: true,
                    hasOpenAiKey: false,
                    hasGeminiKey: false,
                    hasOpenRouterKey: false,
                    hasElevenLabsKey: false,
                    hasN8nToken: false,
                    chatLogRetention: '30_days'
                },
                agents: []
            }
        }

        // Fetch ElevenLabs dedicated settings for True Voice check
        const elSettings = await prisma.elevenLabsSettings.findUnique({ where: { id: 'default' } })

        // Voice is supported IF:
        // 1. EL Settings Enabled AND STT Enabled
        // 2. Active Agent is ELEVENLABS or BOTH
        const isVoiceMode = settings.activeAgent === 'ELEVENLABS' || settings.activeAgent === 'BOTH'
        const voiceSupported = !!(elSettings?.enabled && elSettings?.enableSTT && isVoiceMode)

        // Return settings with safe boolean flags for keys
        const safeSettings = {
            ...settings,
            openAiApiKey: settings.openAiApiKey ? '********' : undefined,
            geminiApiKey: settings.geminiApiKey ? '********' : undefined,
            openRouterApiKey: settings.openRouterApiKey ? '********' : undefined,
            elevenLabsApiKey: settings.elevenLabsApiKey ? '********' : undefined,
            n8nApiToken: settings.n8nApiToken ? '********' : undefined,
            hasOpenAiKey: !!settings.openAiApiKey,
            hasGeminiKey: !!settings.geminiApiKey,
            hasOpenRouterKey: !!settings.openRouterApiKey,
            hasElevenLabsKey: !!settings.elevenLabsApiKey,
            hasN8nToken: !!settings.n8nApiToken,
            chatLogRetention: (settings as any).chatLogRetention || '30_days',
            voiceSupported // Exposed to frontend
        }

        return { settings: safeSettings, agents: chatAgents }
    } catch (error) {
        console.error('Error fetching agent settings:', error)
        return {
            settings: {
                activeAgent: 'NONE',
                generalAssistantProvider: 'n8n',
                n8nWebhookUrl: '',
                n8nShuffle: true,
                n8nGlobalBubble: true,
                n8nBubblePosition: 'bottom-right',
                n8nBubbleLabel: 'Chat with ShivAstra',
                n8nPageCtas: [],
                elevenLabsStartVoice: false,
                elevenLabsAllowText: true,
                elevenLabsAutoOpen: false,
                standalonePageEnabled: false,
                widgetEnabled: false,
                widgetDefaultMode: 'guide',
                widgetDefaultOutput: 'chat',
                widgetAgentRotationEnabled: true,
                hasOpenAiKey: false,
                hasGeminiKey: false,
                hasOpenRouterKey: false,
                hasElevenLabsKey: false,
                hasN8nToken: false,
                chatLogRetention: '30_days',
                voiceSupported: false
            },
            agents: []
        }
    }
}

export async function updateAgentSettings(formData: FormData) {
    await requireAdmin({ masterOnly: true });
    try {
        const existing = await prisma.agentSettings.findUnique({ where: { id: 'agent_settings' } })

        // Helper to get string or default
        const getString = (key: string) => {
            const val = formData.get(key)
            return (val === null || val === undefined) ? '' : (val as string).trim()
        }
        const getBool = (key: string) => formData.get(key) === 'on' || formData.get(key) === 'true'
        const getNumber = (key: string, def: number) => {
            const val = parseFloat(formData.get(key) as string)
            return isNaN(val) ? def : val
        }

        console.log('[AgentSettings] Received Payload Keys:', Array.from(formData.keys()))

        // Build update object
        const data: any = {
            activeAgent: getString('activeAgent'),
            generalAssistantProvider: getString('generalProvider') || (existing?.generalAssistantProvider ?? 'n8n'),

            // Retention
            chatLogRetention: getString('chatLogRetention') || '30_days',

            // n8n
            n8nWebhookUrl: getString('n8nWebhookUrl'),
            n8nShuffle: getBool('n8nShuffle'),
            n8nGlobalBubble: getBool('n8nGlobalBubble'),
            n8nBubblePosition: getString('n8nBubblePosition'),
            n8nBubbleLabel: getString('n8nBubbleLabel'),
            n8nSupportWebhookEnabled: getBool('n8nSupportWebhookEnabled'),

            // ElevenLabs
            elevenLabsAgentId: getString('elevenLabsAgentId'),
            elevenLabsScript: getString('elevenLabsScript'),
            elevenLabsStartVoice: getBool('elevenLabsStartVoice'),
            elevenLabsAllowText: getBool('elevenLabsAllowText'),
            elevenLabsAutoOpen: getBool('elevenLabsAutoOpen'),
            standalonePageEnabled: getBool('standalonePageEnabled'),

            // OpenAI (Aligning with form)
            openAiEnabled: getBool('enabled'),
            openAiModel: getString('model'),
            openAiTemperature: getNumber('temperature', 0.7),
            openAiMaxTokens: getNumber('maxTokens', 500),
            openAiSystemPrompt: getString('systemPrompt'),

            // Gemini
            geminiModel: getString('geminiModel'),

            // OpenRouter
            openRouterModel: getString('openRouterModel'),

            // Ollama
            ollamaBaseUrl: getString('ollamaBaseUrl'),
            ollamaModel: getString('ollamaModel'),

            // Floating Widget
            widgetEnabled: getBool('widgetEnabled'),
            widgetDefaultMode: getString('widgetDefaultMode') || 'guide',
            widgetDefaultOutput: getString('widgetDefaultOutput') || 'chat',
            widgetWelcomeMessage: getString('widgetWelcomeMessage'),
            widgetAgentRotationEnabled: getBool('widgetAgentRotationEnabled'),
        }

        // SECURE KEY HANDLING
        const updateKey = (field: string, formKey: string) => {
            const newVal = getString(formKey)
            if (newVal && !newVal.includes('••••') && !newVal.includes('********')) {
                data[field] = newVal
            }
        }

        updateKey('n8nApiToken', 'n8nAuthToken')
        updateKey('elevenLabsApiKey', 'elevenLabsApiKey')
        updateKey('openAiApiKey', 'openaiApiKey')
        updateKey('geminiApiKey', 'geminiApiKey')
        updateKey('openRouterApiKey', 'openRouterApiKey')

        await prisma.agentSettings.upsert({
            where: { id: 'agent_settings' },
            create: { id: 'agent_settings', ...data },
            update: data
        })

        revalidatePath('/admin/agents')
        return { success: true }
    } catch (error: any) {
        console.error('Error updating agent settings:', error)
        return { success: false, error: `AgentSettings Error: ${error.message}` }
    }
}

// --- Chat Agent Management Actions ---

export async function createChatAgent(data: { name: string; role: string; avatarUrl: string; welcomeMessage: string }) {
    await requireAdmin({ masterOnly: true });
    try {
        await prisma.chatAgent.create({
            data: {
                name: data.name,
                role: data.role,
                avatarUrl: data.avatarUrl,
                welcomeMessage: data.welcomeMessage,
                isActive: true
            }
        })
        revalidatePath('/admin/agents')
        return { success: true }
    } catch (e) {
        return { success: false, error: 'Failed to create agent' }
    }
}

export async function updateChatAgent(id: string, data: Partial<{ name: string; role: string; avatarUrl: string; welcomeMessage: string; isActive: boolean }>) {
    await requireAdmin({ masterOnly: true });
    try {
        await prisma.chatAgent.update({
            where: { id },
            data
        })
        revalidatePath('/admin/agents')
        return { success: true }
    } catch (e: any) {
        return { success: false, error: `Agent Update Error: ${e.message}` }
    }
}

export async function deleteChatAgent(id: string) {
    await requireAdmin({ masterOnly: true });
    try {
        await prisma.chatAgent.delete({ where: { id } })
        revalidatePath('/admin/agents')
        return { success: true }
    } catch (e) {
        return { success: false, error: 'Failed to delete agent' }
    }
}

export async function cleanupChatLogs() {
    await requireAdmin({ masterOnly: true });
    try {
        const settings = await prisma.agentSettings.findUnique({ where: { id: 'agent_settings' } });
        if (!settings) return { success: false, error: 'No settings found' };

        const retention = (settings as any).chatLogRetention || '30_days';
        if (retention === 'forever') return { success: true, count: 0, message: 'Retention set to forever' };

        let days = 30;
        if (retention === '6_months') days = 180;
        else if (retention === '1_year') days = 365;

        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);

        console.log(`[Cleanup] Deleting logs older than ${days} days (cutoff: ${cutoff.toISOString()})`);

        const { count } = await prisma.chatConversation.deleteMany({
            where: {
                updatedAt: { lt: cutoff }
            }
        });

        revalidatePath('/admin')
        return { success: true, count, message: `Cleanup Complete: ${count} logs deleted.` };
    } catch (error: any) {
        console.error('Cleanup Error:', error);
        return { success: false, error: error.message };
    }
}

export async function generateTTS(text: string) {
    console.log('[Mock TTS] Generating:', text)
    return { success: false, audioData: null, error: 'TTS not implemented in this version' }
}

export async function rebuildSearchIndex() {
    await requireAdmin({ masterOnly: true });
    try {
        const { rebuildIndex } = await import('@/lib/search/indexer')
        const result = await rebuildIndex()
        if (result.success) {
            revalidatePath('/admin/agents')
            return { success: true, message: `Successfully re-indexed ${result.count} pages.` }
        }
        return { success: false, error: result.error }
    } catch (e: any) {
        return { success: false, error: e.message }
    }
}
