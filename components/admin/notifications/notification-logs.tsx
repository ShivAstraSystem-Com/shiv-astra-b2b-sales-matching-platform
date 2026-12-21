
'use client'

import React, { useEffect, useState } from 'react'
import { getNotificationLogs } from '@/app/actions/notification-actions'
import { CheckCircle, XCircle, Mail, MessageSquare, Clock } from 'lucide-react'
import { format } from 'date-fns'

export function NotificationLogs() {
    const [logs, setLogs] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const limit = 20

    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        loadLogs()
    }, [page])

    const loadLogs = async () => {
        setLoading(true)
        setError(null)
        try {
            const res = await getNotificationLogs(page, limit)
            if (res.error) {
                setError(res.error)
                setLogs([])
                setTotal(0)
            } else {
                setLogs(res.logs)
                setTotal(res.total)
            }
        } catch (e) {
            setError('An unexpected error occurred.')
        } finally {
            setLoading(false)
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'sent': return <CheckCircle size={16} className="text-green-500" />
            case 'failed': return <XCircle size={16} className="text-red-500" />
            case 'skipped': return <Clock size={16} className="text-amber-500" />
            default: return <div className="w-4 h-4 rounded-full bg-gray-300" />
        }
    }

    const getChannelIcon = (channel: string) => {
        return channel === 'email' ? <Mail size={16} /> : <MessageSquare size={16} />
    }

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b bg-slate-50 text-xs text-slate-500 uppercase">
                            <th className="px-6 py-4 font-semibold">Time</th>
                            <th className="px-6 py-4 font-semibold">Event</th>
                            <th className="px-6 py-4 font-semibold">Recipients</th>
                            <th className="px-6 py-4 font-semibold">Channel</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold">Message</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {loading ? (
                            <tr><td colSpan={6} className="px-6 py-10 text-center text-slate-500">Loading logs...</td></tr>
                        ) : logs.length === 0 ? (
                            <tr><td colSpan={6} className="px-6 py-10 text-center text-slate-500">No logs found.</td></tr>
                        ) : logs.map(log => (
                            <tr key={log.id} className="hover:bg-slate-50/50">
                                <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
                                    {format(new Date(log.createdAt), 'MMM d, h:mm a')}
                                </td>
                                <td className="px-6 py-4 text-sm font-medium text-slate-900 capitalize">
                                    {log.event.replace('_', ' ')}
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600 max-w-[200px] truncate" title={log.recipient}>
                                    {log.recipient}
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">
                                    <div className="flex items-center gap-2 capitalize">
                                        {getChannelIcon(log.channel)} {log.channel}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <div className={`flex items-center gap-2 px-2 py-1 rounded-full w-fit text-xs font-medium border
                                        ${log.status === 'sent' ? 'bg-green-50 text-green-700 border-green-200' : ''}
                                        ${log.status === 'failed' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                                        ${log.status === 'skipped' ? 'bg-amber-50 text-amber-700 border-amber-200' : ''}
                                    `}>
                                        {getStatusIcon(log.status)}
                                        <span className="capitalize">{log.status}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500 max-w-[300px] truncate" title={log.message}>
                                    {log.message}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {total > limit && (
                <div className="px-6 py-4 border-t flex justify-between items-center bg-slate-50 rounded-b-xl">
                    <button
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="px-4 py-2 text-sm bg-white border rounded-lg hover:bg-gray-50 disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <span className="text-sm text-slate-500">Page {page} of {Math.ceil(total / limit)}</span>
                    <button
                        onClick={() => setPage(p => p + 1)}
                        disabled={page * limit >= total}
                        className="px-4 py-2 text-sm bg-white border rounded-lg hover:bg-gray-50 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    )
}
