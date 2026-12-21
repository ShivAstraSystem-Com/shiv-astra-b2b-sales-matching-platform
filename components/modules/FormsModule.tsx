'use client'

import React, { useEffect, useState } from 'react'
import { getForms, getFormSubmissions, deleteSubmission, bulkDeleteSubmissions, updateFormSettings, FormStat } from '@/app/actions/form-actions'
import { Trash2, Download, Settings, RefreshCw } from 'lucide-react'

export const dynamic = 'force-dynamic'

// Basic Card Component
function Card({ children, className = '' }: { children: React.ReactNode, className?: string }) {
    return <div className={`bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm ${className}`}>{children}</div>
}

export function FormsModule() {
    const [forms, setForms] = useState<FormStat[]>([])
    const [selectedForm, setSelectedForm] = useState<string | null>(null)
    const [submissions, setSubmissions] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [loadingSubs, setLoadingSubs] = useState(false)
    const [selectedSubmissions, setSelectedSubmissions] = useState<string[]>([])

    // Settings Modal State
    const [showSettings, setShowSettings] = useState(false)
    const [currentSettings, setCurrentSettings] = useState<any>(null)

    const handleSelectForm = async (formId: string) => {
        setSelectedForm(formId)
        setLoadingSubs(true)
        const res = await getFormSubmissions(formId)
        if (res.success) {
            setSubmissions(res.submissions || [])
        }
        setLoadingSubs(false)
        setSelectedSubmissions([])
    }

    const loadForms = async () => {
        setLoading(true)
        const res = await getForms()
        if (res.success && res.forms) {
            setForms(res.forms)
            // Select first form by default if none selected
            if (!selectedForm && res.forms.length > 0) {
                // Determine if we should select first? Logic says yes if none selected.
                // But if we are refreshing, maybe keep current? 
                // The original code passed no arg to loadForms, but checked !selectedForm inside.
                // handleSelectForm is now defined above.
                if (!selectedForm) {
                    handleSelectForm(res.forms[0].id)
                }
            }
        }
        setLoading(false)
    }

    useEffect(() => {
        loadForms()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])



    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this submission?')) return
        await deleteSubmission(id)
        if (selectedForm) handleSelectForm(selectedForm) // Refresh
    }

    const handleBulkDelete = async () => {
        if (!confirm(`Using Bulk Delete! Are you sure you want to delete ${selectedSubmissions.length} items?`)) return
        await bulkDeleteSubmissions(selectedSubmissions)
        if (selectedForm) handleSelectForm(selectedForm)
    }

    const handleExport = () => {
        // Simple client-side CSV export
        const headers = ['ID', 'Name', 'Email', 'Phone', 'Date', 'Message']
        const rows = submissions.map(s => [
            s.id,
            s.name || '-',
            s.email || '-',
            s.phone || '-',
            new Date(s.createdAt).toLocaleDateString(),
            `"${(s.description || '').replace(/"/g, '""')}"`
        ])

        const csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n"
            + rows.map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `submissions_${selectedForm}_${new Date().toISOString()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // Toggle Selection
    const toggleSelect = (id: string) => {
        if (selectedSubmissions.includes(id)) {
            setSelectedSubmissions(selectedSubmissions.filter(s => s !== id))
        } else {
            setSelectedSubmissions([...selectedSubmissions, id])
        }
    }

    const toggleSelectAll = () => {
        if (selectedSubmissions.length === submissions.length) {
            setSelectedSubmissions([])
        } else {
            setSelectedSubmissions(submissions.map(s => s.id))
        }
    }

    // Settings
    const openSettings = () => {
        const form = forms.find(f => f.id === selectedForm)
        if (form) {
            setCurrentSettings({ ...form.settings, name: form.name })
            setShowSettings(true)
        }
    }

    const saveSettings = async () => {
        if (!selectedForm || !currentSettings) return
        await updateFormSettings(selectedForm, currentSettings)
        setShowSettings(false)
        loadForms() // Refresh settings in list
    }

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8 text-slate-900 dark:text-slate-100">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Forms Manager</h1>
                    <p className="text-slate-500">Manage all your contact and lead forms in one place.</p>
                </div>
                <button onClick={loadForms} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 transition-colors">
                    <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                </button>
            </div>

            <div className="grid grid-cols-12 gap-8">

                {/* Sidebar List */}
                <div className="col-span-12 md:col-span-3 space-y-6">
                    {['Contact Forms', 'Lead Forms'].map(group => {
                        const groupForms = forms.filter(f => f.group === group)
                        if (groupForms.length === 0) return null
                        return (
                            <div key={group}>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{group}</h3>
                                <div className="space-y-2">
                                    {groupForms.map(form => (
                                        <button
                                            key={form.id}
                                            onClick={() => handleSelectForm(form.id)}
                                            className={`w-full text-left p-4 rounded-xl border transition-all ${selectedForm === form.id
                                                ? 'bg-[var(--matte-blue)] border-[var(--matte-blue)] text-white shadow-sm'
                                                : 'bg-white border-slate-200 text-slate-600 hover:border-[var(--matte-blue)]/50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                                                }`}
                                        >
                                            <div className="font-bold mb-1">{form.name}</div>
                                            <div className={`flex justify-between items-center text-xs ${selectedForm === form.id ? 'text-blue-100' : 'opacity-70'}`}>
                                                <span>{form.submissionCount} submissions</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Main Content */}
                <div className="col-span-12 md:col-span-9">
                    {selectedForm ? (
                        <Card className="min-h-[600px] flex flex-col">
                            {/* Toolbar */}
                            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50 rounded-t-xl">
                                <h3 className="font-bold text-lg">Submissions</h3>
                                <div className="flex gap-2">
                                    {selectedSubmissions.length > 0 && (
                                        <button onClick={handleBulkDelete} className="flex items-center gap-2 px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-bold">
                                            <Trash2 size={16} /> Delete ({selectedSubmissions.length})
                                        </button>
                                    )}
                                    <button onClick={handleExport} className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-bold dark:bg-slate-800 dark:border-slate-700 dark:text-white">
                                        <Download size={16} /> Export CSV
                                    </button>
                                    <button onClick={openSettings} className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-bold dark:bg-slate-800 dark:border-slate-700 dark:text-white">
                                        <Settings size={16} /> Settings
                                    </button>
                                </div>
                            </div>

                            {/* Table */}
                            <div className="flex-1 overflow-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs uppercase font-bold sticky top-0">
                                        <tr>
                                            <th className="p-4 w-10">
                                                <input type="checkbox" checked={selectedSubmissions.length === submissions.length && submissions.length > 0} onChange={toggleSelectAll} />
                                            </th>
                                            <th className="p-4">Name</th>
                                            <th className="p-4">Contact</th>
                                            <th className="p-4">Date</th>
                                            <th className="p-4">Message / Details</th>
                                            <th className="p-4 w-20">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                        {loadingSubs ? (
                                            <tr>
                                                <td colSpan={6} className="p-12 text-center text-slate-400">Loading submissions...</td>
                                            </tr>
                                        ) : submissions.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="p-12 text-center text-slate-400">No submissions found.</td>
                                            </tr>
                                        ) : (
                                            submissions.map(sub => (
                                                <tr key={sub.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                                    <td className="p-4">
                                                        <input type="checkbox" checked={selectedSubmissions.includes(sub.id)} onChange={() => toggleSelect(sub.id)} />
                                                    </td>
                                                    <td className="p-4 font-medium text-slate-900 dark:text-white">
                                                        {sub.name || 'Unknown'}
                                                    </td>
                                                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                                                        <div className="flex flex-col">
                                                            <span>{sub.email}</span>
                                                            <span className="text-xs opacity-70">{sub.phone}</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-sm text-slate-500">
                                                        {new Date(sub.createdAt).toLocaleDateString()}
                                                    </td>
                                                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs truncate">
                                                        {sub.description}
                                                    </td>
                                                    <td className="p-4">
                                                        <button onClick={() => handleDelete(sub.id)} className="text-red-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20">
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    ) : (
                        <div className="h-[600px] flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-400">
                            Select a form to view submissions
                        </div>
                    )}
                </div>
            </div>

            {/* Settings Modal */}
            {showSettings && currentSettings && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 w-full max-w-6xl space-y-6 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold">Form Settings: {currentSettings.name}</h2>

                        <div className="space-y-4">
                            {/* Spam Protection */}
                            {/* Spam Protection Removed - Controlled by Integrations Page */}
                            {/* Auto Reply */}
                            <div className="space-y-4 p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="font-bold">Auto Reply</div>
                                        <p className="text-xs text-slate-500">Send an automated email receipt.</p>
                                    </div>
                                    <div className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${currentSettings.autoReply ? 'bg-[var(--matte-blue)]' : 'bg-slate-300'}`} onClick={() => setCurrentSettings({ ...currentSettings, autoReply: !currentSettings.autoReply })}>
                                        <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${currentSettings.autoReply ? 'translate-x-6' : ''}`} />
                                    </div>
                                </div>

                                {currentSettings.autoReply && (
                                    <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-2">
                                        <div>
                                            <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Subject Line</label>
                                            <input
                                                value={currentSettings.replySubject || ''}
                                                onChange={e => setCurrentSettings({ ...currentSettings, replySubject: e.target.value })}
                                                className="w-full bg-slate-100 dark:bg-slate-950 px-3 py-2 rounded-lg border-none focus:ring-2 focus:ring-[var(--matte-blue)] text-slate-900 dark:text-white placeholder:text-slate-400"
                                                placeholder="Thanks for contacting us!"
                                            />
                                        </div>

                                        {/* Template Mode Selection */}
                                        <div className="flex items-center gap-4">
                                            <label className="text-xs font-bold uppercase text-slate-500">Email Format:</label>
                                            <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-lg">
                                                {['TEXT', 'HTML', 'BOTH'].map(mode => (
                                                    <button
                                                        key={mode}
                                                        onClick={() => setCurrentSettings({ ...currentSettings, replyMode: mode })}
                                                        className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${(currentSettings.replyMode || 'TEXT') === mode
                                                            ? 'bg-white dark:bg-slate-800 text-[var(--matte-blue)] shadow-sm'
                                                            : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                                                            }`}
                                                    >
                                                        {mode}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* TEXT Body */}
                                        {['TEXT', 'BOTH'].includes(currentSettings.replyMode || 'TEXT') && (
                                            <div>
                                                <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Plain Text Body</label>
                                                <textarea
                                                    value={currentSettings.replyBody || ''}
                                                    onChange={e => setCurrentSettings({ ...currentSettings, replyBody: e.target.value })}
                                                    className="w-full bg-slate-100 dark:bg-slate-950 px-3 py-2 rounded-lg border-none focus:ring-2 focus:ring-[var(--matte-blue)] text-slate-900 dark:text-white placeholder:text-slate-400 font-mono text-xs"
                                                    rows={4}
                                                    placeholder="Hello {{name}}, we received your message..."
                                                />
                                            </div>
                                        )}

                                        {/* HTML Body */}
                                        {['HTML', 'BOTH'].includes(currentSettings.replyMode || 'TEXT') && (
                                            <div>
                                                <div className="flex justify-between items-end mb-1">
                                                    <label className="text-xs font-bold uppercase text-slate-500 block">HTML Body</label>
                                                    <span className="text-[10px] text-slate-400">Use inline CSS for best results.</span>
                                                </div>
                                                <textarea
                                                    value={currentSettings.replyBodyHtml || ''}
                                                    onChange={e => setCurrentSettings({ ...currentSettings, replyBodyHtml: e.target.value })}
                                                    className="w-full bg-slate-100 dark:bg-slate-950 px-3 py-2 rounded-lg border-none focus:ring-2 focus:ring-[var(--matte-blue)] text-slate-900 dark:text-white placeholder:text-slate-400 font-mono text-xs"
                                                    rows={8}
                                                    placeholder="<h1>Hello {{name}}</h1><p>Thank you...</p>"
                                                />
                                                <div className="mt-2 flex justify-end">
                                                    <button
                                                        onClick={() => {
                                                            const win = window.open('', '_blank');
                                                            if (win) {
                                                                win.document.write(currentSettings.replyBodyHtml || '');
                                                                win.document.close();
                                                            }
                                                        }}
                                                        className="text-[10px] font-bold text-[var(--matte-blue)] hover:text-[var(--matte-blue-hover)] uppercase"
                                                    >
                                                        Preview HTML
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {/* Help Text */}
                                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
                                            <p className="text-[10px] font-bold text-[var(--matte-blue)] dark:text-[var(--matte-blue)]/80 mb-1 uppercase">Available Variables</p>
                                            <p className="text-[10px] text-[var(--matte-blue)] dark:text-[var(--matte-blue)]/60 font-mono leading-relaxed">
                                                {`{{name}}, {{email}}, {{phone}}, {{message}}, {{source}}, {{companyName}}, {{websiteUrl}}`}
                                            </p>
                                        </div>

                                        {/* Test Button */}
                                        <div className="pt-2 flex gap-2 border-t border-slate-100 dark:border-slate-800 mt-4">
                                            <input
                                                id="test-email-input"
                                                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2 text-xs w-48"
                                                placeholder="Test Email Address"
                                            />
                                            <button
                                                onClick={async (e) => {
                                                    const btn = e.currentTarget;
                                                    const input = document.getElementById('test-email-input') as HTMLInputElement;
                                                    if (!input.value) return alert('Enter email');
                                                    btn.innerText = 'Sending Draft...';
                                                    btn.disabled = true;

                                                    const { sendTestAutoReply } = await import('@/app/actions/form-actions');
                                                    // Pass draft settings (currentSettings) to preview without saving
                                                    const res = await sendTestAutoReply(selectedForm || 'contact_form', input.value, currentSettings);

                                                    if (res.success) alert('Sent Draft Preview!');
                                                    else alert('Failed: ' + res.error);

                                                    btn.innerText = 'Test Send Draft';
                                                    btn.disabled = false;
                                                }}
                                                className="text-xs px-3 py-1 bg-slate-200 dark:bg-slate-800 rounded font-bold hover:bg-slate-300 dark:hover:bg-slate-700"
                                            >
                                                Test Send Draft
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end gap-4 pt-4">
                            <button onClick={() => setShowSettings(false)} className="px-4 py-2 font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-300">Cancel</button>
                            <button onClick={saveSettings} className="px-6 py-2 bg-[var(--matte-blue)] text-white font-bold rounded-xl hover:bg-[var(--matte-blue-hover)] transition-colors">Save Settings</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
