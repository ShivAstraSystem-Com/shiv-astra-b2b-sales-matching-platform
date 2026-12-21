import { prisma } from '@/lib/prisma';
import React from 'react';

export const dynamic = 'force-dynamic';

export async function EmailLogsModule() {
    const logs = await prisma.salesFormEmailLog.findMany({
        orderBy: { sentAt: 'desc' },
        // include: { submission: true },
        take: 100 // Cap for performance, maybe add pagination later
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900">Email Logs</h1>
                <div className="text-sm text-slate-500">Last 100 emails sent</div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Time</th>
                            <th className="px-6 py-4">To</th>
                            <th className="px-6 py-4">Template</th>
                            <th className="px-6 py-4">Submitted By</th>
                            <th className="px-6 py-4">Initiated By</th>
                            <th className="px-6 py-4">Mode</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {logs.map((log) => (
                            <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                                    {new Date(log.sentAt).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-900">
                                    {log.sentTo}
                                </td>
                                <td className="px-6 py-4 text-slate-600">
                                    <span className="px-2 py-1 bg-slate-100 rounded-md text-xs font-mono">
                                        {log.templateKey}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-600">
                                    <div className="text-sm font-mono text-slate-600">{log.submissionId}</div>
                                </td>
                                <td className="px-6 py-4 text-slate-500 font-mono text-xs">
                                    {log.actorUserId || 'System'}
                                </td>
                                <td className="px-6 py-4 text-slate-600 font-mono text-xs">
                                    {(log.metadataJson as any)?.mode || 'TEXT'}
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={log.status} error={log.error} />
                                </td>
                            </tr>
                        ))}
                        {logs.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                                    No email logs found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function StatusBadge({ status, error }: { status: string, error?: string | null }) {
    if (status === 'SENT') {
        return (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                ✅ SENT
            </span>
        );
    }
    return (
        <span className="group relative inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 cursor-help">
            ❌ FAILED
            {error && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2 bg-slate-800 text-white text-xs font-normal rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                    {error}
                </span>
            )}
        </span>
    );
}
