'use client'

import React from 'react'

interface ElevenLabsFormProps {
    settings: any
}

export function ElevenLabsForm({ settings }: ElevenLabsFormProps) {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Credentials */}
            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-l-purple-600">
                <h3 className="text-lg font-bold mb-4">1. Agent Configuration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Agent ID</label>
                        <input
                            name="elevenLabsAgentId"
                            defaultValue={settings.elevenLabsAgentId || ''}
                            placeholder="e.g. 21m00Tcm4TlvDq8ikRAT"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"
                        />
                        <p className="text-xs text-gray-500 mt-1">Found in your ElevenLabs Agent Dashboard.</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">API Key (Secure)</label>
                        <input
                            name="elevenLabsApiKey"
                            type="password"
                            defaultValue={settings.elevenLabsApiKey || ''}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"
                        />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Widget Embed Script</label>
                        <textarea
                            name="elevenLabsScript"
                            rows={4}
                            defaultValue={settings.elevenLabsScript || ''}
                            placeholder={`<elevenlabs-convai agent-id="...">\n</elevenlabs-convai>`}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 font-mono text-xs"
                        />
                        <p className="text-xs text-gray-500 mt-1">Paste the full widget snippet provided by ElevenLabs.</p>
                    </div>
                </div>
            </div>

            {/* Behavior Settings */}
            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-l-purple-600">
                <h3 className="text-lg font-bold mb-4">2. Widget Behavior</h3>
                <div className="space-y-4">
                    <label className="flex items-center space-x-3 p-3 border rounded bg-gray-50 hover:bg-purple-50 transition-colors">
                        <input type="checkbox" name="elevenLabsStartVoice" defaultChecked={settings.elevenLabsStartVoice} className="h-5 w-5 text-purple-600" />
                        <div>
                            <span className="block font-medium text-gray-900">Start with voice open</span>
                            <span className="block text-sm text-gray-500">Automatically enter voice mode when widget is opened.</span>
                        </div>
                    </label>

                    <label className="flex items-center space-x-3 p-3 border rounded bg-gray-50 hover:bg-purple-50 transition-colors">
                        <input type="checkbox" name="elevenLabsAllowText" defaultChecked={settings.elevenLabsAllowText !== false} className="h-5 w-5 text-purple-600" />
                        <div>
                            <span className="block font-medium text-gray-900">Allow text chat</span>
                            <span className="block text-sm text-gray-500">Let users type messages in addition to speaking.</span>
                        </div>
                    </label>

                    <label className="flex items-center space-x-3 p-3 border rounded bg-gray-50 hover:bg-purple-50 transition-colors">
                        <input type="checkbox" name="elevenLabsAutoOpen" defaultChecked={settings.elevenLabsAutoOpen} className="h-5 w-5 text-purple-600" />
                        <div>
                            <span className="block font-medium text-gray-900">Auto-open on page load</span>
                            <span className="block text-sm text-gray-500">Widget pops open automatically once per session.</span>
                        </div>
                    </label>
                </div>
            </div>
        </div>
    )
}
