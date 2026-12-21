'use client'

import { useState } from 'react'
import { updateAgentSettings, createChatAgent, updateChatAgent, deleteChatAgent, rebuildSearchIndex } from '@/app/actions/agent-actions'
import { updateAiSettings } from '@/app/actions/ai-actions'
import { updateElevenLabsSettings } from '@/app/actions/elevenlabs-actions'
import { ImageUpload } from '@/app/components/admin/image-upload'
import { Plus, Trash2, Save, RefreshCw, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { ElevenLabsSettingsSection } from './elevenlabs-settings'
import { useEffect } from 'react'

interface Agent {
    id: string
    name: string
    role: string
    avatarUrl: string | null
    welcomeMessage: string | null
    isActive: boolean
}

interface AgentSettingsFormProps {
    settings: any
    agents: Agent[]
    elevenLabsSettings: any
    aiSettings: any
}

export function AgentSettingsForm({ settings, agents: initialAgents, elevenLabsSettings, aiSettings }: AgentSettingsFormProps) {
    const router = useRouter()
    const [isSaving, setIsSaving] = useState(false)
    const [agents, setAgents] = useState<Agent[]>(initialAgents)
    const [activeTab, setActiveTab] = useState<'agents' | 'providers' | 'voice' | 'widget'>('providers')
    const [tests, setTests] = useState<Record<string, { success?: boolean; message?: string; error?: string; loading?: boolean }>>({})

    useEffect(() => {
        setAgents(initialAgents)
    }, [initialAgents])

    const setTestResult = (provider: string, result: any) => {
        setTests(prev => ({ ...prev, [provider]: result }))
    }

    const handleSaveAll = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSaving(true)
        const formData = new FormData(e.currentTarget)

        try {
            const [res1, res2, res3] = await Promise.all([
                updateAgentSettings(formData),
                updateAiSettings(formData),
                updateElevenLabsSettings(formData)
            ])

            if (res1.success && res2.success && res3.success) {
                alert('All AI, Voice, and System Settings Saved Successfully!')
                router.refresh()
            } else {
                const errors = [res1.error, res2.error, res3.error].filter(Boolean).join(' | ')
                alert(`Error saving some settings: ${errors}`)
            }
        } catch (err) {
            alert('An unexpected error occurred while saving.')
        } finally {
            setIsSaving(false)
        }
    }

    const handleAddAgent = async () => {
        const name = prompt("Enter Agent Name:")
        if (!name) return
        setIsSaving(true)
        try {
            const res = await createChatAgent({ name, role: 'Assistant', avatarUrl: '', welcomeMessage: 'Hello! How can I help you?' })
            if (res.success) {
                router.refresh()
            } else {
                alert(res.error || 'Failed to add agent')
            }
        } catch (err) {
            alert('Error adding agent')
        } finally {
            setIsSaving(false)
        }
    }

    const handleDeleteAgent = async (id: string) => {
        if (!confirm("Are you sure?")) return
        await deleteChatAgent(id)
        router.refresh()
    }

    const handleUpdateAgent = async (id: string, field: string, value: any) => {
        setAgents(prev => prev.map(a => a.id === id ? { ...a, [field]: value } : a))
        const res = await updateChatAgent(id, { [field]: value })
        if (!res.success) {
            alert(res.error)
        }
    }

    const runIsolatedTest = async (provider: string) => {
        setTestResult(provider, { loading: true, message: 'Testing...' })

        try {
            const formData = new FormData(document.querySelector('form')!)
            const payload: any = {
                model: formData.get(`${provider}Model`) || formData.get('model'),
                key: formData.get(`${provider}ApiKey`),
                baseUrl: formData.get(`${provider}BaseUrl`),
            }

            if (provider === 'n8n') {
                payload.webhookUrl = formData.get('n8nWebhookUrl')
                payload.authToken = formData.get('n8nAuthToken')
            }

            if (payload.key && payload.key.includes('••••')) payload.key = undefined
            if (payload.authToken && payload.authToken.includes('••••')) payload.authToken = undefined

            const response = await fetch(`/api/admin/ai/test/${provider}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            const result = await response.json()
            setTestResult(provider, {
                success: result.ok,
                message: result.message,
                error: result.errorDetails,
                loading: false
            })
        } catch (err: any) {
            setTestResult(provider, { success: false, error: err.message, loading: false })
        }
    }

    const handleSyncData = async () => {
        if (!confirm("This will rebuild the search index from all current pages. Continue?")) return;
        setIsSaving(true);
        try {
            const res = await rebuildSearchIndex();
            if (res.success) {
                alert(res.message);
            } else {
                alert('Sync Failed: ' + res.error);
            }
        } catch (e: any) {
            alert('Sync Error: ' + e.message);
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <form onSubmit={handleSaveAll} className="space-y-8 animate-in fade-in">
            {/* STICKY HEADER */}
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex items-center justify-between sticky top-4 z-20 backdrop-blur-md bg-white/90 ring-1 ring-black/5">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-black rounded-xl text-white shadow-lg shadow-black/20">
                        <RefreshCw size={24} className={isSaving ? 'animate-spin' : ''} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 tracking-tight">AI Strategy Control</h2>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                            <span className={`flex items-center gap-1.5 ${aiSettings?.enabled ? "text-emerald-600 font-semibold" : "text-gray-400"}`}>
                                <span className={`w-2 h-2 rounded-full ${aiSettings?.enabled ? 'bg-emerald-500 animate-pulse' : 'bg-gray-300'}`}></span>
                                {aiSettings?.generalProvider?.toUpperCase() || 'NONE'}
                            </span>
                            <span className="text-gray-300">|</span>
                            <span>{aiSettings?.enabled ? 'LIVE' : 'OFFLINE'}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer bg-gray-50 hover:bg-white px-4 py-2.5 rounded-xl border transition-all hover:shadow-sm">
                        <input type="checkbox" name="enabled" defaultChecked={aiSettings?.enabled} className="rounded-md w-4 h-4 text-black focus:ring-black" />
                        <span className="text-xs font-bold uppercase text-gray-700 tracking-wider">Enable Assistant</span>
                    </label>

                    <button type="submit" disabled={isSaving} className="flex items-center gap-2 bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 font-bold transition-all shadow-xl shadow-black/10 active:scale-95 disabled:opacity-50 group">
                        <Save size={20} className="group-hover:scale-110 transition-transform" />
                        {isSaving ? 'Finalizing Sync...' : 'Commit Configuration'}
                    </button>
                </div>
            </div>

            {/* NAV TABS */}
            <div className="flex space-x-1 bg-gray-200/50 p-1.5 rounded-2xl w-fit border border-gray-200 shadow-inner">
                {['providers', 'agents', 'voice', 'widget'].map((tab) => (
                    <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab as any)}
                        className={`px-8 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === tab
                            ? 'bg-white shadow-md text-black scale-100 opacity-100'
                            : 'text-gray-500 hover:text-gray-800 hover:bg-white/50 opacity-70'
                            } capitalize`}
                    >
                        {tab === 'agents' ? 'Roster' : tab}
                    </button>
                ))}
            </div>

            {/* --- PROVIDERS TAB --- */}
            <div className={`space-y-8 ${activeTab === 'providers' ? 'block' : 'hidden'}`}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <div className="mb-8">
                        <h3 className="text-xl font-black text-gray-900 mb-2">Primary AI Provider</h3>
                        <p className="text-gray-500 leading-relaxed max-w-2xl">Persistent, deterministic routing for the MSME engine. Select the backbone LLM provider for all general automation queries.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Model Router</label>
                            <select
                                name="generalProvider"
                                defaultValue={aiSettings?.generalProvider || 'openai'}
                                className="w-full rounded-xl border-gray-200 shadow-sm border p-4 bg-gray-50 text-lg font-bold focus:ring-4 focus:ring-black/5 focus:border-black transition-all appearance-none cursor-pointer"
                            >
                                <option value="openai">OpenAI Official (Reliable)</option>
                                <option value="gemini">Google Gemini (Performance)</option>
                                <option value="openrouter">OpenRouter (Diversity)</option>
                                <option value="ollama">Ollama Local (Privacy)</option>
                                <option value="n8n">n8n Custom (Workflow)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">System Blueprint (Prompt)</label>
                            <textarea
                                name="systemPrompt"
                                rows={4}
                                defaultValue={aiSettings?.systemPrompt}
                                className="w-full rounded-xl border-gray-200 shadow-sm border p-4 text-sm font-medium focus:ring-4 focus:ring-black/5 focus:border-black transition-all bg-gray-50"
                                placeholder="Describe the personality and rules for the global assistant..."
                            />
                        </div>
                    </div>
                </div>

                {/* --- LOG RETENTION --- */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
                        <div>
                            <h3 className="text-xl font-black text-gray-900 mb-2">Data Retention Policy</h3>
                            <p className="text-gray-500 text-sm max-w-xl">Configure how long AI chat logs should be stored before auto-deletion.</p>
                        </div>
                        <div className="flex items-end gap-3">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Auto-Delete Older Than</label>
                                <select
                                    name="chatLogRetention"
                                    defaultValue={settings?.chatLogRetention || '30_days'}
                                    className="px-4 py-3 rounded-xl border-gray-200 bg-gray-50 text-sm font-bold border focus:ring-black focus:border-black cursor-pointer"
                                    onChange={(e) => {
                                        // Auto-submit or just state? Handled by handleSaveAll
                                    }}
                                >
                                    <option value="30_days">30 Days</option>
                                    <option value="6_months">6 Months</option>
                                    <option value="1_year">1 Year</option>
                                    <option value="forever">Never (Keep Forever)</option>
                                </select>
                            </div>
                            <button
                                type="button"
                                onClick={async (e) => {
                                    const btn = e.currentTarget;
                                    btn.innerText = 'Cleaning...';
                                    btn.disabled = true;
                                    try {
                                        const { cleanupChatLogs } = await import('@/app/actions/agent-actions');
                                        const res = await cleanupChatLogs();
                                        if (res.success) alert(res.message);
                                        else alert('Error: ' + res.error);
                                    } catch (err) {
                                        alert('Failed to cleanup');
                                    }
                                    btn.innerText = 'Run Cleanup Now';
                                    btn.disabled = false;
                                }}
                                className="px-5 py-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 font-bold text-xs uppercase tracking-widest transition-all"
                            >
                                Run Cleanup Now
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* OpenAI */}
                    <ProviderBlock id="openai" name="OpenAI" icon="⚡" isActive={aiSettings?.generalProvider === 'openai'}>
                        <ConfigField label="API Secret" name="openaiApiKey" type="password" placeholder={aiSettings?.hasOpenaiKey ? "••••••••••••••••" : "sk-..."} />
                        <ConfigField label="Base Gateway" name="openaiBaseUrl" defaultValue={aiSettings?.openaiBaseUrl} readOnly />
                        <div className="grid grid-cols-2 gap-4">
                            <ConfigField label="Model Version" name="model" defaultValue={aiSettings?.model} />
                            <ConfigField label="Entropy (Temp)" name="temperature" type="number" step="0.1" defaultValue={aiSettings?.temperature} />
                        </div>
                        <TestButton provider="openai" state={tests.openai} onTest={() => runIsolatedTest('openai')} />
                    </ProviderBlock>

                    {/* Gemini */}
                    <ProviderBlock id="gemini" name="Google Gemini" icon="🌌" isActive={aiSettings?.generalProvider === 'gemini'}>
                        <ConfigField label="Access Key" name="geminiApiKey" type="password" placeholder={aiSettings?.hasGeminiKey ? "••••••••••••••••" : "AIza..."} />
                        <ConfigField label="Native Gateway" name="geminiBaseUrl" defaultValue={aiSettings?.geminiBaseUrl} readOnly />
                        <ConfigField label="Production Model" name="geminiModel" defaultValue={aiSettings?.geminiModel} />
                        <TestButton provider="gemini" state={tests.gemini} onTest={() => runIsolatedTest('gemini')} />
                    </ProviderBlock>

                    {/* OpenRouter */}
                    <ProviderBlock id="openrouter" name="OpenRouter" icon="🔗" isActive={aiSettings?.generalProvider === 'openrouter'}>
                        <ConfigField label="Unified Key" name="openrouterApiKey" type="password" placeholder={aiSettings?.hasOpenrouterKey ? "••••••••••••••••" : "sk-or-..."} />
                        <ConfigField label="API Endpoint" name="openrouterBaseUrl" defaultValue={aiSettings?.openrouterBaseUrl} readOnly />
                        <ConfigField label="Model Alias" name="openrouterModel" defaultValue={aiSettings?.openrouterModel} />
                        <TestButton provider="openrouter" state={tests.openrouter} onTest={() => runIsolatedTest('openrouter')} />
                    </ProviderBlock>

                    {/* Ollama */}
                    <ProviderBlock id="ollama" name="Ollama Local" icon="🏠" isActive={aiSettings?.generalProvider === 'ollama'}>
                        <ConfigField label="Local Bridge" name="ollamaBaseUrl" defaultValue={aiSettings?.ollamaBaseUrl} />
                        <ConfigField label="Pulled Model" name="ollamaModel" defaultValue={aiSettings?.ollamaModel} />
                        <TestButton provider="ollama" state={tests.ollama} onTest={() => runIsolatedTest('ollama')} />
                    </ProviderBlock>

                    {/* n8n */}
                    <ProviderBlock id="n8n" name="n8n Webhook" icon="🤖" isActive={aiSettings?.generalProvider === 'n8n'}>
                        <ConfigField label="Workflow URL" name="n8nWebhookUrl" defaultValue={aiSettings?.n8nWebhookUrl} />
                        <ConfigField label="Bearer Secret" name="n8nAuthToken" type="password" placeholder={aiSettings?.hasN8nToken ? "••••••••••••••••" : "Optional secret"} />
                        <TestButton provider="n8n" state={tests.n8n} onTest={() => runIsolatedTest('n8n')} />
                    </ProviderBlock>
                </div>
            </div>

            {/* --- AGENTS TAB --- */}
            <div className={`space-y-8 ${activeTab === 'agents' ? 'block' : 'hidden'}`}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h3 className="text-xl font-black text-gray-900">Automation Personnel</h3>
                            <p className="text-sm text-gray-500 font-medium">The digital team visible to MSME visitors.</p>
                        </div>
                        <button type="button" onClick={handleAddAgent} className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 text-sm font-bold shadow-lg shadow-black/10 transition-all active:scale-95">
                            <Plus size={18} /> Deploy New Agent
                        </button>
                    </div>

                    <div className="space-y-6">
                        {agents.map((agent) => (
                            <div key={agent.id} className="border border-gray-100 rounded-2xl p-8 bg-gray-50/50 hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all relative group border-t-4 border-t-transparent hover:border-t-black">
                                <button type="button" onClick={() => handleDeleteAgent(agent.id)} className="absolute top-6 right-6 p-2.5 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                                    <Trash2 size={20} />
                                </button>
                                <div className="flex flex-col md:flex-row gap-10">
                                    <div className="w-32 flex-shrink-0">
                                        <ImageUpload
                                            name={`agent-avatar-${agent.id}`}
                                            defaultValue={agent.avatarUrl || ''}
                                            label="Agent ID Photo"
                                            onUrlChange={(url) => handleUpdateAgent(agent.id, 'avatarUrl', url)}
                                        />
                                    </div>
                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 block">Name</label>
                                            <input value={agent.name} onChange={(e) => handleUpdateAgent(agent.id, 'name', e.target.value)} className="w-full p-4 rounded-xl border-gray-200 bg-white font-bold" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 block">Designation</label>
                                            <input value={agent.role} onChange={(e) => handleUpdateAgent(agent.id, 'role', e.target.value)} className="w-full p-4 rounded-xl border-gray-200 bg-white font-bold" />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 block">Initialization Greeting</label>
                                            <textarea value={agent.welcomeMessage || ''} rows={2} onChange={(e) => handleUpdateAgent(agent.id, 'welcomeMessage', e.target.value)} className="w-full p-4 rounded-xl border-gray-200 bg-white text-sm font-medium" />
                                        </div>
                                        <div>
                                            <label className="flex items-center gap-3 cursor-pointer group/toggle">
                                                <input type="checkbox" checked={agent.isActive} onChange={(e) => handleUpdateAgent(agent.id, 'isActive', e.target.checked)} className="w-5 h-5 rounded-md text-black focus:ring-black" />
                                                <span className="text-sm font-bold text-gray-700 group-hover/toggle:text-black transition-colors">Active for MSME Rotation</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- VOICE TAB --- */}
            <div className={`space-y-8 ${activeTab === 'voice' ? 'block' : 'hidden'}`}>
                <ElevenLabsSettingsSection settings={elevenLabsSettings} />
            </div>

            {/* --- WIDGET TAB --- */}
            <div className={`space-y-8 ${activeTab === 'widget' ? 'block' : 'hidden'}`}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-10">
                        <div>
                            <h3 className="text-xl font-black text-gray-900 mb-1">MSME Edge Widget</h3>
                            <p className="text-sm text-gray-500 font-medium">Configure appearance and entry-mode for the floating interaction layer.</p>
                        </div>
                        <label className="flex items-center gap-3 cursor-pointer bg-black/5 px-6 py-3 rounded-2xl border transition-all hover:bg-black/10">
                            <input type="checkbox" name="widgetEnabled" defaultChecked={settings?.widgetEnabled} className="w-5 h-5 rounded-md text-black focus:ring-black border-2 border-black/20" />
                            <span className="font-black text-black text-xs uppercase tracking-widest">Active On Site</span>
                        </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Gateway Entry Point</label>
                                <select name="widgetDefaultMode" defaultValue={settings?.widgetDefaultMode || 'guide'} className="w-full p-4 rounded-xl border-gray-200 bg-gray-50 font-bold focus:ring-black focus:border-black appearance-none cursor-pointer">
                                    <option value="guide">Direct Site Intelligence (Knowledge Base)</option>
                                    <option value="general">MSME Assistant (LLM Reasoning)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Interaction Protocol</label>
                                <select name="widgetDefaultOutput" defaultValue={settings?.widgetDefaultOutput || 'chat'} className="w-full p-4 rounded-xl border-gray-200 bg-gray-50 font-bold focus:ring-black focus:border-black appearance-none cursor-pointer">
                                    <option value="chat">Textual Stream Only</option>
                                    <option value="voice">Vocal frequency Only</option>
                                    <option value="both">Hybrid Stream (Chat + Voice)</option>
                                </select>
                            </div>
                            <label className="flex items-center gap-3 text-sm font-bold text-gray-700 cursor-pointer pt-4 border-t border-gray-50">
                                <input type="checkbox" name="widgetAgentRotationEnabled" defaultChecked={settings?.widgetAgentRotationEnabled} className="w-5 h-5 rounded-md text-black focus:ring-black" />
                                Procedural Personnel Rotation (Round Robin)
                            </label>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Global Welcome Override</label>
                            <textarea name="widgetWelcomeMessage" rows={6} defaultValue={settings?.widgetWelcomeMessage || ''} placeholder="Leave empty to inherit personnel-specific greeting..." className="w-full p-4 rounded-xl border-gray-200 bg-gray-50 text-sm font-medium focus:ring-black" />
                        </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-gray-100">
                        <h4 className="text-sm font-black text-gray-900 mb-2">Knowledge Base Sync</h4>
                        <p className="text-xs text-gray-500 mb-4">If you have added new pages or changed content, sync the data so the agent knows about it.</p>
                        <button
                            type="button"
                            onClick={handleSyncData}
                            disabled={isSaving}
                            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-bold text-xs uppercase tracking-widest transition-all"
                        >
                            <RefreshCw size={16} className={isSaving ? 'animate-spin' : ''} />
                            {isSaving ? 'Syncing...' : 'Sync Site Data Now'}
                        </button>
                    </div>
                </div>
            </div>
        </form>
    )
}

/** 
 * UI HELPER COMPONENTS
 */

function ProviderBlock({ id, name, icon, children, isActive }: { id: string; name: string; icon: any; children: any; isActive: boolean }) {
    return (
        <div className={`bg-white p-8 rounded-3xl shadow-sm border transition-all duration-300 ${isActive ? 'ring-2 ring-black border-transparent shadow-xl' : 'border-gray-100 hover:border-gray-300 shadow-sm opacity-60 hover:opacity-100'}`}>
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center shadow-lg shadow-black/10">
                        {icon}
                    </div>
                    <div>
                        <h4 className="font-black text-gray-900 tracking-tight">{name}</h4>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-0.5">{id} Instance</p>
                    </div>
                </div>
                {isActive && (
                    <div className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest animate-pulse">
                        Active Node
                    </div>
                )}
            </div>
            {children}
        </div>
    )
}

function ConfigField({ label, name, type = "text", defaultValue, readOnly, step, placeholder }: { label: string; name: string; type?: string; defaultValue?: any; readOnly?: boolean; step?: string; placeholder?: string }) {
    return (
        <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">{label}</label>
            <input
                name={name}
                type={type}
                step={step}
                defaultValue={defaultValue}
                readOnly={readOnly}
                placeholder={placeholder}
                className={`w-full p-4 rounded-xl text-sm font-bold border-2 transition-all ${readOnly ? 'bg-gray-100 border-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-50 border-gray-50 focus:bg-white focus:border-black focus:ring-0'}`}
            />
        </div>
    )
}

function TestButton({ provider, state, onTest }: { provider: string; state?: any; onTest: () => void }) {
    const isLoading = state?.loading
    return (
        <div className="pt-2">
            <button
                type="button"
                onClick={onTest}
                disabled={isLoading}
                className={`w-full py-4 rounded-xl text-xs font-black uppercase tracking-widest shadow-sm transition-all flex items-center justify-center gap-3 ${state?.success === true ? 'bg-emerald-500 text-white hover:bg-emerald-600' : state?.success === false ? 'bg-rose-500 text-white hover:bg-rose-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : state?.success === true ? <CheckCircle2 size={16} /> : state?.success === false ? <XCircle size={16} /> : null}
                {isLoading ? 'Scanning Connection...' : state?.success === true ? 'Verified!' : state?.success === false ? 'Failed Retry' : `Isolated Test: ${provider}`}
            </button>
            {state?.error && (
                <div className="mt-3 p-4 bg-rose-50 text-rose-700 text-[11px] font-bold rounded-xl border border-rose-100 animate-in slide-in-from-top-2">
                    {state.error}
                </div>
            )}
            {state?.message && !state?.error && (
                <div className="mt-3 p-4 bg-emerald-50 text-emerald-700 text-[11px] font-bold rounded-xl border border-emerald-100 animate-in slide-in-from-top-2">
                    {state.message}
                </div>
            )}
        </div>
    )
}
