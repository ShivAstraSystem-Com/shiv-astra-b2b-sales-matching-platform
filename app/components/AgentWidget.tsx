'use client'

import React, { useEffect, useState, useRef } from 'react'
import { MessageSquare, X, Send, Bot, FileText, Terminal, Mic, Globe, Trash2 } from 'lucide-react'
import { useAgent } from '@/components/agent/use-agent'
import { useSpeechRecognition } from '@/hooks/use-speech-recognition'

interface Agent {
    id: string
    name: string
    role: string
    avatarUrl: string | null
    welcomeMessage: string | null
    isActive: boolean
}

interface AgentWidgetProps {
    settings: any // Passed from server
    agents: Agent[]
}

export function AgentWidget({ settings, agents }: AgentWidgetProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [activeAgent, setActiveAgent] = useState<Agent | null>(null)
    const [activeMode, setActiveMode] = useState<'guide' | 'general'>(settings?.widgetDefaultMode || 'guide')
    const [voiceEnabled, setVoiceEnabled] = useState(settings?.widgetDefaultOutput === 'voice' || settings?.widgetDefaultOutput === 'both')
    const [inputText, setInputText] = useState('')
    const [activeLang, setActiveLang] = useState('English')
    const messagesEndRef = useRef<HTMLDivElement>(null)

    // --- AGENT ROTATION LOGIC ---
    useEffect(() => {
        if (!agents || agents.length === 0) return

        // Try to recover session agent
        const sessionAgentId = sessionStorage.getItem('shivastra_active_agent_id')
        if (sessionAgentId) {
            const found = agents.find(a => a.id === sessionAgentId)
            if (found) {
                setActiveAgent(found)
                return
            }
        }

        // Rotate if enabled
        if (settings?.widgetAgentRotationEnabled) {
            const activePool = agents.filter(a => a.isActive)
            if (activePool.length > 0) {
                const randomAgent = activePool[Math.floor(Math.random() * activePool.length)]
                setActiveAgent(randomAgent)
                sessionStorage.setItem('shivastra_active_agent_id', randomAgent.id)
            } else {
                // Fallback to first if none active
                setActiveAgent(agents[0])
            }
        } else {
            // Default to first
            setActiveAgent(agents[0])
        }
    }, [agents, settings?.widgetAgentRotationEnabled])

    // Voice Input Hook
    const {
        isListening,
        toggleListening,
        isSupported: isSpeechSupported
    } = useSpeechRecognition({
        onResult: (text) => setInputText(text)
    });

    // Agent Logic Hook
    const {
        messages,
        setMessages,
        sessionId,
        isLoading,
        sendMessage,
        playVoice,
        clearMessages
    } = useAgent({
        mode: activeMode,
        language: activeLang,
        onSessionCreated: (id) => localStorage.setItem('shivastra_agent_session', id)
    })

    // Seed initial message
    useEffect(() => {
        if (!settings?.widgetEnabled || !activeAgent) return
        if (messages.length > 0) return

        const welcome = settings.widgetWelcomeMessage || activeAgent.welcomeMessage || 'Hello! How can I assist you today?'
        setMessages([{ role: 'agent', text: welcome }])
    }, [activeAgent, settings?.widgetEnabled, setMessages, settings?.widgetWelcomeMessage])

    // Smart Auto-Scroll Logic
    const scrollContainerRef = useRef<HTMLDivElement>(null)
    const [isAtBottom, setIsAtBottom] = useState(true)

    const handleScroll = () => {
        if (!scrollContainerRef.current) return
        const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current
        const atBottom = scrollHeight - scrollTop - clientHeight < 50
        setIsAtBottom(atBottom)
    }

    useEffect(() => {
        if (isAtBottom && scrollContainerRef.current) {
            // Use scrollTop to only scroll the container, not the whole page
            const container = scrollContainerRef.current
            container.scrollTo({
                top: container.scrollHeight,
                behavior: 'smooth'
            })
        }
    }, [messages, isAtBottom, isOpen])

    // Return null strictly if disabled
    if (!settings?.widgetEnabled) return null

    const handleVoiceToggle = () => {
        if (!settings?.voiceSupported) {
            setMessages(prev => [...prev, { role: 'agent', text: "Voice agent is inactive. Please chat with us." }])
            return
        }
        toggleListening()
    }

    const handleSend = async () => {
        if (!inputText.trim()) return
        const text = inputText
        setInputText('')

        // Pass activeAgent context if needed by backend (optional)
        const response = await sendMessage(text, activeMode)

        if (response && voiceEnabled) {
            await playVoice(response.text)
        }
    }



    const cycleLanguage = () => {
        const langs = ['English', 'Hindi', 'Hinglish']
        const next = langs[(langs.indexOf(activeLang) + 1) % langs.length]
        setActiveLang(next)
    }

    // Colors can be dynamic based on agent role? For now static blue.
    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-4 overflow-visible print:hidden">

            {/* --- CHAT WINDOW --- */}
            {isOpen && (
                <div className="w-[350px] md:w-[380px] h-[500px] md:h-[600px] max-h-[80vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">

                    {/* Header */}
                    <div className="p-4 bg-slate-900 text-white flex justify-between items-center shrink-0">
                        <div className="flex items-center gap-3">
                            {activeAgent?.avatarUrl ? (
                                <img src={activeAgent.avatarUrl} alt={activeAgent.name} className="w-10 h-10 rounded-full object-cover border-2 border-white/20" />
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                                    <Bot size={24} />
                                </div>
                            )}
                            <div>
                                <h4 className="font-bold text-sm leading-none mb-1">{activeAgent?.name || 'ShivAstra AI'}</h4>
                                <p className="text-[10px] text-slate-400 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> {activeAgent?.role || 'Assistant'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            {messages.length > 1 && (
                                <button
                                    onClick={(e) => {
                                        e.preventDefault()
                                        if (confirm("Clear this conversation?")) clearMessages()
                                    }}
                                    title="Delete Conversation"
                                    className="p-2 hover:bg-white/10 rounded-full transition-colors shrink-0 text-red-300"
                                >
                                    <Trash2 size={18} />
                                </button>
                            )}
                            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors shrink-0">
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Mode Selector */}
                    <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex gap-2">
                        <button
                            onClick={() => setActiveMode('guide')}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-bold transition-all ${activeMode === 'guide' ? 'bg-[var(--matte-blue)] text-white shadow-sm' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'}`}
                        >
                            <FileText size={12} /> SITE GUIDE
                        </button>
                        <button
                            onClick={() => setActiveMode('general')}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-bold transition-all ${activeMode === 'general' ? 'bg-slate-700 text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'}`}
                        >
                            <Terminal size={12} /> GENERAL AI
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div
                        ref={scrollContainerRef}
                        onScroll={handleScroll}
                        className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30 dark:bg-transparent"
                    >
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm text-sm leading-relaxed ${msg.role === 'user'
                                    ? 'bg-[var(--matte-blue)] text-white rounded-br-none'
                                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-bl-none'
                                    }`}>
                                    {msg.text}
                                    {msg.sources && msg.sources.length > 0 && (
                                        <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-1">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Sources:</p>
                                            {msg.sources.map((s, i) => (
                                                <a key={i} href={s.url} target="_blank" rel="noreferrer" className="block text-[10px] text-[var(--matte-blue)] hover:underline truncate">
                                                    • {s.title}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder={isListening ? "Listening..." : "Ask anything..."}
                                    className={`w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[var(--matte-blue)] outline-none transition-all dark:text-white ${isListening ? 'pl-10 ring-2 ring-red-500/50 bg-red-50 dark:bg-red-900/10' : ''}`}
                                />
                                {isListening && (
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                        <span className="relative flex h-3 w-3">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Mic Input Trigger - Always Visible */}
                            <button
                                onClick={handleVoiceToggle}
                                className={`p-2.5 rounded-xl transition-all shadow-lg active:scale-95 flex items-center justify-center ${!settings?.voiceSupported
                                    ? 'bg-slate-50 text-slate-300 cursor-not-allowed opacity-60'
                                    : isListening
                                        ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                                    }`}
                            >
                                {isListening ? <div className="w-4 h-4 bg-white rounded-md" /> : <Mic size={18} />}
                            </button>

                            <button
                                onClick={handleSend}
                                disabled={isLoading || !inputText.trim()}
                                className="p-2.5 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] disabled:bg-slate-300 text-white rounded-xl transition-all shadow-sm active:scale-95"
                            >
                                <Send size={18} />
                            </button>
                        </div>

                        <div className="flex items-center justify-between px-1">
                            <button onClick={cycleLanguage} className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-[var(--matte-blue)] transition-colors">
                                <Globe size={12} /> {activeLang.toUpperCase()}
                            </button>
                            <div className="text-[10px] text-slate-400 font-mono">
                                ID: {sessionId?.slice(0, 8) || '...'}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- TRIGGER BUTTON --- */}
            <div className="flex items-center gap-3">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-14 h-14 rounded-full bg-slate-900 border-4 border-white dark:border-slate-800 shadow-2xl flex items-center justify-center relative hover:scale-110 active:scale-95 transition-transform group overflow-hidden"
                >
                    {activeAgent?.avatarUrl ? (
                        <img src={activeAgent.avatarUrl} alt="AI" className="w-full h-full object-cover" />
                    ) : (
                        <MessageSquare className="text-white" size={24} />
                    )}
                    <span className="absolute bottom-1 right-1 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full z-10" />
                </button>
            </div>
        </div>
    )
}

