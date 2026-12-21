
'use client'

import React, { useEffect, useState } from 'react'
import { getNotificationSettings, updateNotificationSettings } from '@/app/actions/notification-actions'
import { Save, AlertTriangle, Check, Mail, MessageSquare, Info } from 'lucide-react'

// Hardcoded for UI, needs to match backend service
const EVENT_DEFINITIONS = [
    { key: 'new_lead', label: 'New Lead Submission', desc: 'When a new lead is captured via landing page forms.', defaultSubject: 'New Lead: {name}' },
    { key: 'contact_form', label: 'Contact Form Submission', desc: 'When someone submits the main contact form.', defaultSubject: 'New Contact from {name}' },
    { key: 'payment_success', label: 'Payment Received', desc: 'When a payment is successfully processed.', defaultSubject: 'Payment Received: {amount}' },
]

// ... imports
import { testEmailAlert } from '@/app/actions/notification-test-actions'

export function NotificationConfig() {
    const [settings, setSettings] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
    const [testLoading, setTestLoading] = useState<string | null>(null)

    useEffect(() => {
        loadSettings()
    }, [])

    const loadSettings = async () => {
        const data = await getNotificationSettings()
        // Ensure default structure
        if (!data.eventsConfig) data.eventsConfig = {}
        const events = data.eventsConfig as any

        EVENT_DEFINITIONS.forEach(def => {
            if (!events[def.key]) events[def.key] = { enabled: true, template: '' }
        })

        setSettings(data)
        setLoading(false)
    }

    const handleSave = async () => {
        setSaving(true)
        setMessage(null)
        try {
            const res = await updateNotificationSettings(settings)
            if (res.success) {
                setMessage({ type: 'success', text: 'Settings saved successfully' })
            } else {
                setMessage({ type: 'error', text: 'Failed to save settings' })
            }
        } catch (e) {
            setMessage({ type: 'error', text: 'An unexpected error occurred' })
        } finally {
            setSaving(false)
        }
    }

    const updateEventConfig = (eventKey: string, field: string, value: any) => {
        setSettings((prev: any) => ({
            ...prev,
            eventsConfig: {
                ...prev.eventsConfig,
                [eventKey]: {
                    ...prev.eventsConfig[eventKey],
                    [field]: value
                }
            }
        }))
    }

    const handleTest = async (channel: 'email') => {
        setTestLoading(channel)
        setMessage(null)
        try {
            let res;
            if (channel === 'email') res = await testEmailAlert(settings.emailRecipients?.split(',')[0])

            if (res?.success) {
                setMessage({ type: 'success', text: `${channel.charAt(0).toUpperCase() + channel.slice(1)} test sent successfully!` })
            } else {
                setMessage({ type: 'error', text: `Test failed: ${res?.error}` })
            }
        } catch (e: any) {
            setMessage({ type: 'error', text: 'Test failed: ' + e.message })
        } finally {
            setTestLoading(null)
        }
    }

    if (loading) return <div className="p-10 text-center text-gray-500">Loading settings...</div>

    return (
        <div className="p-6 max-w-4xl">
            {/* Status Message */}
            {message && (
                <div className={`mb-6 p-4 rounded-lg flex items-center gap-2 ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {message.type === 'success' ? <Check size={20} /> : <AlertTriangle size={20} />}
                    {message.text}
                </div>
            )}

    // ... render return
            {/* Global Channels */}
            <section className="mb-10">
                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Mail size={20} className="text-blue-600" />
                    Delivery Channels
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {/* Email Card */}
                    <div className="border rounded-xl p-6 bg-slate-50 flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-semibold text-slate-900">Email Alerts</h3>
                                    <p className="text-sm text-slate-500">Send notifications via SMTP</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        checked={settings.emailEnabled}
                                        onChange={(e) => setSettings({ ...settings, emailEnabled: e.target.checked })}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                </label>
                            </div>
                            {settings.emailEnabled && (
                                <div className="animate-in fade-in slide-in-from-top-2">
                                    <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Recipients (comma separated)</label>
                                    <input
                                        type="text"
                                        className="w-full text-sm border-slate-300 rounded-md p-2"
                                        placeholder="admin@example.com, sales@example.com"
                                        value={settings.emailRecipients || ''}
                                        onChange={(e) => setSettings({ ...settings, emailRecipients: e.target.value })}
                                    />
                                </div>
                            )}
                        </div>
                        <div className="mt-4 pt-4 border-t">
                            <button
                                onClick={() => handleTest('email')}
                                disabled={!!testLoading || !settings.emailEnabled}
                                className="text-xs bg-white border border-slate-300 px-3 py-1.5 rounded hover:bg-slate-100 w-full disabled:opacity-50"
                            >
                                {testLoading === 'email' ? 'Sending...' : 'Send Test Email'}
                            </button>
                        </div>
                    </div>

                    {/* Telegram Card Removed */}
                    {/* WhatsApp Card Removed */}
                </div>
            </section>

            {/* Event Rules */}
            <section>
                <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <MessageSquare size={20} className="text-purple-600" />
                    Event Rules & Templates
                </h2>
                <div className="space-y-6">
                    {EVENT_DEFINITIONS.map(def => {
                        const config = (settings.eventsConfig as any)[def.key] || { enabled: false, template: '' }

                        return (
                            <div key={def.key} className="border border-slate-200 rounded-lg overflow-hidden">
                                <div className="bg-slate-50 p-4 flex items-center justify-between">
                                    <div>
                                        <h3 className="font-medium text-slate-900">{def.label}</h3>
                                        <p className="text-xs text-slate-500">{def.desc}</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={config.enabled}
                                            onChange={(e) => updateEventConfig(def.key, 'enabled', e.target.checked)}
                                        />
                                        <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
                                    </label>
                                </div>

                                {config.enabled && (
                                    <div className="p-4 border-t bg-white">
                                        <div className="mb-4">
                                            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Email Subject</label>
                                            <input
                                                type="text"
                                                className="w-full text-sm border-slate-300 rounded-md p-2 font-medium"
                                                value={config.subject !== undefined ? config.subject : ''}
                                                onChange={(e) => updateEventConfig(def.key, 'subject', e.target.value)}
                                                placeholder={def.defaultSubject || 'Enter subject line...'}
                                            />
                                        </div>

                                        <label className="block text-xs font-semibold uppercase text-slate-600 mb-2">Message Template</label>
                                        <div className="mb-2 text-xs text-slate-400">
                                            Variables: <code className="bg-slate-100 px-1 rounded">{'{name}'}</code> <code className="bg-slate-100 px-1 rounded">{'{email}'}</code> <code className="bg-slate-100 px-1 rounded">{'{phone}'}</code>
                                        </div>
                                        <textarea
                                            className="w-full text-sm border-slate-300 rounded-md p-3 min-h-[100px] font-mono"
                                            value={config.template || ''}
                                            onChange={(e) => updateEventConfig(def.key, 'template', e.target.value)}
                                            placeholder="Default template will be used if empty."
                                        />
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </section>

            <div className="mt-8 pt-6 border-t flex justify-end">
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                    <Save size={18} />
                    {saving ? 'Saving...' : 'Save Configuration'}
                </button>
            </div>
        </div >
    )
}
