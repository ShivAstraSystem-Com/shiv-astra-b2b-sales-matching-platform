'use client'

import { MapPin, Key, CheckCircle, AlertCircle, Zap, Webhook, Shield } from 'lucide-react'
import { useActionState, useState, useEffect } from 'react'
import { updateGlobalSettings, updateN8nSettings, updateTurnstileSettings } from '@/app/actions/settings-actions'

interface IntegrationsSettingsFormProps {
    settings: any
    integrationSettings?: any
}

const initialState = {
    success: false,
    error: ''
}

export function IntegrationsSettingsForm({ settings, integrationSettings = {} }: IntegrationsSettingsFormProps) {
    const [globalState, globalAction, isGlobalPending] = useActionState(updateGlobalSettings, initialState)
    const [n8nState, n8nAction, isN8nPending] = useActionState(updateN8nSettings, initialState)
    const [turnstileState, turnstileAction, isTurnstilePending] = useActionState(updateTurnstileSettings, initialState)
    const [isTurnstileEnabled, setIsTurnstileEnabled] = useState(integrationSettings.turnstileEnabled || false)

    // Sync when props reload
    useEffect(() => {
        if (integrationSettings.turnstileEnabled !== undefined) {
            setIsTurnstileEnabled(integrationSettings.turnstileEnabled)
        }
    }, [integrationSettings.turnstileEnabled])

    return (
        <div className="space-y-8">
            {/* Google Maps (Global Settings) */}
            <form action={globalAction} className="space-y-6">
                <input type="hidden" name="siteName" value={settings.siteName || ''} />
                <input type="hidden" name="siteIconUrl" value={settings.siteIconUrl || ''} />
                <input type="hidden" name="contactEmail" value={settings.contactEmail || ''} />
                <input type="hidden" name="contactPhone" value={settings.contactPhone || ''} />
                <input type="hidden" name="address" value={settings.address || ''} />
                <input type="hidden" name="logoUrl" value={settings.logoUrl || ''} />
                <input type="hidden" name="brandFontFamily" value={settings.brandFontFamily || ''} />

                <div className="grid grid-cols-1 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-900 mb-1 flex items-center gap-2">
                            <Key size={16} /> Google Places API Key
                        </label>
                        <input
                            type="password"
                            name="googlePlacesApiKey"
                            defaultValue={settings.googlePlacesApiKey || ''}
                            className="block w-full rounded-md border-gray-300 shadow-sm border p-2 font-mono text-sm"
                            placeholder="AIzaSy..."
                        />
                        <p className="text-xs text-gray-500 mt-1">Required for fetching reviews. Kept secure. Leave as ******** to keep existing.</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-900 mb-1 flex items-center gap-2">
                            <MapPin size={16} /> Google Place ID
                        </label>
                        <input
                            name="googlePlaceId"
                            defaultValue={settings.googlePlaceId || ''}
                            className="block w-full rounded-md border-gray-300 shadow-sm border p-2 font-mono text-sm"
                            placeholder="ChIJ..."
                        />
                        <p className="text-xs text-gray-500 mt-1">Found in Google Maps URL or Place Finder.</p>
                    </div>
                </div>

                <div className="pt-2 flex items-center gap-4 border-b pb-6">
                    <button
                        type="submit"
                        disabled={isGlobalPending}
                        className="bg-slate-800 text-white px-4 py-2 rounded hover:bg-slate-900 font-medium disabled:opacity-50 text-sm flex items-center gap-2"
                    >
                        {isGlobalPending ? 'Saving Maps...' : 'Save Maps Config'}
                    </button>

                    {globalState?.success && (
                        <span className="text-sm text-green-600 flex items-center gap-1 animate-in fade-in">
                            <CheckCircle size={16} /> Saved!
                        </span>
                    )}
                </div>
            </form>

            {/* n8n Integration Block */}
            <form action={n8nAction} className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                        <Zap size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">n8n Automation</h3>
                        <p className="text-sm text-gray-500">Connect your workflows for leads, payments, and alerts.</p>
                    </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">
                    {/* Master Toggle */}
                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                name="n8nEnabled"
                                defaultChecked={integrationSettings.n8nEnabled}
                                className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500"
                            />
                            <span className="font-medium text-gray-900">Enable n8n Integration</span>
                        </label>

                        {/* Mode Toggle */}
                        <div className="flex items-center bg-white border border-gray-300 rounded-lg p-1">
                            <label className={`px-3 py-1 text-xs font-bold rounded-md cursor-pointer transition-colors ${integrationSettings.n8nMode === 'TEST' ? 'bg-yellow-100 text-yellow-800' : 'text-gray-500 hover:bg-gray-50'}`}>
                                <input type="radio" name="n8nMode" value="TEST" defaultChecked={integrationSettings.n8nMode === 'TEST'} className="sr-only" />
                                TEST MODE
                            </label>
                            <label className={`px-3 py-1 text-xs font-bold rounded-md cursor-pointer transition-colors ${(!integrationSettings.n8nMode || integrationSettings.n8nMode === 'PRODUCTION') ? 'bg-green-100 text-green-800' : 'text-gray-500 hover:bg-gray-50'}`}>
                                <input type="radio" name="n8nMode" value="PRODUCTION" defaultChecked={!integrationSettings.n8nMode || integrationSettings.n8nMode === 'PRODUCTION'} className="sr-only" />
                                PRODUCTION
                            </label>
                        </div>
                    </div>

                    {/* Test URL (Visible always for clarity) */}
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                        <label className="block text-xs font-bold text-yellow-800 uppercase tracking-wider mb-1">
                            Test Webhook URL (For Test Mode)
                        </label>
                        <input
                            name="n8nTestWebhookUrl"
                            defaultValue={integrationSettings.n8nTestWebhookUrl || ''}
                            placeholder="https://n8n.yourdomain.com/webhook-test/..."
                            className="block w-full rounded-md border-yellow-300 border p-2 text-sm font-mono text-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
                        />
                        <p className="text-[10px] text-yellow-700 mt-1">
                            Used when Mode is set to <strong>TEST</strong>.
                        </p>
                    </div>

                    {/* Base & Secret */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Default Production Webhook URL (Fallback)</label>
                            <div className="relative">
                                <Webhook size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    name="n8nBaseWebhookUrl"
                                    defaultValue={integrationSettings.n8nBaseWebhookUrl || ''}
                                    placeholder="https://n8n.yourdomain.com/webhook/..."
                                    className="block w-full pl-10 rounded-md border-gray-300 border p-2 text-sm font-mono"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                                <Shield size={12} /> Secret Token
                            </label>
                            <input
                                type="password"
                                name="n8nSecretToken"
                                defaultValue={integrationSettings.n8nSecretToken || ''}
                                placeholder="Header: X-N8N-SECRET"
                                className="block w-full rounded-md border-gray-300 border p-2 text-sm font-mono"
                            />
                            <p className="text-[10px] text-gray-500 mt-1">Leave as ******** to keep existing.</p>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Alert Recipients</label>
                            <input
                                name="n8nRecipients"
                                defaultValue={integrationSettings.n8nRecipients || ''}
                                placeholder="email@example.com, +91..."
                                className="block w-full rounded-md border-gray-300 border p-2 text-sm"
                            />
                        </div>
                    </div>

                    {/* Specific Module URLs */}
                    <div className="space-y-3 pt-2">
                        <div className="text-xs font-bold text-gray-900 border-b pb-1">Module Specific Production URLs (Optional)</div>
                        <div className="grid grid-cols-1 gap-3">
                            <div>
                                <label className="text-xs text-gray-500 font-medium">Lead Webhook URL</label>
                                <input name="n8nWebhookLeadUrl" defaultValue={integrationSettings.n8nWebhookLeadUrl || ''} className="block w-full rounded border-gray-200 text-xs p-1.5 font-mono" placeholder="Overrides default for Leads" />
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 font-medium">Form Submission URL</label>
                                <input name="n8nWebhookFormUrl" defaultValue={integrationSettings.n8nWebhookFormUrl || ''} className="block w-full rounded border-gray-200 text-xs p-1.5 font-mono" placeholder="Overrides default for Forms" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs text-gray-500 font-medium">Payment URL</label>
                                    <input name="n8nWebhookPaymentUrl" defaultValue={integrationSettings.n8nWebhookPaymentUrl || ''} className="block w-full rounded border-gray-200 text-xs p-1.5 font-mono" />
                                </div>
                                <div>
                                    <label className="text-xs text-gray-500 font-medium">Alerts URL</label>
                                    <input name="n8nWebhookAlertUrl" defaultValue={integrationSettings.n8nWebhookAlertUrl || ''} className="block w-full rounded border-gray-200 text-xs p-1.5 font-mono" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs text-gray-500 font-medium">Report URL</label>
                                    <input name="n8nWebhookReportUrl" defaultValue={integrationSettings.n8nWebhookReportUrl || ''} className="block w-full rounded border-gray-200 text-xs p-1.5 font-mono" />
                                </div>
                                <div>
                                    <label className="text-xs text-gray-500 font-medium">Analytics URL</label>
                                    <input name="n8nWebhookAnalyticsUrl" defaultValue={integrationSettings.n8nWebhookAnalyticsUrl || ''} className="block w-full rounded border-gray-200 text-xs p-1.5 font-mono" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Toggles */}
                    <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
                        <label className="flex items-center gap-2 p-2 rounded hover:bg-slate-100 cursor-pointer">
                            <input type="checkbox" name="sendLeadsToN8n" defaultChecked={integrationSettings.sendLeadsToN8n} className="rounded text-orange-600" />
                            <span className="text-sm text-gray-700">Send New Leads & Forms</span>
                        </label>
                        <label className="flex items-center gap-2 p-2 rounded hover:bg-slate-100 cursor-pointer">
                            <input type="checkbox" name="sendPaymentsToN8n" defaultChecked={integrationSettings.sendPaymentsToN8n} className="rounded text-orange-600" />
                            <span className="text-sm text-gray-700">Send Successful Payments</span>
                        </label>
                        <label className="flex items-center gap-2 p-2 rounded hover:bg-slate-100 cursor-pointer">
                            <input type="checkbox" name="sendSystemAlertsToN8n" defaultChecked={integrationSettings.sendSystemAlertsToN8n} className="rounded text-orange-600" />
                            <span className="text-sm text-gray-700">Send Critical System Alerts</span>
                        </label>
                        <label className="flex items-center gap-2 p-2 rounded hover:bg-slate-100 cursor-pointer">
                            <input type="checkbox" name="weeklyAnalyticsReportEnabled" defaultChecked={integrationSettings.weeklyAnalyticsReportEnabled} className="rounded text-orange-600" />
                            <span className="text-sm text-gray-700">Enable Weekly Analytics Report</span>
                        </label>
                    </div>

                    <div className="pt-2 flex items-center gap-4">
                        <button
                            type="submit"
                            disabled={isN8nPending}
                            className="bg-orange-600 text-white px-6 py-2.5 rounded hover:bg-orange-700 font-medium disabled:opacity-50 flex items-center gap-2"
                        >
                            {isN8nPending ? 'Connecting...' : 'Save n8n Settings'}
                        </button>

                        {n8nState?.success && (
                            <span className="text-sm text-green-600 flex items-center gap-1 animate-in fade-in">
                                <CheckCircle size={16} /> Saved!
                            </span>
                        )}
                        {n8nState?.error && (
                            <span className="text-sm text-red-600 flex items-center gap-1 animate-in fade-in">
                                <AlertCircle size={16} /> {String(n8nState.error)}
                            </span>
                        )}
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-200">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Test Connection</h4>
                    <div className="flex flex-wrap gap-3">
                        <TestButton label="Send Test Lead" action={testLead} />
                        <TestButton label="Send Test Payment" action={testPayment} />
                        <TestButton label="Send Test Alert" action={testAlert} />
                        <TestButton label="Send Test Report" action={testReport} />
                    </div>
                </div>
            </form>


            {/* Spam Protection Block (Turnstile) - Separate Form */}
            <form action={turnstileAction} className="space-y-6">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                            <Shield size={20} />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">Spam Protection</h3>
                            <p className="text-sm text-gray-500">Cloudflare Turnstile Config</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                name="turnstileEnabled"
                                checked={isTurnstileEnabled}
                                onChange={e => setIsTurnstileEnabled(e.target.checked)}
                                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                            />
                            <span className="font-medium text-gray-900">Enable Turnstile</span>
                        </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Site Key</label>
                            <input
                                name="turnstileSiteKey"
                                defaultValue={integrationSettings.turnstileSiteKey || ''}
                                placeholder="0x4AAAA..."
                                className="block w-full rounded-md border-gray-300 border p-2 text-sm font-mono"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Secret Key</label>
                            <input
                                type="password"
                                name="turnstileSecretKey"
                                defaultValue={integrationSettings.turnstileSecretKey || ''}
                                placeholder="0x4AAAA..."
                                className="block w-full rounded-md border-gray-300 border p-2 text-sm font-mono"
                            />
                            <p className="text-[10px] text-gray-500 mt-1">Leave as ******** to keep existing.</p>
                        </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-4">
                        <button
                            type="submit"
                            disabled={isTurnstilePending}
                            className="bg-slate-900 text-white px-6 py-2.5 rounded hover:bg-slate-800 font-medium disabled:opacity-50 flex items-center gap-2"
                        >
                            {isTurnstilePending ? 'Saving...' : 'Save Spam Protection'}
                        </button>

                        <div className="flex items-center gap-2">
                            {turnstileState?.success && (
                                <span className="text-sm text-green-600 flex items-center gap-1 animate-in fade-in">
                                    <CheckCircle size={16} /> Saved!
                                </span>
                            )}
                            {turnstileState?.error && (
                                <span className="text-sm text-red-600 flex items-center gap-1 animate-in fade-in">
                                    <AlertCircle size={16} /> {String(turnstileState.error)}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Verification Test */}
                    <div className="pt-4 border-t border-slate-200 mt-2">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-500 uppercase">Verification:</span>
                            <TestButton label="Test Turnstile Config" action={testTurnstileConfig} />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}

import { testN8nLead, testN8nPayment, testN8nAlert, testN8nReport } from '@/app/actions/n8n-test-actions'

// Messaging tests removed
import { testTurnstileConfig } from '@/app/actions/spam-test-actions'

function TestButton({ label, action }: { label: string, action: () => Promise<any> }) {
    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'skipped'>('idle')
    const [msg, setMsg] = useState('')

    const onClick = async (e: React.MouseEvent) => {
        e.preventDefault()
        setLoading(true)
        setMsg('')
        try {
            const res = await action()
            if (res.skipped) {
                setStatus('skipped')
                setMsg(res.reason || 'Skipped (Check Toggles)')
            } else if (res.success) {
                setStatus('success')
                setMsg('Sent!')
            } else {
                setStatus('error')
                setMsg(res.error || 'Failed')
            }
        } catch (err) {
            setStatus('error')
            setMsg('Error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <button
            onClick={onClick}
            disabled={loading}
            className={`px-3 py-1.5 text-xs font-medium rounded border flex items-center gap-2 transition-colors
                ${status === 'success' ? 'bg-green-50 border-green-200 text-green-700' :
                    status === 'error' ? 'bg-red-50 border-red-200 text-red-700' :
                        status === 'skipped' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' :
                            'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
        >
            {label}
            {loading && <span className="animate-spin">⏳</span>}
            {!loading && status === 'success' && <CheckCircle size={12} />}
            {!loading && status === 'error' && <AlertCircle size={12} />}
            {msg && <span className="opacity-75">({msg})</span>}
        </button>
    )
}

// Client-side wrappers for logic
async function testLead() { return await testN8nLead() }
async function testPayment() { return await testN8nPayment() }
async function testAlert() { return await testN8nAlert() }
async function testReport() { return await testN8nReport() }
// async function testTelegram() { return await testTelegramIntegration() }
// async function testWhatsApp() { return await testWhatsAppIntegration() }
