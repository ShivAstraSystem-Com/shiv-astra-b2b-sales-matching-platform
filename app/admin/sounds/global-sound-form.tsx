'use client'

import React, { useState } from 'react'
import { updateGlobalSoundSettings } from '@/app/actions'
import { Check } from 'lucide-react'

export function GlobalSoundForm({ settings }: { settings: any }) {
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')

    const handleSubmit = async (formData: FormData) => {
        setSaveStatus('saving')
        try {
            await updateGlobalSoundSettings(formData)
            setSaveStatus('success')
            setTimeout(() => setSaveStatus('idle'), 2000)
        } catch (error) {
            console.error(error)
            setSaveStatus('error')
            setTimeout(() => setSaveStatus('idle'), 3000)
        }
    }

    return (
        <form key={settings?.iconPosition + '-' + settings?.enabled} action={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>🔊</span> Global Sound Settings
            </h2>

            <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Enable Toggle */}
                <div className="flex items-center gap-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" name="enabled" defaultChecked={settings?.enabled} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-900">Enable Page Sounds (Master Switch)</span>
                    </label>
                </div>

                {/* Position */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sound Icon Position</label>
                    <select name="iconPosition" defaultValue={settings?.iconPosition || 'bottom-right'} className="block w-full rounded-md border-gray-300 shadow-sm border p-2 text-sm">
                        <option value="bottom-right">Bottom Right</option>
                        <option value="bottom-left">Bottom Left</option>
                        <option value="top-right">Top Right</option>
                    </select>
                </div>

                <div className="flex-1 text-right">
                    <button
                        type="submit"
                        disabled={saveStatus === 'saving'}
                        className={`px-4 py-2 rounded-md transition-colors text-sm font-medium flex items-center gap-2 ml-auto
                            ${saveStatus === 'success' ? 'bg-green-600 text-white hover:bg-green-700' :
                                saveStatus === 'error' ? 'bg-red-600 text-white hover:bg-red-700' :
                                    'bg-blue-600 text-white hover:bg-blue-700'}
                        `}
                    >
                        {saveStatus === 'saving' && <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                        {saveStatus === 'success' && <Check size={16} />}

                        {saveStatus === 'saving' ? 'Saving...' :
                            saveStatus === 'success' ? 'Settings Saved!' :
                                saveStatus === 'error' ? 'Failed' :
                                    'Save Global Settings'}
                    </button>
                </div>
            </div>

            <p className="text-sm text-gray-500 mt-4 bg-gray-50 p-3 rounded">
                ℹ️ <strong>Note:</strong> If disabled here, no sound will play on any page. Browser autoplay policies always apply (sound starts after first user click).
            </p>
        </form>
    )
}
