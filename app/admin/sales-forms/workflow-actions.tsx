'use client'

import { useState } from 'react';
import { updateSalesStatus } from '@/app/actions/sales-workflow';
import { useRouter } from 'next/navigation';

export function WorkflowActions({ id, currentStatus }: { id: string, currentStatus: string }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [note, setNote] = useState('');
    const [showNote, setShowNote] = useState(false);
    const [targetStatus, setTargetStatus] = useState('');

    const handleStatusChange = async (status: string) => {
        if (showNote && targetStatus === status) {
            // Confirm with note
            setLoading(true);
            await updateSalesStatus(id, status, note, 'ADMIN'); // Mock user
            setLoading(false);
            setShowNote(false);
            setNote('');
            router.refresh();
        } else {
            // Prompt for note first
            setTargetStatus(status);
            setShowNote(true);
        }
    };

    const buttons = [
        { label: 'Mark In Review', status: 'IN_REVIEW', color: 'bg-yellow-600' },
        { label: 'Request Info', status: 'NEED_CLARIFICATION', color: 'bg-orange-600' },
        { label: 'Verify', status: 'VERIFIED', color: 'bg-purple-600' },
        { label: 'Match Found', status: 'MATCH_FOUND', color: 'bg-[var(--matte-green)]' },
        { label: 'Reject', status: 'REJECTED', color: 'bg-red-600' }
    ];

    if (showNote) {
        return (
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mt-4">
                <p className="text-sm font-semibold mb-2">Add Note for {targetStatus} (Optional):</p>
                <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full p-2 border rounded-md mb-2 text-sm"
                    rows={3}
                />
                <div className="flex gap-2">
                    <button
                        onClick={() => handleStatusChange(targetStatus)}
                        disabled={loading}
                        className="px-4 py-2 bg-[var(--matte-blue)] text-white rounded-md text-sm font-medium"
                    >
                        {loading ? 'Updating...' : 'Confirm Update'}
                    </button>
                    <button
                        onClick={() => setShowNote(false)}
                        className="px-4 py-2 bg-slate-200 text-slate-700 rounded-md text-sm font-medium"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-wrap gap-2 mt-4">
            {buttons.map(b => (
                <button
                    key={b.status}
                    onClick={() => handleStatusChange(b.status)}
                    disabled={currentStatus === b.status || loading}
                    className={`px-4 py-2 rounded-md text-white text-sm font-bold shadow-sm transition-all active:scale-95 ${b.color} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    {b.label}
                </button>
            ))}
        </div>
    );
}
