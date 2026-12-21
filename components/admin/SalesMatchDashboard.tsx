'use client';

import { useState } from 'react';
import { StatusBadge } from './sales-match-shared';
import { SalesMatchDrawer } from './SalesMatchDrawer';
import { List, Search, Filter, RefreshCw, Layers } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface DashboardProps {
    KPIs: any;
    matches: any[];
    filters?: any;
}

export function SalesMatchDashboard({ KPIs, matches }: DashboardProps) {
    const router = useRouter();
    const [viewMode, setViewMode] = useState<'TABLE' | 'KANBAN'>('TABLE');
    const [search, setSearch] = useState('');
    const [selectedMatch, setSelectedMatch] = useState<any>(null);

    // Client-side filtering for search (Server side for status tabs)
    const filteredMatches = matches.filter(m =>
        m.businessName?.toLowerCase().includes(search.toLowerCase()) ||
        m.applicantName?.toLowerCase().includes(search.toLowerCase()) ||
        m.city?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* KPI Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                <KPICard label="New Today" value={KPIs.newToday} color="bg-blue-50 text-blue-700" />
                <KPICard label="Pending" value={KPIs.pendingVerification} color="bg-orange-50 text-orange-700" />
                <KPICard label="Verified" value={KPIs.verified} color="bg-purple-50 text-purple-700" />
                <KPICard label="Searching" value={KPIs.matchSearching} color="bg-indigo-50 text-indigo-700" />
                <KPICard label="Shared" value={KPIs.matchShared} color="bg-green-50 text-green-700" />
                <KPICard label="No Match" value={KPIs.noMatch} color="bg-slate-50 text-slate-600" />
                <KPICard label="Overdue" value={KPIs.overdue} color="bg-red-50 text-red-700" />
                <KPICard label="Unassigned" value={KPIs.unassigned} color="bg-gray-100 text-gray-700" border />
            </div>

            {/* Controls Bar */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search matches..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                        />
                    </div>
                    <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
                        <Filter size={18} />
                    </button>
                    <button onClick={() => router.refresh()} className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50" title="Refresh">
                        <RefreshCw size={18} />
                    </button>
                </div>

                <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
                    <button
                        onClick={() => setViewMode('TABLE')}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'TABLE' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <List size={14} /> Table
                    </button>
                    <button
                        onClick={() => setViewMode('KANBAN')}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'KANBAN' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <Layers size={14} /> Kanban
                    </button>
                </div>
            </div>

            {/* Main Content */}
            {viewMode === 'TABLE' ? (
                // We wrap standard SalesMatchTable to intercept clicks
                <CustomTableWrapper matches={filteredMatches} onSelect={setSelectedMatch} />
            ) : (
                <KanbanBoard matches={filteredMatches} onSelect={setSelectedMatch} />
            )}

            {/* Detail Drawer */}
            <SalesMatchDrawer
                isOpen={!!selectedMatch}
                match={selectedMatch}
                onClose={() => setSelectedMatch(null)}
            />
        </div>
    );
}

function KPICard({ label, value, color, border = false }: { label: string, value: number, color: string, border?: boolean }) {
    return (
        <div className={`flex flex-col items-center justify-center p-3 rounded-xl ${color} ${border ? 'border border-dashed border-slate-300' : ''}`}>
            <span className="text-2xl font-black">{value}</span>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-70">{label}</span>
        </div>
    );
}

function CustomTableWrapper({ matches, onSelect }: { matches: any[], onSelect: (m: any) => void }) {
    // We reuse the styling of SalesMatchTable but implement click handling
    // For now, I'll basically implement a simplified version or reuse if possible.
    // The shared component uses Link href, which causes navigation. We want Drawer.
    // So we'll implement a table here.
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 font-medium">
                    <tr>
                        <th className="px-6 py-4 whitespace-nowrap">Date</th>
                        <th className="px-6 py-4 whitespace-nowrap">Business</th>
                        <th className="px-6 py-4 whitespace-nowrap">City</th>
                        <th className="px-6 py-4 whitespace-nowrap">Service Area</th>
                        <th className="px-6 py-4 whitespace-nowrap">Contact</th>
                        <th className="px-6 py-4 whitespace-nowrap">Best Time</th>
                        <th className="px-6 py-4 whitespace-nowrap">Status</th>
                        <th className="px-6 py-4 whitespace-nowrap">Content Status</th>
                        <th className="px-6 py-4 whitespace-nowrap">Blocker</th>
                        <th className="px-6 py-4 whitespace-nowrap">Delivery</th>
                        <th className="px-6 py-4 whitespace-nowrap">Assigned</th>
                        <th className="px-6 py-4 text-right whitespace-nowrap">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {matches.map((sub) => (
                        <tr
                            key={sub.id}
                            onClick={() => onSelect(sub)}
                            className="hover:bg-slate-50 transition-colors cursor-pointer group"
                        >
                            <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{new Date(sub.createdAt).toLocaleDateString()}</td>
                            <td className="px-6 py-4 font-medium text-slate-900 group-hover:text-[var(--matte-blue)] transition-colors whitespace-nowrap">{sub.businessName}</td>
                            <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{sub.city}</td>
                            <td className="px-6 py-4 text-slate-600 max-w-[150px] truncate" title={sub.serviceArea}>{sub.serviceArea || '-'}</td>
                            <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{sub.applicantName}</td>
                            <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{sub.bestTime || '-'}</td>
                            <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={sub.status} /></td>
                            <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{sub.contentStatus || '-'}</td>
                            <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{sub.contentBlocker || '-'}</td>
                            <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{sub.contentDeliveryInterest || '-'}</td>
                            <td className="px-6 py-4 text-slate-500 whitespace-nowrap">{sub.assignedToUser?.name || sub.assignedToTeamUser?.name || '-'}</td>
                            <td className="px-6 py-4 text-right whitespace-nowrap">
                                <span className="text-slate-400 group-hover:text-[var(--matte-blue)] font-medium text-xs uppercase tracking-wide">View</span>
                            </td>
                        </tr>
                    ))}
                    {matches.length === 0 && (
                        <tr><td colSpan={12} className="px-6 py-12 text-center text-slate-400">No matches found.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

function KanbanBoard({ matches, onSelect }: { matches: any[], onSelect: (m: any) => void }) {
    // Simplified Kanban: Columns for key statuses
    const columns = [
        { id: 'NEW', label: 'New' },
        { id: 'IN_REVIEW', label: 'Review' },
        { id: 'VERIFIED', label: 'Verified' },
        { id: 'MATCH_FOUND', label: 'Matched' },
        { id: 'MATCH_SHARED', label: 'Shared' }
    ];

    return (
        <div className="flex gap-4 overflow-x-auto pb-4 min-h-[500px]">
            {columns.map(col => {
                const colMatches = matches.filter(m => m.status === col.id);
                return (
                    <div key={col.id} className="min-w-[280px] w-[280px] flex flex-col bg-slate-100/50 rounded-xl p-2 h-full">
                        <div className="flex items-center justify-between px-2 py-3 mb-2">
                            <h3 className="font-bold text-slate-600 text-sm">{col.label}</h3>
                            <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold">{colMatches.length}</span>
                        </div>
                        <div className="flex-1 space-y-3 overflow-y-auto">
                            {colMatches.map(m => (
                                <div
                                    key={m.id}
                                    onClick={() => onSelect(m)}
                                    className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-all cursor-pointer group"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-slate-900 line-clamp-1 group-hover:text-[var(--matte-blue)]">{m.businessName}</h4>
                                        {m.priority === 'HIGH' && <div className="w-2 h-2 rounded-full bg-red-500" />}
                                    </div>
                                    <p className="text-xs text-slate-500 mb-3 line-clamp-2">{m.city} • {m.applicantName}</p>
                                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50">
                                        <span className="text-[10px] text-slate-400">{new Date(m.createdAt).toLocaleDateString()}</span>
                                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                                            {(m.assignedToUser?.name || m.assignedToTeamUser?.name || 'U').charAt(0)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
