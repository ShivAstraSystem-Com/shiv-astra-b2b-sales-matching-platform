'use client'

import React, { useState, useEffect } from 'react'
import { Search, MessageSquare, MapPin, ExternalLink, RefreshCw, LayoutGrid, CheckCircle, XCircle } from 'lucide-react'
import { setWhatsAppOverride, deleteWhatsAppOverride } from '@/app/actions/whatsapp-actions'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

// Define types based on schema
type WhatsAppButtonEntry = {
    id: string
    messageKey: string
    pageSlug: string | null
    sectionId: string | null
    jsonPath: string | null
    label: string | null
    phone: string | null
    message: string | null
    defaultMessage: string | null
    source: string
    isActive: boolean
    lastSeenAt: Date
}

type OverridesMap = Record<string, string>

export default function WhatsAppManagerPage() {
    const [items, setItems] = useState<WhatsAppButtonEntry[]>([])
    const [overrides, setOverrides] = useState<OverridesMap>({})
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [editingKey, setEditingKey] = useState<string | null>(null)
    const [editValue, setEditValue] = useState('')

    // Global Settings State
    const [globalSettings, setGlobalSettings] = useState<any>(null)
    const [syncing, setSyncing] = useState(false)

    const refreshData = async () => {
        setLoading(true)
        try {
            const [registryRes, overridesRes, settingsRes] = await Promise.all([
                import('@/app/actions/whatsapp-actions').then(mod => mod.getWhatsAppRegistry()),
                import('@/app/actions/whatsapp-actions').then(mod => mod.getWhatsAppOverrides()),
                import('@/app/actions/integration-actions').then(mod => mod.getIntegrationSettings())
            ])

            if (registryRes.success && registryRes.items) {
                setItems(registryRes.items)
            }

            if (overridesRes.success && overridesRes.overrides) {
                const map: OverridesMap = {}
                overridesRes.overrides.forEach((o: any) => {
                    map[o.messageKey] = o.message
                })
                setOverrides(map)
            }

            if (settingsRes.success && settingsRes.settings) {
                setGlobalSettings(settingsRes.settings)
            }
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        refreshData()
    }, [])

    const handleEdit = (item: WhatsAppButtonEntry) => {
        setEditingKey(item.messageKey)
        setEditValue(overrides[item.messageKey] || item.message || item.defaultMessage || '')
    }

    const handleSave = async (key: string) => {
        try {
            await setWhatsAppOverride(key, editValue)
            setEditingKey(null)
            refreshData()
        } catch (error) {
            console.error('Failed to save message')
            alert('Failed to save message')
        }
    }

    const handleReset = async (key: string) => {
        if (!confirm('Are you sure you want to revert to default?')) return
        try {
            await deleteWhatsAppOverride(key)
            refreshData()
        } catch (error) {
            console.error('Failed to reset message')
            alert('Failed to reset message')
        }
    }

    const handleSync = async () => {
        setSyncing(true)
        try {
            // Dynamically import to ensure we get fresh code if rebuilt
            const { syncWhatsAppButtons } = await import('@/app/actions/whatsapp-sync')
            const result = await syncWhatsAppButtons()
            if (result.success) {
                // Refresh list
                refreshData()
                if (result.debug) {
                    alert(`Sync Complete:\nScanned ${result.debug.pagesScanned} pages\nFound ${result.debug.buttonsFound} buttons\nSections: ${result.debug.totalSections}`)
                } else {
                    alert(`Deep sync complete! Found ${result.count} buttons.`)
                }
            } else {
                alert('Sync Failed.')
            }
        } catch (e) {
            console.error(e)
            alert('Sync Error. Check console.')
        } finally {
            setSyncing(false)
        }
    }

    const toggleGlobal = async () => {
        if (!globalSettings) return
        const newVal = !globalSettings.waGlobalEnabled

        // Optimistic UI
        setGlobalSettings({ ...globalSettings, waGlobalEnabled: newVal })

        try {
            const { updateIntegrationSettings } = await import('@/app/actions/integration-actions')
            await updateIntegrationSettings({ ...globalSettings, waGlobalEnabled: newVal })
        } catch (e) {
            alert('Failed to update setting')
            refreshData()
        }
    }

    const getOverride = (key: string) => overrides[key]

    const filteredItems = items.filter(item =>
        (item.label || '').toLowerCase().includes(search.toLowerCase()) ||
        (item.pageSlug || '').toLowerCase().includes(search.toLowerCase()) ||
        (item.messageKey || '').toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <MessageSquare className="text-[var(--matte-green)]" />
                        WhatsApp Messages
                    </h1>
                    <p className="text-slate-500 mt-1">Manage custom messages for WhatsApp buttons across your site.</p>
                </div>
                <div className="flex items-center gap-3">
                    {/* Global Toggle */}
                    {globalSettings && (
                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-slate-200 shadow-sm mr-4">
                            <span className="text-sm font-medium text-slate-600">Global Default:</span>
                            <button
                                onClick={toggleGlobal}
                                className={`relative w-10 h-6 rounded-full transition-colors ${globalSettings.waGlobalEnabled ? 'bg-[var(--matte-green)]' : 'bg-slate-300'}`}
                            >
                                <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${globalSettings.waGlobalEnabled ? 'translate-x-4' : ''}`} />
                            </button>
                            <span className="text-xs text-slate-400 w-8 font-mono">{globalSettings.waGlobalEnabled ? 'ON' : 'OFF'}</span>
                        </div>
                    )}

                    <button
                        onClick={handleSync}
                        disabled={syncing}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors text-sm font-medium shadow-sm active:transform active:scale-95"
                    >
                        <RefreshCw size={16} className={syncing ? 'animate-spin' : ''} />
                        {syncing ? 'Deep Syncing...' : 'Deep Sync Buttons'}
                    </button>
                    {/* Removed old icon button as requested */}
                </div>
            </div>

            {/* Warning if Global OFF */}
            {globalSettings && !globalSettings.waGlobalEnabled && (
                <div className="mb-6 p-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg text-sm flex items-center gap-2">
                    <MapPin size={16} />
                    <span><strong>Global Default is OFF.</strong> Only buttons with explicit overrides below will have custom messages. Others will open WhatsApp without a prefilled message.</span>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
                {/* Toolbar */}
                <div className="p-4 border-b border-slate-200 flex gap-4 bg-slate-50/50">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search buttons, pages, or messages..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-auto flex-1">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 sticky top-0 z-10 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-3 border-b border-slate-200">Button / Key</th>
                                <th className="px-6 py-3 border-b border-slate-200">Location</th>
                                <th className="px-6 py-3 border-b border-slate-200">Message Config</th>
                                <th className="px-6 py-3 border-b border-slate-200 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                            {loading ? (
                                <tr><td colSpan={4} className="p-8 text-center text-slate-400">Loading registry...</td></tr>
                            ) : filteredItems.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-slate-400">
                                        No buttons discovered yet. Click "Deep Sync Buttons" to scan your pages.
                                    </td>
                                </tr>
                            ) : (
                                filteredItems.map((item) => {
                                    const override = getOverride(item.messageKey)
                                    const isEditing = editingKey === item.messageKey

                                    // Status Logic
                                    const isGlobalOn = globalSettings?.waGlobalEnabled
                                    const hasOverride = !!override
                                    // Mismatch? If imported message != default message? 
                                    // For now just show basics
                                    const statusText = hasOverride ? 'Custom Message' : (isGlobalOn ? 'Using Global Default' : 'Missing Configuration')
                                    const statusColor = hasOverride ? 'text-amber-600' : (isGlobalOn ? 'text-green-600' : 'text-slate-400')

                                    // Fallback text to display if no override
                                    const fallbackDisplay = item.message || item.defaultMessage || ''

                                    return (
                                        <tr key={item.id} className={`hover:bg-slate-50 transition-colors ${!item.isActive ? 'opacity-60 bg-slate-50/50' : ''}`}>
                                            <td className="px-6 py-4 align-top">
                                                <div className="flex items-center gap-2">
                                                    <div className="font-bold text-slate-800">{item.label || 'Unknown Button'}</div>
                                                    {!item.isActive && (
                                                        <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-500 text-[10px] font-bold">INACTIVE</span>
                                                    )}
                                                </div>
                                                <div className="text-xs text-slate-400 font-mono mt-1 break-all" title={item.messageKey}>
                                                    {item.messageKey.split(':').pop()?.substring(0, 30)}...
                                                </div>
                                                <div className="mt-1 flex gap-1">
                                                    <span className="text-[10px] px-1 rounded bg-blue-50 text-blue-600 border border-blue-100 uppercase">{item.source}</span>
                                                    {item.phone && <span className="text-[10px] px-1 rounded bg-slate-100 text-slate-500 border border-slate-200">{item.phone}</span>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 align-top">
                                                <div className="flex items-center gap-2 text-slate-600 mb-1">
                                                    <ExternalLink size={12} />
                                                    <span className="font-medium">/{item.pageSlug || ''}</span>
                                                </div>
                                                <div className="text-xs text-slate-400 font-mono">{item.sectionId}</div>
                                            </td>
                                            <td className="px-6 py-4 align-top">
                                                {isEditing ? (
                                                    <div className="space-y-2">
                                                        <textarea
                                                            className="w-full p-2 border border-green-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20"
                                                            rows={3}
                                                            value={editValue}
                                                            onChange={(e) => setEditValue(e.target.value)}
                                                            placeholder="Enter custom message..."
                                                        />
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                onClick={() => handleSave(item.messageKey)}
                                                                className="px-3 py-1 bg-[var(--matte-green)] text-white rounded text-xs font-bold hover:bg-[var(--matte-green-hover)]"
                                                            >
                                                                Save
                                                            </button>
                                                            <button
                                                                onClick={() => setEditingKey(null)}
                                                                className="px-3 py-1 bg-white border border-slate-300 text-slate-600 rounded text-xs hover:bg-slate-50"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="group relative">
                                                        <div className={`p-3 rounded-lg border text-sm ${override
                                                            ? 'bg-[var(--matte-gold)]/10 border-[var(--matte-gold)]/30 text-amber-900'
                                                            : (fallbackDisplay
                                                                ? 'bg-slate-50 border-slate-200 text-slate-600'
                                                                : 'bg-red-50 border-red-200 text-red-800')
                                                            }`}>
                                                            {override || fallbackDisplay || <span className="italic opacity-80 flex items-center gap-1"><XCircle size={12} /> Needs Message</span>}
                                                        </div>
                                                        <div className={`mt-1 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${statusColor}`}>
                                                            {hasOverride ? <MapPin size={10} /> : (isGlobalOn ? <CheckCircle size={10} /> : null)} {statusText}
                                                        </div>
                                                        <button
                                                            onClick={() => handleEdit(item)}
                                                            className="absolute top-2 right-2 p-1.5 bg-white border border-slate-200 shadow-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover:text-blue-600"
                                                        >
                                                            Edit
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 align-top text-right">
                                                {override && !isEditing && (
                                                    <button
                                                        onClick={() => handleReset(item.messageKey)}
                                                        className="text-xs text-red-500 hover:text-red-700 hover:underline"
                                                    >
                                                        Reset
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    )
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
