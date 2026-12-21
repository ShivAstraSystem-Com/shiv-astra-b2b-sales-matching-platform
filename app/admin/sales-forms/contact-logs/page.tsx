import { prisma } from '@/lib/prisma'
import { CheckCircle, XCircle, Clock } from 'lucide-react'
import { formatSystemId } from '@/lib/format-utils'

export const dynamic = 'force-dynamic'

export default async function ContactEmailLogsPage() {
    // Fetch logs that are related to email or auto_reply
    const logs = await prisma.notificationLog.findMany({
        where: {
            channel: 'email'
        },
        orderBy: {
            createdAt: 'desc'
        },
        take: 100
    })

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Contact Email Logs</h1>
                    <p className="text-sm text-slate-500">Track all automated emails sent from the system.</p>
                </div>
                <div className="text-xs text-slate-500 font-mono bg-slate-100 px-2 py-1 rounded">
                    Showing last 100 logs
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-4 w-32">Status</th>
                                <th className="px-6 py-4">Recipient</th>
                                <th className="px-6 py-4">Subject / Template</th>
                                <th className="px-6 py-4">Initiated By</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Time</th>
                                <th className="px-6 py-4">Error / Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {logs.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                                        No email logs found.
                                    </td>
                                </tr>
                            ) : (
                                logs.map((log) => {
                                    const payload = (log.payload as any) || {}
                                    const isError = log.status === 'failed'
                                    const isPending = log.status === 'pending'

                                    return (
                                        <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-bold border ${isError
                                                    ? 'bg-red-50 text-red-700 border-red-100'
                                                    : isPending
                                                        ? 'bg-yellow-50 text-yellow-700 border-yellow-100'
                                                        : 'bg-[var(--matte-green)]/10 text-[var(--matte-green)] border-[var(--matte-green)]/20'
                                                    }`}>
                                                    {isError ? <XCircle size={14} /> : isPending ? <Clock size={14} /> : <CheckCircle size={14} />}
                                                    <span className="capitalize">{log.status}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-medium text-slate-900">
                                                {log.recipient}
                                            </td>
                                            <td className="px-6 py-4 text-slate-600 align-top">
                                                <div className="font-bold text-sm mb-1 text-slate-800">{payload.subject || '(No Subject)'}</div>
                                                <div className="text-xs text-slate-400 mb-2 font-mono flex gap-2">
                                                    <span>{payload.formId || payload.templateId || ''}</span>
                                                    {payload.modeUsed && (
                                                        <span className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-200 text-[10px] font-bold">
                                                            {payload.modeUsed}
                                                        </span>
                                                    )}
                                                </div>

                                                {payload.body && (
                                                    <details className="group">
                                                        <summary className="text-xs text-[var(--matte-blue)] cursor-pointer hover:underline select-none list-none flex items-center gap-1">
                                                            View Message Body
                                                        </summary>
                                                        <div className="mt-2 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs font-mono whitespace-pre-wrap max-h-60 overflow-y-auto text-slate-700">
                                                            {payload.body}
                                                        </div>
                                                    </details>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 align-top text-xs font-mono text-slate-500">
                                                {log.actorUserId ? formatSystemId(log.actorUserId, 'USER') : 'System'}
                                            </td>
                                            <td className="px-6 py-4 align-top">
                                                <span className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600 font-mono border border-slate-200">
                                                    {log.event}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-500 align-top text-xs">
                                                {new Date(log.createdAt).toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 max-w-xs truncate text-red-500 align-top text-xs font-mono" title={log.message || ''}>
                                                {log.message}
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
