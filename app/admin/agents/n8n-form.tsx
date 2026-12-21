'use client'

import React, { useState } from 'react'
import { Plus, Trash2, Video } from 'lucide-react'

interface N8nFormProps {
    settings: any
}

export function N8nForm({ settings }: N8nFormProps) {
    const [agents, setAgents] = useState<any[]>(settings.n8nAgents || [])
    const [pageCtas, setPageCtas] = useState<any[]>(settings.n8nPageCtas || [])

    // Agents Management
    const addAgent = () => {
        setAgents([...agents, { name: '', gender: 'female', imageUrl: '', role: '' }])
    }
    const removeAgent = (index: number) => {
        setAgents(agents.filter((_, i) => i !== index))
    }
    const updateAgent = (index: number, field: string, value: string) => {
        const newAgents = [...agents]
        newAgents[index][field] = value
        setAgents(newAgents)
    }

    // CTA Management
    const addCta = () => {
        setPageCtas([...pageCtas, { page: 'home', label: 'Chat with us', type: 'button', enabled: true }])
    }
    const removeCta = (index: number) => {
        setPageCtas(pageCtas.filter((_, i) => i !== index))
    }
    const updateCta = (index: number, field: string, value: any) => {
        const newCtas = [...pageCtas]
        newCtas[index][field] = value
        setPageCtas(newCtas)
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Hidden JSON inputs for form submission */}
            <input type="hidden" name="n8nAgents" value={JSON.stringify(agents)} />
            <input type="hidden" name="n8nPageCtas" value={JSON.stringify(pageCtas)} />

            {/* Connection Settings */}
            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-l-green-500">
                <h3 className="text-lg font-bold mb-4">1. Connection Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Webhook URL</label>
                        <input
                            name="n8nWebhookUrl"
                            defaultValue={settings.n8nWebhookUrl || ''}
                            placeholder="https://n8n.mydomain.com/webhook/..."
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"
                        />
                    </div>
                    <div>
                        <input
                            name="n8nApiToken"
                            type="password"
                            defaultValue={settings.n8nApiToken || ''}
                            placeholder="Secret token if webhook is secured"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"
                        />
                        <p className="text-[10px] text-gray-500 mt-1">Leave as ******** to keep existing.</p>
                    </div>
                </div>
            </div>

            {/* Agent Avatars */}
            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-l-green-500">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">2. Agent Avatars</h3>
                    <button type="button" onClick={addAgent} className="text-sm bg-green-50 text-green-600 px-3 py-1 rounded hover:bg-green-100 flex items-center">
                        <Plus size={16} className="mr-1" /> Add Agent
                    </button>
                </div>

                <div className="mb-4">
                    <label className="flex items-center space-x-2 text-sm text-gray-700">
                        <input type="checkbox" name="n8nShuffle" defaultChecked={settings.n8nShuffle !== false} />
                        <span>Enable random shuffle per new visit</span>
                    </label>
                </div>

                <div className="space-y-4">
                    {agents.map((agent, index) => (
                        <div key={index} className="flex gap-4 items-start p-4 bg-gray-50 rounded border">
                            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                                <input
                                    placeholder="Name (e.g. Aarav)"
                                    value={agent.name}
                                    onChange={(e) => updateAgent(index, 'name', e.target.value)}
                                    className="rounded border p-2 text-sm"
                                />
                                <select
                                    value={agent.gender}
                                    onChange={(e) => updateAgent(index, 'gender', e.target.value)}
                                    className="rounded border p-2 text-sm"
                                >
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                                <input
                                    placeholder="Image URL"
                                    value={agent.imageUrl}
                                    onChange={(e) => updateAgent(index, 'imageUrl', e.target.value)}
                                    className="rounded border p-2 text-sm"
                                />
                                <input
                                    placeholder="Role (Optional)"
                                    value={agent.role}
                                    onChange={(e) => updateAgent(index, 'role', e.target.value)}
                                    className="rounded border p-2 text-sm"
                                />
                            </div>
                            <button type="button" onClick={() => removeAgent(index)} className="text-red-500 hover:bg-red-50 p-2 rounded">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {agents.length === 0 && <p className="text-sm text-gray-500 italic">No agents added. Add at least one.</p>}
                </div>
            </div>

            {/* Widget Display */}
            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-l-green-500">
                <h3 className="text-lg font-bold mb-4">3. Display Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                            <input type="checkbox" name="n8nGlobalBubble" defaultChecked={settings.n8nGlobalBubble !== false} />
                            <span>Show Global Chat Bubble</span>
                        </label>
                        <select
                            name="n8nBubblePosition"
                            defaultValue={settings.n8nBubblePosition || 'bottom-right'}
                            className="block w-full rounded-md border-gray-300 shadow-sm border p-2 text-sm"
                        >
                            <option value="bottom-right">Bottom Right</option>
                            <option value="bottom-left">Bottom Left</option>
                        </select>
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Bubble Label</label>
                        <input
                            name="n8nBubbleLabel"
                            defaultValue={settings.n8nBubbleLabel || 'Chat with ShivAstra'}
                            className="block w-full rounded-md border-gray-300 shadow-sm border p-2"
                        />
                    </div>
                </div>

                {/* Page CTAs */}
                <div className="mt-8 border-t pt-6">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-md font-semibold text-gray-800">Page Specific CTAs</h4>
                        <button type="button" onClick={addCta} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded hover:bg-gray-200">
                            + Add CTA Rule
                        </button>
                    </div>
                    <div className="space-y-2">
                        {pageCtas.map((cta, index) => (
                            <div key={index} className="flex gap-2 items-center p-2 bg-gray-50 rounded text-sm">
                                <select
                                    value={cta.page}
                                    onChange={(e) => updateCta(index, 'page', e.target.value)}
                                    className="border rounded p-1"
                                >
                                    <option value="home">Home</option>
                                    <option value="services">Services</option>
                                    <option value="about">About</option>
                                    <option value="contact">Contact</option>
                                    <option value="custom">Custom Slug</option>
                                </select>
                                <input
                                    value={cta.label}
                                    onChange={(e) => updateCta(index, 'label', e.target.value)}
                                    placeholder="Button Label"
                                    className="border rounded p-1 flex-1"
                                />
                                <select
                                    value={cta.type}
                                    onChange={(e) => updateCta(index, 'type', e.target.value)}
                                    className="border rounded p-1"
                                >
                                    <option value="button">Button</option>
                                    <option value="link">Link</option>
                                    <option value="pill">Floating Pill</option>
                                </select>
                                <label className="flex items-center space-x-1">
                                    <input
                                        type="checkbox"
                                        checked={cta.enabled}
                                        onChange={(e) => updateCta(index, 'enabled', e.target.checked)}
                                    />
                                    <span className="text-xs">On</span>
                                </label>
                                <button type="button" onClick={() => removeCta(index)} className="text-red-500 hover:text-red-700">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        ))}
                        {pageCtas.length === 0 && <p className="text-xs text-gray-500">No specific CTA rules defined.</p>}
                    </div>
                </div>
            </div>
        </div>
    )
}
