'use client'

import React, { useEffect, useState, useTransition } from 'react'
import { getLogs } from '@/app/actions/log-actions'
import { Search, RotateCcw, ChevronRight, X } from 'lucide-react'
import { SystemNav } from '../system-nav'

export const dynamic = 'force-dynamic'

// Simple debounce hook
function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value)
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay)
        return () => clearTimeout(handler)
    }, [value, delay])
    return debouncedValue
}

export default function SystemLogsPage() {
    const [logs, setLogs] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [filterLevel, setFilterLevel] = useState<string>('ALL')
    const [searchTerm, setSearchTerm] = useState('')
    const debouncedSearch = useDebounce(searchTerm, 300)
    const [selectedLog, setSelectedLog] = useState<any | null>(null)
    const [isRefreshing, startTransition] = useTransition()

    const loadLogs = async () => {
        setLoading(true)
        const res = await getLogs(100, filterLevel)
        if (res.success) {
            setLogs(res.logs)
        }
        setLoading(false)
    }

    useEffect(() => {
        loadLogs()
    }, [filterLevel]) // Reload when filter changes

    const handleRefresh = () => {
        startTransition(() => {
            loadLogs()
        })
    }

    // Client-side search filtering
    const filteredLogs = logs.filter(log =>
        log.message.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        log.category.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        (log.details && JSON.stringify(log.details).toLowerCase().includes(debouncedSearch.toLowerCase()))
    )

    const getLevelBadge = (level: string) => {
        switch (level) {
            case 'INFO': return <span className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] border border-[var(--matte-blue)]/20">INFO</span>
            case 'WARN': return <span className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--matte-gold)]/10 text-[var(--matte-gold)] border border-[var(--matte-gold)]/20">WARN</span>
            case 'ERROR': return <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-500/10 text-red-700 border border-red-500/20">ERROR</span>
            default: return <span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200">{level}</span>
        }
    }

    const getCategoryIcon = (cat: string) => {
        // Just generic icons based on category string
        return <span className='text-[10px] uppercase font-bold tracking-wider opacity-50'>{cat}</span>
    }

    return (
        <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
            <SystemNav />
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">System Logs</h1>
                    <p className="text-slate-500">View system events, errors, and actions.</p>
                </div>
                <button
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 transition-all"
                >
                    <RotateCcw size={18} className={isRefreshing ? 'animate-spin' : ''} />
                </button>
            </div>

            {/* Controls */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 w-full md:max-w-md">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search logs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]/20 focus:border-[var(--matte-blue)] transition-all"
                    />
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
                    {['ALL', 'INFO', 'WARN', 'ERROR'].map((level) => (
                        <button
                            key={level}
                            onClick={() => setFilterLevel(level)}
                            className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all whitespace-nowrap ${filterLevel === level
                                ? 'bg-slate-800 text-white border-slate-800'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                }`}
                        >
                            {level === 'ALL' ? 'All Levels' : level}
                        </button>
                    ))}
                </div>
            </div>

            {/* Logs Table */}
            <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                <div className="overflow-x-auto flex-1">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-3 font-medium text-slate-500 w-[100px]">Level</th>
                                <th className="px-6 py-3 font-medium text-slate-500 w-[120px]">Category</th>
                                <th className="px-6 py-3 font-medium text-slate-500">Message</th>
                                <th className="px-6 py-3 font-medium text-slate-500 w-[180px]">Date</th>
                                <th className="px-6 py-3 font-medium text-slate-500 w-[80px]"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-slate-400">Loading logs...</td>
                                </tr>
                            ) : filteredLogs.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-slate-400">No logs found matching your criteria.</td>
                                </tr>
                            ) : (
                                filteredLogs.map((log) => (
                                    <tr key={log.id} className="hover:bg-slate-50 group cursor-pointer" onClick={() => setSelectedLog(log)}>
                                        <td className="px-6 py-3">
                                            {getLevelBadge(log.level)}
                                        </td>
                                        <td className="px-6 py-3">
                                            {getCategoryIcon(log.category)}
                                        </td>
                                        <td className="px-6 py-3">
                                            <div className="font-medium text-slate-700 truncate max-w-md">{log.message}</div>
                                            {log.details && (
                                                <div className="text-xs text-slate-400 truncate max-w-sm mt-0.5">
                                                    Click to view details
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-3 text-slate-500 whitespace-nowrap">
                                            {new Date(log.createdAt).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-3 text-right">
                                            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" />
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Detail Modal */}
            {selectedLog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm" onClick={() => setSelectedLog(null)}>
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                            <div className="flex items-center gap-3">
                                {getLevelBadge(selectedLog.level)}
                                <div className="font-bold text-slate-900 text-lg">Log Details</div>
                            </div>
                            <button onClick={() => setSelectedLog(null)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                                <X size={20} className="text-slate-500" />
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto space-y-6">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Message</label>
                                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-medium">
                                    {selectedLog.message}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Category</label>
                                    <div className="text-sm font-medium text-slate-700">{selectedLog.category}</div>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Timestamp</label>
                                    <div className="text-sm font-medium text-slate-700">{new Date(selectedLog.createdAt).toLocaleString()}</div>
                                </div>
                            </div>

                            {selectedLog.details && (
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">JSON Data</label>
                                    <pre className="p-4 bg-slate-900 text-slate-50 rounded-lg text-xs font-mono overflow-auto max-h-[300px]">
                                        {JSON.stringify(selectedLog.details, null, 2)}
                                    </pre>
                                </div>
                            )}
                        </div>

                        <div className="p-4 bg-slate-50 border-t border-slate-100 text-right">
                            <button onClick={() => setSelectedLog(null)} className="px-4 py-2 bg-white border border-slate-300 shadow-sm rounded-lg text-sm font-medium hover:bg-slate-50 text-slate-700">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
