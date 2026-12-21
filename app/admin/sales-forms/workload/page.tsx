import { prisma } from '@/lib/prisma';
import { Trophy } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function WorkloadTrackingPage() {
    // 1. Fetch Aggregated Activity
    const activityCounts = await prisma.salesMatchActivity.groupBy({
        by: ['actorUserId', 'type'],
        _count: true,
    });

    // 2. Fetch Users (Team + Admin)
    const teamUsers = await prisma.teamUser.findMany({ select: { id: true, name: true, username: true } });
    const adminUsers = await prisma.user.findMany({ select: { id: true, name: true, email: true } });

    // 3. Map Users
    const userMap = new Map<string, { name: string, role: string }>();
    teamUsers.forEach(u => userMap.set(u.id, { name: u.name, role: 'Team' }));
    adminUsers.forEach(u => userMap.set(u.id, { name: u.name || u.email, role: 'Admin' }));

    // 4. Transform Data for Leaderboard
    const workloadMap = new Map<string, {
        userId: string,
        name: string,
        role: string,
        totalActions: number,
        verified: number,
        shared: number,
        noMatch: number,
        notes: number
    }>();

    activityCounts.forEach(item => {
        if (!item.actorUserId) return;

        const existing = workloadMap.get(item.actorUserId) || {
            userId: item.actorUserId,
            name: userMap.get(item.actorUserId)?.name || 'Unknown User',
            role: userMap.get(item.actorUserId)?.role || 'Unknown',
            totalActions: 0,
            verified: 0,
            shared: 0,
            noMatch: 0,
            notes: 0
        };

        const count = item._count;
        existing.totalActions += count;

        if (item.type === 'MATCH_VERIFIED') existing.verified += count;
        if (item.type === 'MATCH_SHARED') existing.shared += count;
        if (item.type === 'NO_MATCH_FOUND') existing.noMatch += count;
        if (item.type === 'NOTE_ADDED') existing.notes += count;

        workloadMap.set(item.actorUserId, existing);
    });

    const leaderboard = Array.from(workloadMap.values()).sort((a, b) => b.totalActions - a.totalActions);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Workload Tracking</h1>
                    <p className="text-sm text-slate-500">Leaderboard and activity stats for the sales team.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Top Performer */}
                {leaderboard.length > 0 && (
                    <div className="col-span-1 md:col-span-3 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-yellow-100 rounded-full text-yellow-600">
                                <Trophy size={32} />
                            </div>
                            <div>
                                <div className="text-xs font-bold uppercase text-yellow-700 tracking-wider">Top Performer</div>
                                <div className="text-2xl font-black text-slate-900">{leaderboard[0].name}</div>
                                <div className="text-sm text-slate-600">{leaderboard[0].totalActions} Total Actions</div>
                            </div>
                        </div>
                        <div className="hidden md:block text-right">
                            <div className="text-xs text-slate-400">contribution</div>
                            <div className="font-mono font-bold text-lg text-slate-700">#{1}</div>
                        </div>
                    </div>
                )}

                {/* Leaderboard Table */}
                <div className="col-span-1 md:col-span-3 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-4">Rank</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4 text-center">Total Actions</th>
                                <th className="px-6 py-4 text-center">Verified</th>
                                <th className="px-6 py-4 text-center">Shared</th>
                                <th className="px-6 py-4 text-center">No Match</th>
                                <th className="px-6 py-4 text-center">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {leaderboard.map((user, index) => (
                                <tr key={user.userId} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-mono text-slate-400">#{index + 1}</td>
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-900">{user.name}</div>
                                        <div className="text-xs text-slate-400">{user.role}</div>
                                    </td>
                                    <td className="px-6 py-4 text-center font-bold text-slate-900 bg-slate-50/50">
                                        {user.totalActions}
                                    </td>
                                    <td className="px-6 py-4 text-center text-green-600 font-medium">
                                        {user.verified}
                                    </td>
                                    <td className="px-6 py-4 text-center text-blue-600 font-medium">
                                        {user.shared}
                                    </td>
                                    <td className="px-6 py-4 text-center text-red-600 font-medium">
                                        {user.noMatch}
                                    </td>
                                    <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                        {user.notes}
                                    </td>
                                </tr>
                            ))}
                            {leaderboard.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                                        No activity recorded yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
