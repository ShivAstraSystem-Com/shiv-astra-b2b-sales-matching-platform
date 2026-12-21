'use client'

import React, { useEffect, useState } from 'react'
import { getIntegrationSettings, updateIntegrationSettings, sendTestEmail } from '@/app/actions/integration-actions'
import { getGlobalSettings } from '@/app/actions'
import { IntegrationsSettingsForm } from '../settings/integrations-settings-form'
import { Save, Mail, MessageCircle, AlertCircle, CheckCircle, ExternalLink, RefreshCw } from 'lucide-react'
import { ConfigNav } from '../config-nav'

export const dynamic = 'force-dynamic'

function Card({ children, className = '' }: { children: React.ReactNode, className?: string }) {
    return <div className={`bg-card text-card-foreground rounded-xl border border-border shadow-sm ${className}`}>{children}</div>
}

function SectionHeader({ title, description, icon: Icon }: any) {
    return (
        <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-accent text-accent-foreground rounded-lg">
                <Icon size={24} />
            </div>
            <div>
                <h2 className="text-xl font-bold text-foreground">{title}</h2>
                <p className="text-sm text-muted-foreground">{description}</p>
            </div>
        </div>
    )
}

export default function IntegrationsPage() {
    const [globalSettings, setGlobalSettings] = useState<any>(null)
    const [settings, setSettings] = useState<any>({
        smtpHost: '', smtpPort: 587, smtpUser: '', smtpPassword: '', smtpSecure: true, fromName: 'ShivAstra', fromEmail: '',
        waDefaultNumber: '+910000000000', waMessageTemplate: '', waOpenInNewTab: true, waUrlFormat: 'wa.me'
    })
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [testEmail, setTestEmail] = useState('')
    const [testStatus, setTestStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
    const [testMessage, setTestMessage] = useState('')

    async function loadSettings() {
        setLoading(true)
        const [res, globalRes] = await Promise.all([
            getIntegrationSettings(),
            getGlobalSettings()
        ])
        if (res.success && res.settings) {
            setSettings(res.settings)
        }
        if (globalRes) {
            setGlobalSettings(globalRes)
        }
        setLoading(false)
    }

    useEffect(() => {
        loadSettings()
    }, [])

    const handleSave = async () => {
        setSaving(true)
        const res = await updateIntegrationSettings(settings)
        if (res.success) {
            alert('Settings saved successfully!')
            // Reload to ensure masked password state is correct if needed, though we can just keep state
        } else {
            alert('Failed to save settings.')
        }
        setSaving(false)
    }

    const handleSendTest = async () => {
        if (!testEmail) return
        setTestStatus('sending')
        setTestMessage('')
        const res = await sendTestEmail(testEmail)
        if (res.success) {
            setTestStatus('success')
            setTestMessage(`Email sent! ID: ${res.messageId}`)
        } else {
            setTestStatus('error')
            setTestMessage(res.error || 'Failed to send')
        }
    }

    if (loading) return <div className="p-12 text-center text-slate-500">Loading integrations...</div>

    return (
        <div className="p-8 pb-0 max-w-5xl mx-auto space-y-8 animated-in fade-in slide-in-from-bottom-4 duration-500">
            <ConfigNav />
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Integrations</h1>
                    <p className="text-muted-foreground mt-1">Manage external connections and messaging services.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 font-bold rounded-xl transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:shadow-none"
                >
                    <Save size={18} /> {saving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">

                {/* SMTP Settings */}
                <Card className="p-8">
                    <SectionHeader
                        title="SMTP Email"
                        description="Configure outbound email server for notifications and auto-replies."
                        icon={Mail}
                    />

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium mb-1.5 block text-foreground">Host</label>
                                <input
                                    className="w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={settings.smtpHost || ''}
                                    onChange={e => setSettings({ ...settings, smtpHost: e.target.value })}
                                    placeholder="smtp.gmail.com"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-1.5 block text-foreground">Port</label>
                                <input
                                    className="w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    type="number"
                                    value={settings.smtpPort || ''}
                                    onChange={e => setSettings({ ...settings, smtpPort: e.target.value })}
                                    placeholder="587"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium mb-1.5 block text-foreground">Username</label>
                                <input
                                    className="w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={settings.smtpUser || ''}
                                    onChange={e => setSettings({ ...settings, smtpUser: e.target.value })}
                                    placeholder="user@example.com"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-1.5 block text-foreground">Password</label>
                                <input
                                    className="w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    type="password"
                                    value={settings.smtpPassword || ''}
                                    onChange={e => setSettings({ ...settings, smtpPassword: e.target.value })}
                                    placeholder="********"
                                />
                                <p className="text-[10px] text-muted-foreground mt-1">Leave as ******** to keep existing.</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 pt-2">
                            <input type="checkbox" id="secure" checked={settings.smtpSecure} onChange={e => setSettings({ ...settings, smtpSecure: e.target.checked })} className="rounded border-input text-primary focus:ring-primary" />
                            <label htmlFor="secure" className="text-sm font-medium text-foreground cursor-pointer">Use Secure Connection (SSL/TLS)</label>
                        </div>

                        <hr className="border-border my-4" />

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium mb-1.5 block text-foreground">From Name</label>
                                <input
                                    className="w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={settings.fromName || ''}
                                    onChange={e => setSettings({ ...settings, fromName: e.target.value })}
                                    placeholder="ShivAstra Support"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-1.5 block text-foreground">From Email</label>
                                <input
                                    className="w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={settings.fromEmail || ''}
                                    onChange={e => setSettings({ ...settings, fromEmail: e.target.value })}
                                    placeholder="support@example.test"
                                />
                            </div>
                        </div>

                        {/* Test Email Section */}
                        <div className="bg-muted/50 border border-border/50 p-4 rounded-xl mt-6">
                            <h4 className="font-bold text-sm mb-3 flex items-center gap-2 text-foreground"><RefreshCw size={14} /> Test Connection</h4>
                            <div className="flex gap-2">
                                <input
                                    className="flex-1 w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    placeholder="Enter your email"
                                    value={testEmail}
                                    onChange={e => setTestEmail(e.target.value)}
                                />
                                <button
                                    onClick={handleSendTest}
                                    disabled={testStatus === 'sending'}
                                    className="px-4 py-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 font-bold rounded-lg transition-colors text-sm"
                                >
                                    {testStatus === 'sending' ? '...' : 'Send'}
                                </button>
                            </div>
                            {testMessage && (
                                <div className={`text-xs font-bold mt-2 flex items-center gap-1 ${testStatus === 'success' ? 'text-[var(--matte-green)]' : 'text-red-500'}`}>
                                    {testStatus === 'success' ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                                    {testMessage}
                                </div>
                            )}
                        </div>
                    </div>
                </Card>

                {/* WhatsApp Settings */}
                <Card className="p-8 h-fit">
                    <SectionHeader
                        title="WhatsApp Routing"
                        description="Configure how WhatsApp buttons and links behave globally."
                        icon={MessageCircle}
                    />

                    <div className="space-y-6">
                        <div>
                            <label className="text-sm font-medium mb-1.5 block text-foreground">Default Number</label>
                            <input
                                className="w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={settings.waDefaultNumber || ''}
                                onChange={e => setSettings({ ...settings, waDefaultNumber: e.target.value })}
                                placeholder="+91..."
                            />
                            <p className="text-xs text-muted-foreground mt-1">Global fallback for all WhatsApp buttons.</p>
                        </div>

                        <div>
                            <label className="text-sm font-medium mb-1.5 block text-foreground">Default Message Template</label>
                            <textarea
                                rows={3}
                                className="w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={settings.waMessageTemplate || ''}
                                onChange={e => setSettings({ ...settings, waMessageTemplate: e.target.value })}
                                placeholder="Hi, I'm interested in..."
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium mb-1.5 block text-foreground">URL Format</label>
                            <select
                                className="w-full p-3 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={settings.waUrlFormat || 'wa.me'}
                                onChange={e => setSettings({ ...settings, waUrlFormat: e.target.value })}
                            >
                                <option value="wa.me">wa.me (Short)</option>
                                <option value="api.whatsapp.com">api.whatsapp.com (Legacy)</option>
                                <option value="web">web.whatsapp.com (Desktop Force)</option>
                            </select>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl border border-border">
                            <div
                                className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${settings.waOpenInNewTab ? 'bg-[var(--matte-green)]' : 'bg-muted-foreground/30'}`}
                                onClick={() => setSettings({ ...settings, waOpenInNewTab: !settings.waOpenInNewTab })}
                            >
                                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${settings.waOpenInNewTab ? 'translate-x-6' : ''}`} />
                            </div>
                            <span className="font-medium text-sm text-foreground">Open in New Tab</span>
                        </div>

                        <div className="bg-accent/20 p-4 rounded-xl text-xs text-accent-foreground flex gap-2 border border-accent/20">
                            <ExternalLink size={16} className="shrink-0" />
                            <p>
                                Note: Changing these settings will update the global `ROUTES.WHATSAPP` behavior if integrated properly.
                                Frontend buttons currently point to static routes effectively managed here.
                            </p>
                        </div>
                    </div>
                </Card>

                {/* General & Automation Settings */}
                <div className="md:col-span-2 space-y-8">
                    <section className="bg-white p-8 rounded-xl shadow-sm border border-border space-y-6">
                        <div className="flex items-center justify-between mb-4 border-b pb-4">
                            <h2 className="text-2xl font-bold text-gray-900">Integrations (Google Maps, n8n, Spam)</h2>
                            <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold uppercase tracking-wider">Advanced</span>
                        </div>
                        {globalSettings && (
                            <IntegrationsSettingsForm settings={globalSettings} integrationSettings={settings} />
                        )}
                    </section>
                </div>

            </div>
        </div>
    )
}
