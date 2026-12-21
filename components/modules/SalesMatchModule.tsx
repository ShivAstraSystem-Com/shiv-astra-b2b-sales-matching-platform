import { getDashboardKPIs } from '@/app/actions/sales-match-actions';
import { SalesMatchDashboard } from '@/components/admin/SalesMatchDashboard';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export async function SalesMatchModule({ basePath = '/admin/sales-forms' }: { basePath?: string }) {
    // Parallel data fetching for performance
    const [kpis, matches] = await Promise.all([
        getDashboardKPIs(),
        prisma.salesFormSubmission.findMany({
            orderBy: { createdAt: 'desc' },
            include: { assignedToUser: true, assignedToTeamUser: true },
            take: 100 // Fetch recent 100 for the dashboard interaction
        })
    ]);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h1 className="text-2xl font-bold text-slate-900">Sales Dashboard</h1>
                    <Link href={`${basePath}/webhook-logs`} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded border hover:bg-slate-200">
                        Webhook Logs
                    </Link>
                </div>
            </div>

            <SalesMatchDashboard KPIs={kpis} matches={matches} />
        </div>
    );
}
