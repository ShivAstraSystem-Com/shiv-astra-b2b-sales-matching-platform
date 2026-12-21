
import { prisma } from '@/lib/prisma';
import { retryWebhook } from '@/app/actions/sales-webhook-actions';
import Link from 'next/link';
import { formatSystemId } from '@/lib/format-utils';

export const dynamic = 'force-dynamic'

// Client component for the button?
// We can use a small form for the retry button.

export default async function WebhookLogsPage() {
    // Fetch Logs (Descending)
    // Using any cast due to potential regeneration delays
    const logs = await (prisma as any).salesFormWebhookLog.findMany({
        orderBy: { createdAt: 'desc' },
        take: 100
    });

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Sales Form Webhook Logs</h1>
                <Link href="/admin/sales-forms" className="text-sm text-[var(--matte-blue)] hover:underline">← Back to Forms</Link>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 text-left font-medium text-gray-500">Date</th>
                            <th className="px-4 py-3 text-left font-medium text-gray-500">Event</th>
                            <th className="px-4 py-3 text-left font-medium text-gray-500">Status</th>
                            <th className="px-4 py-3 text-left font-medium text-gray-500">Response Code</th>
                            <th className="px-4 py-3 text-left font-medium text-gray-500">Snippet</th>
                            <th className="px-4 py-3 text-right font-medium text-gray-500">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {logs.map((log: any) => (
                            <tr key={log.id} className="hover:bg-gray-50">
                                <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                                    {new Date(log.createdAt).toLocaleString()}
                                </td>
                                <td className="px-4 py-3 text-gray-900 font-mono text-xs">
                                    {log.eventType}
                                    <br />
                                    <span className="text-gray-400 text-[10px]">{formatSystemId(log.submissionId, 'SALES')}</span>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${log.status === 'SENT' ? 'bg-[var(--matte-green)]/10 text-[var(--matte-green)]' : 'bg-red-100 text-red-800'
                                        }`}>
                                        {log.status}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-gray-500 font-mono">
                                    {log.responseCode || '-'}
                                </td>
                                <td className="px-4 py-3 text-gray-500 max-w-xs truncate" title={log.responseBodySnippet}>
                                    {log.responseBodySnippet || '-'}
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <form action={async () => {
                                        'use server'
                                        await retryWebhook(log.id)
                                    }}>
                                        <button
                                            type="submit"
                                            className="text-indigo-600 hover:text-indigo-900 font-medium text-xs border border-indigo-200 px-2 py-1 rounded"
                                        >
                                            Retry
                                        </button>
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {logs.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                                    No webhook logs found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
