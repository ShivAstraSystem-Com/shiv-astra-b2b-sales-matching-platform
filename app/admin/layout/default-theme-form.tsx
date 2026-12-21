'use client'

import { updateThemeSettings } from '@/app/actions/settings-actions'
import { useState, useActionState } from 'react'

interface ThemeSettings {
    defaultTheme: string
}

const initialState = {
    success: false,
    error: ''
}

export function DefaultThemeForm({ settings }: { settings: ThemeSettings }) {
    const [defaultTheme, setDefaultTheme] = useState(settings?.defaultTheme || 'light')
    const [state, formAction, isPending] = useActionState(updateThemeSettings, initialState)

    return (
        <form action={formAction} className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-medium text-gray-900">Default Website Theme</h3>
                    <p className="text-sm text-gray-500">Choose the initial theme for new visitors (Light or Dark).</p>
                </div>

                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <label className={`cursor-pointer px-4 py-2 rounded-md transition-colors ${defaultTheme === 'light' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}>
                        <input type="radio" name="defaultTheme" value="light" checked={defaultTheme === 'light'} onChange={() => setDefaultTheme('light')} className="hidden" />
                        Light
                    </label>
                    <label className={`cursor-pointer px-4 py-2 rounded-md transition-colors ${defaultTheme === 'dark' ? 'bg-slate-800 shadow text-white' : 'text-gray-500'}`}>
                        <input type="radio" name="defaultTheme" value="dark" checked={defaultTheme === 'dark'} onChange={() => setDefaultTheme('dark')} className="hidden" />
                        Dark
                    </label>
                </div>
            </div>

            <div className="flex justify-end pt-4 border-t">
                <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-medium transition-colors shadow-sm disabled:opacity-50" disabled={isPending}>
                    {isPending ? 'Saving...' : 'Save Default Theme'}
                </button>
            </div>

            {
                state?.success && (
                    <div className="p-3 bg-green-50 text-green-700 rounded border border-green-200 text-sm mt-4">
                        ✅ Default theme updated successfully!
                    </div>
                )
            }
            {
                state?.error && (
                    <div className="p-3 bg-red-50 text-red-700 rounded border border-red-200 text-sm mt-4">
                        ❌ {state.error}
                    </div>
                )
            }
        </form>
    )
}
