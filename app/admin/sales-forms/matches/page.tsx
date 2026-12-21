import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function SalesFormsMatchesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
    const { status } = await searchParams;

    const where: any = {};
    if (status && status !== 'ALL') {
        where.status = status;
    }

    const submissions = await prisma.salesFormSubmission.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: { assignedToUser: true, assignedToTeamUser: true }
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h1 className="text-2xl font-bold text-slate-900">Matches List</h1>
                    {/* Link to logs if needed, but tabs handle it now */}
                </div>
                <div className="flex gap-2">
                    <FilterButton current={status} label="All" value="ALL" />
                    <FilterButton current={status} label="New" value="NEW" />
                    <FilterButton current={status} label="In Review" value="IN_REVIEW" />
                    <FilterButton current={status} label="Verified" value="VERIFIED" />
                    <FilterButton current={status} label="Completed" value="MATCH_FOUND" />
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Business</th>
                            <th className="px-6 py-4">City</th>
                            <th className="px-6 py-4">Contact</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Assigned</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {submissions.map((sub) => (
                            <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 text-slate-600">
                                    {new Date(sub.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-900">
                                    {sub.businessName}
                                </td>
                                <td className="px-6 py-4 text-slate-600">
                                    {sub.city}
                                </td>
                                <td className="px-6 py-4 text-slate-600">
                                    <div className="flex flex-col">
                                        <span>{sub.applicantName}</span>
                                        <span className="text-xs text-slate-400">{sub.whatsapp}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={sub.status} />
                                </td>
                                <td className="px-6 py-4 text-slate-500">
                                    {sub.assignedToUser?.name || sub.assignedToTeamUser?.name || '-'}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <Link
                                        href={`/admin/sales-forms/${sub.id}`}
                                        className="text-[var(--matte-blue)] hover:underline font-medium"
                                    >
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {submissions.length === 0 && (
                            <tr>
                                <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                                    No submissions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function FilterButton({ current, label, value }: { current?: string, label: string, value: string }) {
    const isActive = (current || 'ALL') === value;
    return (
        <Link
            href={`/admin/sales-forms/matches?status=${value}`}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${isActive
                ? 'bg-[var(--matte-blue)] text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-[var(--matte-blue)]'
                }`}
        >
            {label}
        </Link>
    );
}

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        NEW: 'bg-[var(--matte-blue)]/10 text-[var(--matte-blue)]',
        IN_REVIEW: 'bg-[var(--matte-gold)]/10 text-[var(--matte-gold)]',
        NEED_CLARIFICATION: 'bg-orange-100 text-orange-700',
        VERIFIED: 'bg-purple-100 text-purple-700',
        MATCH_FOUND: 'bg-[var(--matte-green)]/10 text-[var(--matte-green)]',
        MATCH_SHARED: 'bg-[var(--matte-green)]/10 text-[var(--matte-green)]',
        NO_MATCH: 'bg-slate-100 text-slate-700',
        REJECTED: 'bg-red-100 text-red-700'
    };

    return (
        <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wide ${styles[status] || 'bg-gray-100 text-gray-700'}`}>
            {status.replace('_', ' ')}
        </span>
    );
}
