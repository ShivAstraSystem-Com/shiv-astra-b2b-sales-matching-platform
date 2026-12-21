'use client'

import { useState, useCallback } from 'react'

export interface Message {
    role: 'user' | 'agent'
    text: string
    sources?: { title: string, url: string }[]
    id?: number
}

export interface UseAgentOptions {
    sessionId?: string | null
    onSessionCreated?: (sessionId: string) => void
    mode?: 'guide' | 'general'
    language?: string
    isSupportWidget?: boolean
}

export function useAgent(options: UseAgentOptions = {}) {
    const { sessionId: initialSessionId, onSessionCreated, mode = 'guide', language = 'English', isSupportWidget = false } = options

    const [messages, setMessages] = useState<Message[]>([])
    const [sessionId, setSessionId] = useState<string | null>(initialSessionId || null)
    const [isLoading, setIsLoading] = useState(false)

    const sendMessage = useCallback(async (text: string, currentMode?: 'guide' | 'general') => {
        if (!text.trim()) return

        const targetMode = currentMode || mode
        let currentSessionId = sessionId

        // 1. Ensure Session
        if (!currentSessionId) {
            try {
                const { createChatSession } = await import('@/app/actions/chat-session')
                const session = await createChatSession({
                    source: 'agent_ui',
                    mode: targetMode,
                    language: language
                })
                currentSessionId = session.sessionId
                setSessionId(currentSessionId)
                if (onSessionCreated) onSessionCreated(currentSessionId)
            } catch (e) {
                console.error("Failed to init session", e)
            }
        }

        // 2. Add User Message
        const userMsg: Message = { role: 'user', text }
        setMessages(prev => [...prev, userMsg])

        // Log User Msg (Async)
        if (currentSessionId) {
            import('@/app/actions/chat-session').then(({ logChatMessage }) => {
                logChatMessage(currentSessionId!, { role: 'user', text: userMsg.text })
            })
        }

        // 3. Add Loading
        const loadingId = Date.now()
        setIsLoading(true)
        setMessages(prev => [...prev, { role: 'agent', text: "Processing...", id: loadingId }])

        try {
            // 4. Call Router
            const { handleUserQuery } = await import('@/app/actions/agent-router')
            // Pass language to router
            const response = await handleUserQuery(text, targetMode, messages, isSupportWidget, language)

            // Log Agent Resp
            if (currentSessionId) {
                import('@/app/actions/chat-session').then(({ logChatMessage }) => {
                    logChatMessage(currentSessionId!, { role: 'agent', text: response.text })
                })
            }

            // 5. Replace Loading with Response
            setMessages(prev => {
                const filtered = prev.filter(m => m.id !== loadingId)
                return [...filtered, { role: 'agent', text: response.text, sources: response.sources }]
            })

            setIsLoading(false)
            return response

        } catch (error) {
            console.error("Chat Error:", error)
            setMessages(prev => {
                const filtered = prev.filter(m => m.id !== loadingId)
                return [...filtered, { role: 'agent', text: "Sorry, I encountered an error. Please try again." }]
            })
            setIsLoading(false)
            return null
        }
    }, [sessionId, mode, language, messages, onSessionCreated, isSupportWidget])

    const playVoice = useCallback(async (text: string) => {
        try {
            const { generateTTS } = await import('@/app/actions/agent-actions')
            const ttsResult = await generateTTS(text)
            if (ttsResult.success && ttsResult.audioData) {
                const audio = new Audio(ttsResult.audioData)
                await audio.play()
            }
        } catch (ttsErr) {
            console.error("TTS Playback Error:", ttsErr)
        }
    }, [])

    const clearMessages = useCallback(() => {
        setMessages([])
        setSessionId(null) // Reset session to start fresh
    }, [])

    return {
        messages,
        setMessages,
        sessionId,
        isLoading,
        sendMessage,
        playVoice,
        clearMessages
    }
}
