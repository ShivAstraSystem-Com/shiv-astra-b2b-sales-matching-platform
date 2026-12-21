'use server'

import { prisma } from '@/lib/prisma'
import { getAgentSettings } from './agent-actions'
import { getGlobalSettings, getFooterSettings } from './settings-actions'

/**
 * Perform a simple keyword search against the SearchIndex
 */
async function searchSiteContent(query: string) {
    if (!query) return []
    const tokens = query.toLowerCase().split(/\s+/).filter(t => t.length > 2)
    if (tokens.length === 0) return []

    const allIndices = await prisma.searchIndex.findMany({
        include: { page: true }
    })

    const scored = allIndices.map(idx => {
        let score = 0
        const contentLower = idx.content.toLowerCase()
        const tokensLower = (idx.tokens || '').toLowerCase()
        const titleLower = (idx.page?.title || '').toLowerCase()

        tokens.forEach(t => {
            if (titleLower.includes(t)) score += 5 // Title match weight high
            if (contentLower.includes(t)) score += 1
            if (tokensLower.includes(t)) score += 2
        })
        return { ...idx, score }
    })

    // Sort by score > 0
    return scored
        .filter(s => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8) // Increased to 8 for broader context
}

/**
 * Main Router for Agent Queries
 */
export async function handleUserQuery(query: string, mode: 'guide' | 'general', history: any[] = [], isSupportWidget: boolean = false, language: string = 'English') {
    try {
        const settings = await getAgentSettings()
        const globalSettings = await getGlobalSettings()
        const footerSettings = await getFooterSettings()

        // --- PREPARE BRAND CONTEXT (Always available) ---
        const socialLinksText = (globalSettings.socialLinks as any[])?.map((s: any) => `${s.platform}: ${s.url}`).join(', ') || ''
        const brandContext = `
        Brand Name: ${globalSettings.siteName || 'ShivAstra System'}
        Tagline: ${footerSettings.description || 'Automated Content & Systems'}
        Contact Email: ${globalSettings.contactEmail}
        Contact Phone: ${globalSettings.contactPhone}
        Address: ${footerSettings.contactAddress || '123 Business Park, Demo District, Demo City - 000000, India'}
        Socials: ${socialLinksText}
        Core Services Overview: We provide AI Content Systems (Digital Twins) and Lead-to-Meet Systems.
        Key Policies: Consent-First AI, Daily Approvals, No Hallucinations.
        `

        // --- SITE GUIDE MODE (Strict RAG + Summarization) ---
        if (mode === 'guide') {
            const results = await searchSiteContent(query)

            // 1. Build Context
            let context = `GLOBAL BRAND INFO:\n${brandContext}\n\nWEBSITE CONTENT MATCHES:\n`
            if (results.length > 0) {
                context += results.map(r => `[Source: ${r.url} - ${r.page?.title}]\n${r.content}`).join('\n\n')
            } else {
                context += "No specific page content found matching this query."
            }

            // 2. Prepare Sources for UI
            // Always include "Core Links" + Retrieved
            const coreLinks = [
                { title: 'Services', url: '/services' },
                { title: 'Pricing', url: '/pricing/content-system' },
                { title: 'Contact', url: '/contact' }
            ]

            // Deduplicate retrieved sources
            const retrievedSources = results.map(r => ({ title: r.page?.title || 'Page', url: r.url }))
            const uniqueSourcesMap = new Map();
            [...retrievedSources, ...coreLinks].forEach(s => uniqueSourcesMap.set(s.url, s));
            const finalSources = Array.from(uniqueSourcesMap.values()).slice(0, 4); // Limit UI sources

            // 3. Generate Answer via LLM (Summarization)
            // We use the same 'generateAIResponse' but with strict system prompt
            const { generateAIResponse } = await import('./ai-router')

            // Check if AI is enabled globally, otherwise basic regex fallback? 
            // User requested "Uses GPT only to summarize". If AI disabled, we must break or basic fallback.
            // Assuming AI is enabled if they use the agent.

            const aiSettings = await prisma.aiSettings.findUnique({ where: { id: 'default' } })
            const provider = aiSettings?.generalProvider || 'openai'
            const model = aiSettings?.model || 'gpt-4o-mini'

            const strictSystemPrompt = `
            You are the Official Site Guide for ${globalSettings.siteName}. 
            Your Goal: Answer the user's question using ONLY the provided Context information.
            
            Strict Rules:
            1. Use the Context sections (Brand Info, Website Content) as your ONLY source of truth.
            2. If the answer is not in the context, truthfully say "I don't see that specific information on the website right now." and suggest contacting support.
            3. Do NOT make up pricing or policies.
            4. Keep answers concise, helpful, and professional.
            5. Reply in ${language}.
            
            Context:
            ${context}
            `


            try {
                const response = await generateAIResponse({
                    provider: provider as any,
                    model: model || 'gpt-3.5-turbo',
                    systemPrompt: strictSystemPrompt,
                    messages: [{ role: 'user', content: query }], // No history in Guide Mode usually? Or yes? Let's keep it stateless or simple for Guide. User said "Site Guide". Let's use single turn for precision or provided history? 
                    // User didn't specify history, but Guide is usually Q&A. Let's pass query only to focus on retrieval, OR short history. 
                    // Let's pass short history to allow follow-up "How much is it?" 
                    temperature: 0.3, // Low temp for factual
                    maxTokens: 500
                })

                return {
                    role: 'agent',
                    text: response.text,
                    sources: finalSources
                }

            } catch (err) {
                console.error("Guide LLM Error:", err)
                // Fallback if LLM fails
                return {
                    role: 'agent',
                    text: language !== 'English'
                        ? "Unable to process request. Please check links."
                        : "I am unable to summarize the content right now. Please check the links below.",
                    sources: finalSources
                }
            }
        }

        // --- GENERAL ASSISTANT MODE (N8N / OpenAI / ElevenLabs) ---
        if (mode === 'general') {
            const aiSettings = await prisma.aiSettings.findUnique({ where: { id: 'default' } })

            if (!aiSettings || !aiSettings.enabled) {
                const activeAgent = (settings as any)?.activeAgent || 'NONE'
                if (activeAgent === 'ELEVENLABS') {
                    return { role: 'agent', text: "Voice-Only mode activated." }
                }
                return { role: 'agent', text: "AI Assistant is currently disabled." }
            }

            const provider = aiSettings.generalProvider as any
            const model = aiSettings.model
            const systemPrompt = aiSettings.systemPrompt
            const temperature = aiSettings.temperature
            const maxTokens = aiSettings.maxTokens || 1000

            // Language Instruction
            const finalSystemPrompt = `${systemPrompt}${language !== 'English' ? `\n\n- Reply in ${language} only.` : ''}\n\nCONTEXT:\n${brandContext}` // Inject brand context here too for General mode goodness!

            const limitedHistory = history.slice(-8).map(m => ({
                role: m.role === 'agent' ? 'assistant' : 'user',
                content: m.text
            }))

            try {
                const { generateAIResponse } = await import('./ai-router')
                const response = await generateAIResponse({
                    provider,
                    model,
                    systemPrompt: finalSystemPrompt,
                    messages: limitedHistory.length > 0 ? [...limitedHistory, { role: 'user', content: query }] : [{ role: 'user', content: query }],
                    temperature,
                    maxTokens
                })

                return { role: 'agent', text: response.text }

            } catch (err: any) {
                console.error("AI Router Error:", err)
                return { role: 'agent', text: `Error from ${provider}: ${err.message}` }
            }
        }

        return { role: 'agent', text: "Unknown mode." }

    } catch (error) {
        console.error("Agent Router Error:", error)
        return { role: 'agent', text: "Internal Error." }
    }
}
