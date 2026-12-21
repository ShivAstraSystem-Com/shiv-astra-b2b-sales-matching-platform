'use client'

import React, { useState, useEffect } from 'react'
import { searchInternalMatches, sendMatchProposal } from '@/app/actions/excel-view-actions'
import { Search, Mail, MessageCircle, X, Check, Loader2, Copy } from 'lucide-react'

interface ManualMatchModalProps {
    isOpen: boolean
    onClose: () => void
    submissionId: string
    initialQuery?: string
    onSuccess: () => void
}

export function ManualMatchModal({ isOpen, onClose, submissionId, initialQuery, onSuccess }: ManualMatchModalProps) {
    const [query, setQuery] = useState(initialQuery || '')
    const [results, setResults] = useState<any[]>([])
    const [searching, setSearching] = useState(false)
    const [selectedMatch, setSelectedMatch] = useState<any | null>(null)
    const [sending, setSending] = useState(false)

    const handleSearch = async (q: string) => {
        setSearching(true)
        const res = await searchInternalMatches(q)
        if (res.success) {
            setResults(res.data || [])
        }
        setSearching(false)
    }

    useEffect(() => {
        if (isOpen && initialQuery) {
            handleSearch(initialQuery)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, initialQuery])

    const handleSend = async (channel: 'EMAIL' | 'WHATSAPP') => {
        if (!selectedMatch) return

        if (channel === 'WHATSAPP') {
            // For WhatsApp, we might just copy text or open a link, but we'll log it as "sent" or "initiated"
            // For now, assume we log it and verify status update
        }

        setSending(true)
        const res = await sendMatchProposal(submissionId, selectedMatch.id, channel)
        setSending(false)

        if (res.success) {
            onSuccess()
            onClose()
        } else {
            alert('Failed to send proposal')
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl flex flex-col max-h-[90vh]">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
                    <h3 className="font-semibold text-slate-800">Find & Send Match</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
                </div>

                <div className="p-4 border-b border-slate-200">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search leads, businesses, interests..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
                        />
                        <button
                            onClick={() => handleSearch(query)}
                            disabled={searching}
                            className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {searching ? '...' : 'Search'}
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 min-h-[300px]">
                    {results.length === 0 && !searching && (
                        <div className="text-center text-slate-400 mt-10">No matches found. Try a different query.</div>
                    )}

                    <div className="space-y-2">
                        {results.map(item => (
                            <div
                                key={item.id}
                                onClick={() => setSelectedMatch(item)}
                                className={`p-3 rounded-lg border cursor-pointer transition-all ${selectedMatch?.id === item.id
                                    ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500'
                                    : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                                    }`}
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="font-medium text-slate-800">{item.name || 'Unnamed'}</div>
                                        <div className="text-xs text-slate-500 flex gap-2 mt-1">
                                            <span className="bg-slate-100 px-1.5 py-0.5 rounded uppercase tracking-wider text-[10px]">{item.type}</span>
                                            <span>{item.city}</span>
                                        </div>
                                        <div className="text-sm text-slate-600 mt-1 line-clamp-1">{item.info}</div>
                                    </div>
                                    {selectedMatch?.id === item.id && <Check className="text-blue-600" size={18} />}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-4 border-t border-slate-200 bg-slate-50 rounded-b-xl flex justify-between items-center">
                    <div className="text-sm text-slate-500">
                        {selectedMatch ? `Selected: ${selectedMatch.name}` : 'Select a match to proceed'}
                    </div>
                    <div className="flex gap-2">
                        <button
                            disabled={!selectedMatch || sending}
                            onClick={() => handleSend('WHATSAPP')}
                            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <MessageCircle size={16} /> WhatsApp
                        </button>
                        <button
                            disabled={!selectedMatch || sending}
                            onClick={() => handleSend('EMAIL')}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {sending ? <Loader2 className="animate-spin" size={16} /> : <Mail size={16} />}
                            Send Email
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
