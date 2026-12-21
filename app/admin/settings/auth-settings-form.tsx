'use client'

import { updateAuthSettings } from '@/app/actions/settings-actions'
import { Save, Lock, Link, Sliders, CheckCircle, AlertCircle } from 'lucide-react'
import { useState, useActionState } from 'react'

interface AuthSettings {
    supabaseUrl: string | null
    supabaseAnonKey: string | null
    magicLinkEnabled: boolean
    magicLinkRedirectUrl: string | null
    loginHeading: string | null
    loginSubheading: string | null
    loginButtonText: string | null
    sessionDurationDays: number
    allowedDomains: string | null
}

const initialState = {
    success: false,
    error: ''
}

export function AuthSettingsForm({ settings }: { settings: AuthSettings }) {
    const [magicLinkEnabled, setMagicLinkEnabled] = useState(settings.magicLinkEnabled)
    const [state, formAction, isPending] = useActionState(updateAuthSettings, initialState)

    return (
        <form action={formAction} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
            <div className="flex items-center gap-2 border-b pb-4 mb-4">
                <Lock className="text-gray-500" />
                <h2 className="text-xl font-semibold text-gray-900">Auth Settings (Supabase)</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Supabase Connection */}
                <div className="space-y-4 md:col-span-2">
                    <h3 className="font-medium text-gray-700 flex items-center gap-2">
                        <Link size={16} /> Connection Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Supabase Project URL</label>
                            <input
                                name="supabaseUrl"
                                defaultValue={settings.supabaseUrl || ''}
                                placeholder="https://your-project.supabase.co"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Supabase Anon Key</label>
                            <input
                                name="supabaseAnonKey"
                                type="password"
                                defaultValue={settings.supabaseAnonKey || ''}
                                placeholder="public-anon-key..."
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500 font-mono text-sm"
                            />
                        </div>
                    </div>
                </div>

                {/* Magic Link Config */}
                <div className="space-y-4 md:col-span-2 border-t pt-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-medium text-gray-700 flex items-center gap-2">
                            <Sliders size={16} /> Login Configuration
                        </h3>
                        <div className="flex items-center gap-2">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="magicLinkEnabled"
                                    className="sr-only peer"
                                    checked={magicLinkEnabled}
                                    onChange={(e) => setMagicLinkEnabled(e.target.checked)}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[var(--matte-blue)]/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--matte-blue)]"></div>
                                <span className="ml-3 text-sm font-medium text-gray-900">Enable Magic Link Login</span>
                            </label>
                        </div>
                    </div>

                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-opacity duration-300 ${!magicLinkEnabled ? 'opacity-50 pointer-events-none' : ''}`}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Redirect URL</label>
                            <input
                                name="magicLinkRedirectUrl"
                                defaultValue={settings.magicLinkRedirectUrl || ''}
                                placeholder="http://localhost:3000/auth/callback"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500"
                            />
                            <p className="text-xs text-gray-500 mt-1">Where users are sent after clicking the email link.</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Allowed Domains (Optional)</label>
                            <input
                                name="allowedDomains"
                                defaultValue={settings.allowedDomains || ''}
                                placeholder="example.com, company.com"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500"
                            />
                            <p className="text-xs text-gray-500 mt-1">Comma separated list of allowed email domains.</p>
                        </div>
                    </div>
                </div>

                {/* Login Page UI */}
                <div className="md:col-span-2 border-t pt-4">
                    <h3 className="font-medium text-gray-700 mb-4">Login Page Appearance</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Heading</label>
                            <input
                                name="loginHeading"
                                defaultValue={settings.loginHeading || ''}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Subheading</label>
                            <input
                                name="loginSubheading"
                                defaultValue={settings.loginSubheading || ''}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
                            <input
                                name="loginButtonText"
                                defaultValue={settings.loginButtonText || ''}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-4 border-t items-center gap-4">
                {state?.success && (
                    <span className="text-sm text-[var(--matte-green)] flex items-center gap-1 animate-in fade-in slide-in-from-left-2">
                        <CheckCircle size={16} /> Saved!
                    </span>
                )}
                <button
                    type="submit"
                    disabled={isPending}
                    className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-md hover:bg-slate-800 transition-colors disabled:opacity-50"
                >
                    <Save size={18} />
                    {isPending ? 'Saving...' : 'Save Auth Settings'}
                </button>
            </div>
        </form>
    )
}
