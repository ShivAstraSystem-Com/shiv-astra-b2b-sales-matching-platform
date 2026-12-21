import { prisma } from '@/lib/prisma'
import { Activity, CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import { formatSystemId } from '@/lib/format-utils'

export const dynamic = 'force-dynamic'

export default async function N8nLogsPage() {
    // Determine 'n8n' logs vs standard webhooks. 
    // We filter SalesFormWebhookLog where module = 'sales_match' or just all for now as 'Sales Match Automation'

    const logs = await prisma.salesFormWebhookLog.findMany({
        orderBy: { createdAt: 'desc' },
        take: 100
    });

    // Simple Health Stats
    const total = logs.length;
    const errors = logs.filter(l => l.status === 'FAILED' || (l.responseCode && l.responseCode >= 400)).length;
    const success = total - errors;
    const lastLog = logs[0];
    const isHealthy = lastLog && lastLog.status !== 'FAILED';

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">n8n / Integration Logs</h1>
                    <p className="text-sm text-slate-500">Monitor webhook events and automation health.</p>
                </div>
            </div>

            {/* Health Widget */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-4 rounded-xl border flex items-center gap-4 ${isHealthy ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                    <Activity size={24} />
                    <div>
                        <div className="text-sm font-bold uppercase opacity-70">System Status</div>
                        <div className="text-lg font-black">{isHealthy ? 'Operational' : 'Issues Detected'}</div>
                    </div>
                </div>
                <div className="p-4 rounded-xl border bg-white border-slate-200 flex items-center gap-4 text-slate-700">
                    <CheckCircle size={24} className="text-green-500" />
                    <div>
                        <div className="text-sm font-bold uppercase opacity-70">Success Rate (Last 100)</div>
                        <div className="text-lg font-black">{total > 0 ? Math.round((success / total) * 100) : 100}%</div>
                    </div>
                </div>
                <div className="p-4 rounded-xl border bg-white border-slate-200 flex items-center gap-4 text-slate-700">
                    <AlertTriangle size={24} className={errors > 0 ? "text-red-500" : "text-slate-300"} />
                    <div>
                        <div className="text-sm font-bold uppercase opacity-70">Recent Failures</div>
                        <div className="text-lg font-black">{errors}</div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Event</th>
                                <th className="px-6 py-4">Response</th>
                                <th className="px-6 py-4">Time</th>
                                <th className="px-6 py-4">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {logs.map((log) => {
                                const isError = log.status === 'FAILED' || (log.responseCode && log.responseCode >= 400);
                                return (
                                    <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4">
                                            {isError ? (
                                                <span className="inline-flex items-center gap-1 text-red-600 font-bold text-xs"><XCircle size={14} /> FAILED</span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-green-600 font-bold text-xs"><CheckCircle size={14} /> SENT</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs font-bold text-slate-700">
                                            {log.eventType}
                                            <br />
                                            <span className="text-slate-400 text-[10px] font-normal">{formatSystemId(log.submissionId, 'SALES')}</span>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs">
                                            {log.responseCode || '-'}
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 text-xs">
                                            {new Date(log.createdAt).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-xs font-mono text-slate-500 max-w-xs truncate" title={log.responseBodySnippet || ''}>
                                            {log.responseBodySnippet || log.error || '-'}
                                        </td>
                                    </tr>
                                );
                            })}
                            {logs.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                        No logs found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
