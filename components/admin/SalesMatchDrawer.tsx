'use client';

import { useState, useEffect, useCallback } from 'react';
import { X, User } from 'lucide-react';
import { getMatchTimeline, addMatchNote, updateMatchStatus, assignMatch } from '@/app/actions/sales-match-actions';
import { StatusBadge } from './sales-match-shared';

interface DrawerProps {
    isOpen: boolean;
    onClose: () => void;
    match: any; // Using any for now to avoid deep type imports, ideal is Prisma types
}

export function SalesMatchDrawer({ isOpen, onClose, match }: DrawerProps) {
    const [timeline, setTimeline] = useState<any[]>([]);
    const [loadingTimeline, setLoadingTimeline] = useState(false);
    const [note, setNote] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState<'DETAILS' | 'TIMELINE' | 'ACTIONS'>('DETAILS');

    const fetchTimeline = useCallback(async () => {
        if (!match?.id) return;
        setLoadingTimeline(true);
        const data = await getMatchTimeline(match.id);
        setTimeline(data);
        setLoadingTimeline(false);
    }, [match?.id]);

    useEffect(() => {
        if (isOpen && match?.id) {
            fetchTimeline();
        }
    }, [isOpen, match, fetchTimeline]);

    async function handleAddNote() {
        if (!note.trim() || !match?.id) return;
        setSubmitting(true);
        await addMatchNote(match.id, note);
        setNote('');
        setSubmitting(false);
        fetchTimeline(); // Refresh
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Drawer Panel */}
            <div className="relative w-full max-w-2xl bg-white shadow-2xl h-full flex flex-col animate-in slide-in-from-right duration-300">
                {/* Header */}
                <div className="p-4 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="text-xl font-bold text-slate-900">{match.businessName}</h2>
                            <StatusBadge status={match.status} />
                        </div>
                        <p className="text-sm text-slate-500 flex items-center gap-2">
                            Submitted: {new Date(match.createdAt).toLocaleDateString()}
                            {match.priority && <span className="text-xs font-bold px-1.5 py-0.5 bg-yellow-100 text-yellow-700 rounded">{match.priority}</span>}
                        </p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full text-slate-500" title="Close Drawer">
                        <X size={20} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-200">
                    <button
                        onClick={() => setActiveTab('DETAILS')}
                        className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'DETAILS' ? 'border-[var(--matte-blue)] text-[var(--matte-blue)]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                    >
                        Details
                    </button>
                    <button
                        onClick={() => setActiveTab('TIMELINE')}
                        className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'TIMELINE' ? 'border-[var(--matte-blue)] text-[var(--matte-blue)]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                    >
                        Timeline & Notes
                    </button>
                    <button
                        onClick={() => setActiveTab('ACTIONS')}
                        className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'ACTIONS' ? 'border-[var(--matte-blue)] text-[var(--matte-blue)]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                    >
                        Actions
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">

                    {activeTab === 'DETAILS' && (
                        <div className="space-y-6">
                            <Section title="Applicant Info">
                                <Field label="Name" value={match.applicantName} />
                                <Field label="Email" value={match.email || '-'} />
                                <Field label="WhatsApp" value={match.whatsapp} />
                                <Field label="City" value={match.city} />
                            </Section>

                            <Section title="Requirements & Preferences">
                                <Field label="Service Area" value={match.serviceArea} />
                                <Field label="Best Time to Contact" value={match.bestTime} />
                                <Field label="Content Status" value={match.contentStatus} />
                                <Field label="Content Blocker" value={match.contentBlocker} />
                                <Field label="Delivery Interest" value={match.contentDeliveryInterest} />
                                <Field label="Team Details" value={match.teamDetails} />
                            </Section>

                            <Section title="Form Data">
                                {(() => {
                                    if (!match.formDataJson) return <p className="text-sm text-slate-500 italic">No additional form data provided</p>;
                                    
                                    if (typeof match.formDataJson !== 'object' || Array.isArray(match.formDataJson)) {
                                        return (
                                            <pre className="text-xs bg-slate-50 p-4 rounded-lg overflow-x-auto border border-slate-100 font-mono text-slate-600">
                                                {String(match.formDataJson)}
                                            </pre>
                                        );
                                    }
                                    
                                    const entries = Object.entries(match.formDataJson);
                                    if (entries.length === 0) {
                                        return <p className="text-sm text-slate-500 italic">No additional form data provided</p>;
                                    }
                                    
                                    return (
                                        <>
                                            {entries.map(([key, value]) => (
                                                <Field key={key} label={formatKeyToLabel(key)} value={formatFieldValue(value)} />
                                            ))}
                                        </>
                                    );
                                })()}
                            </Section>

                            <Section title="Assignment">
                                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                    <User size={16} className="text-slate-400" />
                                    <span className="text-sm font-medium text-slate-700">
                                        {match.assignedToUser?.name || match.assignedToTeamUser?.name || 'Unassigned'}
                                    </span>
                                </div>
                            </Section>
                        </div>
                    )}

                    {activeTab === 'TIMELINE' && (
                        <div className="space-y-6">
                            {/* Note Input */}
                            <div className="flex gap-2 items-start">
                                <div className="flex-1">
                                    <textarea
                                        value={note}
                                        onChange={(e) => setNote(e.target.value)}
                                        placeholder="Add an internal note..."
                                        className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--matte-blue)] focus:outline-none min-h-[80px]"
                                    />
                                    <div className="flex justify-end mt-2">
                                        <button
                                            onClick={handleAddNote}
                                            disabled={submitting || !note.trim()}
                                            className="px-4 py-2 bg-[var(--matte-blue)] text-white text-xs font-bold rounded-lg hover:bg-[var(--matte-blue-hover)] disabled:opacity-50"
                                        >
                                            {submitting ? 'Saving...' : 'Add Note'}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Timeline Stream */}
                            <div className="relative border-l-2 border-slate-100 ml-4 space-y-8">
                                {loadingTimeline && <div className="text-center py-4 text-slate-400 text-sm">Loading activity...</div>}

                                {!loadingTimeline && timeline.map((item) => (
                                    <div key={item.id} className="relative pl-6">
                                        {/* Dot */}
                                        <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-white shadow-sm ${getActivityColor(item.type)}`} />

                                        {/* Content */}
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-bold text-slate-700">{(item as any).actorName || (item.actorUserId || 'System')}</span>
                                                <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-full">{item.type.replace('_', ' ')}</span>
                                                <span className="text-[10px] text-slate-400 ml-auto">{new Date(item.createdAt).toLocaleString()}</span>
                                            </div>
                                            <p className="text-sm text-slate-600 whitespace-pre-wrap">{item.message}</p>
                                            {item.metaJson && (
                                                <details className="text-[10px] text-slate-400 cursor-pointer mt-1">
                                                    <summary>Details</summary>
                                                    <pre className="mt-1 bg-slate-50 p-2 rounded">{JSON.stringify(item.metaJson, null, 2)}</pre>
                                                </details>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                {!loadingTimeline && timeline.length === 0 && (
                                    <div className="pl-6 text-sm text-slate-400 italic">No activity recorded yet.</div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'ACTIONS' && (
                        <div className="space-y-4">
                            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <h3 className="text-sm font-bold text-yellow-800 mb-2">Workflow Actions</h3>
                                <p className="text-xs text-yellow-700 mb-4">Moving status will trigger automated emails if configured.</p>
                                {/* We can import WorkflowActions here or just simple buttons */}
                                <div className="grid grid-cols-2 gap-2">
                                    <button onClick={() => updateMatchStatus(match.id, 'VERIFIED')} className="p-2 bg-white border border-yellow-300 text-yellow-800 rounded text-xs font-bold hover:bg-yellow-100">Mark Verified</button>
                                    <button onClick={() => updateMatchStatus(match.id, 'MATCH_FOUND')} className="p-2 bg-white border border-yellow-300 text-yellow-800 rounded text-xs font-bold hover:bg-yellow-100">Match Found</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function Section({ title, children }: { title: string, children: React.ReactNode }) {
    return (
        <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">{title}</h3>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3">
                {children}
            </div>
        </div>
    );
}

function Field({ label, value }: { label: string, value: any }) {
    return (
        <div className="grid grid-cols-3 gap-4">
            <span className="text-sm font-medium text-slate-500">{label}</span>
            <span className="col-span-2 text-sm text-slate-900 font-medium break-words">{value || '-'}</span>
        </div>
    );
}

function getActivityColor(type: string) {
    switch (type) {
        case 'STATUS_CHANGE': return 'bg-blue-500';
        case 'NOTE': return 'bg-yellow-500';
        case 'EMAIL_SENT': return 'bg-green-500';
        case 'ASSIGNMENT': return 'bg-purple-500';
        case 'REJECTED': return 'bg-red-500';
        default: return 'bg-slate-400';
    }
}

function formatKeyToLabel(key: string) {
    const spaced = key.replace(/[_-]/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
    return spaced
        .split(' ')
        .filter(Boolean)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

function formatFieldValue(value: any): string {
    if (value === null || value === undefined || value === '') return '-';
    if (Array.isArray(value)) return value.join(', ');
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
}
