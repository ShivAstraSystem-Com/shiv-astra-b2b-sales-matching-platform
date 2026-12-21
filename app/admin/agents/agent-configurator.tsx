'use client'

import React, { useState } from 'react'
import { updateAgentSettings } from '@/app/actions'
import { N8nForm } from './n8n-form'
import { ElevenLabsForm } from './elevenlabs-form'
import { useFormStatus } from 'react-dom'

function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <button
            type="submit"
            disabled={pending}
            className="fixed bottom-8 right-8 bg-[var(--matte-blue)] text-white px-8 py-4 rounded-full shadow-sm hover:bg-[var(--matte-blue-hover)] transition-all font-bold text-lg disabled:opacity-50 z-50 flex items-center gap-2"
        >
            {pending ? 'Saving...' : 'Save Configuration'}
        </button>
    )
}

export function AgentConfigurator({ initialSettings }: { initialSettings: any }) {
    const [activeAgent, setActiveAgent] = useState(initialSettings?.activeAgent || 'NONE')

    const handleAction = async (formData: FormData) => {
        await updateAgentSettings(formData)
    }

    return (
        <form action={handleAction} className="relative pb-24 animate-in fade-in duration-500">
            {/* Top Level Toggle */}
            <div className="bg-white p-8 rounded-xl shadow-lg mb-8 border border-gray-200">
                <h2 className="text-2xl font-bold mb-6 text-slate-800">Select Active Agent</h2>
                <div className="flex flex-col md:flex-row gap-4">
                    <label className={`flex-1 p-6 rounded-lg border-2 cursor-pointer transition-all ${activeAgent === 'NONE' ? 'border-gray-500 bg-gray-50 ring-2 ring-gray-200' : 'border-gray-200 hover:border-gray-300'}`}>
                        <input
                            type="radio"
                            name="activeAgent"
                            value="NONE"
                            checked={activeAgent === 'NONE'}
                            onChange={() => setActiveAgent('NONE')}
                            className="mr-3"
                        />
                        <span className="font-bold text-gray-700">No Agent</span>
                        <p className="text-sm text-gray-500 mt-2">Chat widget disabled completely.</p>
                    </label>

                    <label className={`flex-1 p-6 rounded-lg border-2 cursor-pointer transition-all ${activeAgent === 'N8N' ? 'border-[var(--matte-green)] bg-[var(--matte-green)]/10 ring-2 ring-[var(--matte-green)]/20' : 'border-gray-200 hover:border-[var(--matte-green)]/30'}`}>
                        <input
                            type="radio"
                            name="activeAgent"
                            value="N8N"
                            checked={activeAgent === 'N8N'}
                            onChange={() => setActiveAgent('N8N')}
                            className="mr-3 text-[var(--matte-green)] focus:ring-[var(--matte-green)]"
                        />
                        <span className="font-bold text-[var(--matte-green)]">n8n Chat Agent</span>
                        <p className="text-sm text-gray-500 mt-2">Custom webhook-based chat with avatar rotation.</p>
                    </label>

                    <label className={`flex-1 p-6 rounded-lg border-2 cursor-pointer transition-all ${activeAgent === 'ELEVENLABS' ? 'border-purple-600 bg-purple-50 ring-2 ring-purple-200' : 'border-gray-200 hover:border-purple-200'}`}>
                        <input
                            type="radio"
                            name="activeAgent"
                            value="ELEVENLABS"
                            checked={activeAgent === 'ELEVENLABS'}
                            onChange={() => setActiveAgent('ELEVENLABS')}
                            className="mr-3 text-purple-700 focus:ring-purple-600"
                        />
                        <span className="font-bold text-purple-800">ElevenLabs Voice</span>
                        <p className="text-sm text-gray-500 mt-2">Interactive voice & text AI agent.</p>
                    </label>
                </div>
            </div>

            {/* Conditional Forms */}
            {activeAgent === 'N8N' && <N8nForm settings={initialSettings} />}

            {activeAgent === 'ELEVENLABS' && <ElevenLabsForm settings={initialSettings} />}

            {/* Standalone Page Section */}
            <div className="bg-white p-6 rounded-lg shadow-lg mb-8 border border-[var(--matte-blue)]/20 mt-8">
                <h2 className="text-xl font-bold mb-4 text-[var(--matte-blue)] border-b border-[var(--matte-blue)]/10 pb-2">Standalone Agent Page</h2>
                <div className="flex items-center justify-between">
                    <div>
                        <span className="block font-medium text-gray-900">Enable /agent Page</span>
                        <span className="block text-sm text-gray-500">Creates a dedicated route where <strong>BOTH</strong> n8n and ElevenLabs agents are active simultaneously.</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" name="standalonePageEnabled" defaultChecked={initialSettings?.standalonePageEnabled} className="sr-only peer" />
                        <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[var(--matte-blue)]/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[var(--matte-blue)]"></div>
                    </label>
                </div>
            </div>

            {/* Save Button */}
            <SubmitButton />
        </form>
    )
}
