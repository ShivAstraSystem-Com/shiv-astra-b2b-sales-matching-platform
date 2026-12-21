import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { StandardDotGrid } from '@/components/sections/studio/shared/workflow-overlay';
import { Bot, Mic, Trash2, Send, Settings, FileText, Terminal, Globe, Volume2, ExternalLink, ShieldCheck, MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';

import { getAgentSettings } from '@/app/actions/agent-actions';
import { useAgent } from '@/components/agent/use-agent';
import { useAgentProfile } from '@/components/agent/use-agent-profile';
import { useSpeechRecognition } from '@/hooks/use-speech-recognition';
import { useAudioRecorder } from '@/hooks/use-audio-recorder';
import { testElevenLabsSTTAction, testElevenLabsTTSAction } from '@/app/actions/elevenlabs-actions';

const AgentSection: React.FC<SectionProps> = ({
    title, subtitle, isEditing, onUpdate
}) => {
    // UI State
    const [activeMode, setActiveMode] = useState<'guide' | 'general'>('guide');
    const [activeLang, setActiveLang] = useState('English');
    const [voiceMode, setVoiceMode] = useState(false);
    const [inputText, setInputText] = useState('');
    const [agentSettings, setAgentSettings] = useState<any>(null);
    const activeAvatar = useAgentProfile(agentSettings);

    // Voice Input Hooks
    const {
        isListening: isWebSpeechListening,
        toggleListening: toggleWebSpeech,
        isSupported: isWebSpeechSupported,
        transcript: speechTranscript
    } = useSpeechRecognition({
        onResult: (text) => setInputText(text)
    });

    const { isRecording, startRecording, stopRecording } = useAudioRecorder();

    // Unified Voice Logic
    const isListening = isWebSpeechListening || isRecording;

    const handleVoiceToggle = async () => {
        // If Recording, Stop and Process
        if (isRecording) {
            const blob = await stopRecording();
            if (blob) {
                // Send to ElevenLabs STT
                const fd = new FormData();
                fd.append('audio', blob, 'recording.webm');

                // Optimistic UI
                setInputText('Transcribing audio...');

                const sttRes = await testElevenLabsSTTAction(fd);
                if (sttRes.success && sttRes.text) {
                    setInputText(sttRes.text);
                    // Optional: Auto-send?
                    // handleSend(sttRes.text);
                } else {
                    setInputText('Error transcribing audio.');
                }
            }
            return;
        }

        // If WebSpeech Listening, Stop
        if (isWebSpeechListening) {
            toggleWebSpeech();
            return;
        }

        // Check Voice Capabilities & Mode
        const isVoiceEnabled = agentSettings?.voiceSupported && voiceMode;

        if (!isVoiceEnabled) {
            setMessages(prev => [...prev, { role: 'agent', text: "Voice agent is inactive. Please chat with us." }]);
            return;
        }

        // Start Logic
        const useElevenLabsSTT = agentSettings?.elevenLabsStartVoice || (voiceMode && agentSettings?.activeAgent === 'ELEVENLABS');

        // For now, simpler logic: If Voice Mode is ON, use Recorder (if EL enabled?), else WebSpeech
        // User asked for "ElevenLabs is ONLY voice layer".
        if (voiceMode) {
            await startRecording();
        } else {
            toggleWebSpeech();
        }
    }

    // Agent Logic Hook
    const {
        messages,
        setMessages,
        sessionId,
        sendMessage,
    } = useAgent({
        mode: activeMode,
        language: activeLang,
        onSessionCreated: (id) => {
            if (typeof window !== 'undefined') {
                localStorage.setItem('shivastra_agent_session', id)
            }
        }
    });

    // Custom Play Voice Function using ElevenLabs
    const playVoice = async (text: string) => {
        if (!text) return;
        try {
            const res = await testElevenLabsTTSAction(text);
            if (res.success && res.audioBase64) {
                const audio = new Audio(`data:audio/mp3;base64,${res.audioBase64}`);
                await audio.play();
            }
        } catch (e) {
            console.error("TTS Error", e);
        }
    }

    useEffect(() => {
        getAgentSettings().then(setAgentSettings);
        const storedSession = localStorage.getItem('shivastra_agent_session');
        if (storedSession) {
            // In a real app we might validate or re-init session here if needed
            // For now we trust the hook to handle its state correctly.
        }

        const welcome = activeAvatar?.welcomeMessage || 'Hello! I can help you with site navigation, pricing, policies, and general questions. How can I assist you today?';

        setMessages([
            { role: 'agent', text: welcome }
        ]);
    }, [setMessages, activeAvatar]);

    // Smart Auto-Scroll Logic
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isAtBottom, setIsAtBottom] = useState(true);

    const handleScroll = () => {
        if (!scrollContainerRef.current) return;
        const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
        const atBottom = scrollHeight - scrollTop - clientHeight < 50;
        setIsAtBottom(atBottom);
    };

    useEffect(() => {
        if (!scrollContainerRef.current) return;

        const lastMsg = messages[messages.length - 1];
        const isUser = lastMsg?.role === 'user';

        if (isUser || isAtBottom) {
            // Use scrollTo on container instead of scrollIntoView to prevent whole page jumping
            scrollContainerRef.current.scrollTo({
                top: scrollContainerRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages, isAtBottom]);

    const defaultTitle = "Ask ShivAstra Agent";
    const defaultSubtitle = "Get help with services, policies, pricing, activation—and general questions too.";

    // Data
    const quickChips = [
        "Which service fits me?",
        "Content & Ads but no meetings",
        "Explain Twin Content Engine pricing",
        "Explain consent & KYC",
        "How payment activation works",
        "Show refund policy (short)"
    ];

    const handleSend = async () => {
        if (!inputText.trim()) return;
        const text = inputText;
        setInputText('');

        const response = await sendMessage(text, activeMode);

        if (response && voiceMode) {
            await playVoice(response.text);
        }
    };

    const activeAgent = agentSettings?.activeAgent || 'NONE';
    const showChat = activeMode === 'guide' || activeAgent === 'N8N' || activeAgent === 'BOTH';
    const showVoice = activeAgent === 'ELEVENLABS' || activeAgent === 'BOTH';

    return (
        <section className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10">
            {/* Background Texture - Clean/Minimal per Light Theme Notes */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
                <StandardDotGrid />
            </div>

            <div className="max-w-6xl mx-auto px-4 relative z-10">

                {/* 01 Hero */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-slate-800 mb-6">
                        SHIVASTRA AGENT • TEXT + VOICE
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                        <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
                        <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                    </p>

                    <div className="flex justify-center gap-4 mb-4">
                        <button onClick={() => document.getElementById('chat-input')?.focus()} className="flex items-center gap-2 px-6 py-2.5 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white rounded-lg font-bold shadow-lg shadow-[var(--matte-blue)]/20 transition-all hover:-translate-y-0.5">
                            <Bot size={18} /> Start Chat
                        </button>
                        <button onClick={() => setVoiceMode(!voiceMode)} className={`flex items-center gap-2 px-6 py-2.5 border rounded-lg font-bold transition-all hover:-translate-y-0.5 ${voiceMode ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                            <Mic size={18} /> {voiceMode ? 'Voice On' : 'Try Voice'}
                        </button>
                    </div>
                    <p className="text-xs text-slate-400">For faster human support, use WhatsApp.</p>
                </div>

                {/* 03 Main Chat Layout */}
                <div className="grid lg:grid-cols-12 gap-6 items-start">

                    {/* LEFT COLUMN: Chat Window (70%) */}
                    <div className="lg:col-span-8 flex flex-col h-[600px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">

                        {/* Header */}
                        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-950">
                            <div className="flex items-center gap-3">
                                {activeAvatar?.avatarUrl ? (
                                    <img src={activeAvatar.avatarUrl} alt={activeAvatar.name} className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-800" />
                                ) : (
                                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center">
                                        <Bot size={20} />
                                    </div>
                                )}
                                <div>
                                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{activeAvatar?.name || 'ShivAstra Assistant'}</h4>
                                    <p className="text-[10px] text-slate-500 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> {activeAvatar?.role || 'Online'} • {activeMode === 'guide' ? 'Site Guide' : 'General AI'}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button title="Clear Chat" aria-label="Clear Chat" onClick={() => setMessages([])} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600 transition-colors">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div
                            ref={scrollContainerRef}
                            onScroll={handleScroll}
                            className="flex-1 overflow-y-auto p-6 space-y-6"
                        >

                            {/* 02 Quick Chips (Shown if only welcome message) */}
                            {messages.length <= 1 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                                    {quickChips.map((chip, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => { setInputText(chip); }}
                                            className="text-left px-4 py-3 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-600 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-sm transition-all"
                                        >
                                            {chip}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                        ? 'bg-[var(--matte-blue)] text-white rounded-br-none'
                                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-bl-none'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="p-4 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
                            <div className="relative flex items-center gap-2">
                                <div className="relative flex-1">
                                    <input
                                        id="chat-input"
                                        type="text"
                                        value={inputText}
                                        onChange={(e) => setInputText(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                        placeholder={isListening ? "Listening..." : "Type your question..."}
                                        className={`w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white ${isListening ? 'pl-10 ring-2 ring-red-500/50 bg-red-50 dark:bg-red-900/10' : ''}`}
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

                                {/* Dynamic Icons based on Mode */}
                                <div className="flex items-center gap-2">
                                    {/* Mic Input Trigger */}
                                    {/* Mic Input Trigger - Always Visible */}
                                    <button
                                        onClick={handleVoiceToggle}
                                        title={isListening ? "Stop Recording" : "Voice Input"}
                                        className={`p-3 rounded-xl transition-colors ${!(agentSettings?.voiceSupported && voiceMode)
                                            ? 'bg-slate-50 text-slate-300 cursor-not-allowed opacity-60'
                                            : isListening
                                                ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                                                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-green-600 hover:bg-green-50'
                                            }`}
                                    >
                                        {isListening ? <div className="w-4 h-4 bg-white rounded-md" /> : <Mic size={18} />}
                                    </button>

                                    {/* Voice Output Toggle (Existing) - Optional if redundant but keeping as per user request 'Voice Mode' triggers */}
                                    {/* Actually user said 'Voice Output already exists, but now user needs VOICE INPUT' */}
                                    {/* I will keep the output toggle on the right panel, but maybe hide the inline one to avoid confusion? */}
                                    {/* The existing code had a toggle button here too. I'll transform it to just Input logic if appropriate, OR keep both if distinct. */}
                                    {/* Line 227 was a Voice Output Toggle. User wants 'Voice-only mode: mic button visible'. */}
                                    {/* I'll prioritize the Mic button here. */}

                                    {showChat && (
                                        <button
                                            onClick={handleSend}
                                            aria-label="Send Message"
                                            title="Send Message"
                                            className="p-3 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white rounded-xl shadow-md transition-all hover:scale-105"
                                        >
                                            <Send size={18} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Control Panel (30%) */}
                    <div className="lg:col-span-4 space-y-6">

                        {/* A) Mode Toggle */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <Settings size={14} /> Agent Mode
                            </h3>
                            <div className="space-y-3">
                                <button
                                    onClick={() => setActiveMode('guide')}
                                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${activeMode === 'guide'
                                        ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 ring-1 ring-blue-500/20'
                                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                                        }`}
                                >
                                    <div className={`mt-0.5 p-1.5 rounded-md ${activeMode === 'guide' ? 'bg-[var(--matte-blue)] text-white' : 'bg-slate-200 text-slate-500'}`}>
                                        <FileText size={14} />
                                    </div>
                                    <div>
                                        <span className={`block text-sm font-bold ${activeMode === 'guide' ? 'text-[var(--matte-blue)] dark:text-blue-300' : 'text-slate-700 dark:text-slate-300'}`}>Site Guide (Recommended)</span>
                                        <span className="text-xs text-slate-500 block mt-1">Answers using official website info & policies.</span>
                                    </div>
                                </button>

                                <button
                                    onClick={() => setActiveMode('general')}
                                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${activeMode === 'general'
                                        ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 ring-1 ring-purple-500/20'
                                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                                        }`}
                                >
                                    <div className={`mt-0.5 p-1.5 rounded-md ${activeMode === 'general' ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                                        <Terminal size={14} />
                                    </div>
                                    <div>
                                        <span className={`block text-sm font-bold ${activeMode === 'general' ? 'text-purple-700 dark:text-purple-300' : 'text-slate-700 dark:text-slate-300'}`}>General Assistant</span>
                                        <span className="text-xs text-slate-500 block mt-1">General-purpose help. Less accurate for business details.</span>
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* B & C) Language & Voice */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Settings</h3>

                            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium text-sm">
                                    <Globe size={16} className="text-slate-400" /> Language
                                </div>
                                <select
                                    value={activeLang}
                                    onChange={(e) => setActiveLang(e.target.value)}
                                    className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-sm px-2 py-1 outline-none focus:ring-1 focus:ring-blue-500"
                                    aria-label="Select Language"
                                    title="Select Language"
                                >
                                    <option>English</option>
                                    <option>Hindi</option>
                                    <option>Hinglish</option>
                                    <option>Auto</option>
                                </select>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium text-sm">
                                    <Volume2 size={16} className="text-slate-400" /> Voice Output
                                </div>
                                <button
                                    onClick={() => setVoiceMode(!voiceMode)}
                                    className={`relative w-10 h-5 rounded-full transition-colors ${voiceMode ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                                    title={voiceMode ? 'Voice Output On' : 'Toggle Voice Output'}
                                    aria-label={voiceMode ? 'Voice Output On' : 'Toggle Voice Output'}
                                >
                                    <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${voiceMode ? 'translate-x-5' : 'translate-x-0'}`} />
                                </button>
                            </div>
                        </div>

                        {/* D) Quick Actions */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Quick Links</h3>
                            <div className="space-y-2">
                                <Link href="/services" className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm text-slate-600 dark:text-slate-400 transition-colors">
                                    View Services <ExternalLink size={14} />
                                </Link>
                                <Link href="/pricing/content-system" className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm text-slate-600 dark:text-slate-400 transition-colors">
                                    View Pricing <ExternalLink size={14} />
                                </Link>
                                <Link href="/legal/consent" className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm text-slate-600 dark:text-slate-400 transition-colors">
                                    View Consent Policy <ShieldCheck size={14} />
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>

                {/* 04 Trust/Safety Strip */}
                <div className="mt-8 py-4 px-6 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                    <div className="flex items-center gap-3">
                        <ShieldCheck size={20} className="text-green-600 flex-shrink-0" />
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Consent-first AI. No celebrity/politician cloning.</p>
                            <p className="text-xs text-slate-500">Site Guide uses official info. General Assistant may make mistakes—verify important decisions.</p>
                        </div>
                    </div>
                    <div className="text-xs text-slate-400 font-mono hidden md:block">
                        SECURE SESSION • ID: {sessionId || 'INITIALIZING...'}
                    </div>
                </div>

                {/* 05 Footer CTA */}
                <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                    <a href={getWhatsAppLink(WHATSAPP_MESSAGES.HUMAN_SUPPORT)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-8 py-3 bg-[var(--matte-green)] hover:bg-[var(--matte-green-hover)] text-white rounded-xl font-bold shadow-lg transition-all hover:scale-105">
                        <MessageCircle size={18} /> WhatsApp
                    </a>
                    <a href={ROUTES.CONTACT} className="flex items-center justify-center gap-2 px-8 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-white rounded-xl font-bold transition-all">
                        <Phone size={18} /> Contact Support
                    </a>
                </div>

            </div >
        </section >
    );
};

export default AgentSection;
