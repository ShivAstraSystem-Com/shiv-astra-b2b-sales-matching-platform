import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { WorkflowActions } from '../workflow-actions';

export const dynamic = 'force-dynamic';

export default async function SalesFormDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const submission = await prisma.salesFormSubmission.findUnique({
        where: { id },
        include: { assignedToUser: true }
    });

    if (!submission) notFound();

    const data = submission.formDataJson as any;
    const auditLog = (submission.auditLogJson as any[]) || [];

    return (
        <div className="max-w-6xl mx-auto space-y-6">

            {/* Header */}
            <div className="flex items-start justify-between bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-2xl font-bold text-slate-900">{submission.businessName}</h1>
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase">
                            {submission.status.replace('_', ' ')}
                        </span>
                    </div>
                    <p className="text-slate-500 text-sm">
                        Submitted on {new Date(submission.createdAt).toLocaleString()} • ID: {submission.id}
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-medium text-slate-900">{submission.applicantName}</p>
                    <p className="text-sm text-slate-500">{submission.whatsapp}</p>
                    {submission.email && <p className="text-sm text-slate-500">{submission.email}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Application Data */}
                <div className="lg:col-span-2 space-y-6">
                    <Section title="Business Profile">
                        <GridItem label="Industry" value={data.industryCategory} />
                        <GridItem label="City" value={data.city} />
                        <GridItem label="Role" value={data.role} />
                        <GridItem label="Websites" value={data.websites} />
                        <GridItem label="GSTIN" value={data.gstin} />
                        <GridItem label="Authorized" value={data.authorized ? 'Yes' : 'No'} />
                    </Section>

                    <Section title="Offerings & Needs">
                        <div className="mb-4">
                            <span className="text-xs font-bold text-slate-400 uppercase">Offerings</span>
                            <div className="flex flex-wrap gap-2 mt-1">
                                {data.offerings?.map((o: string, i: number) => (
                                    <Badge key={i} text={o} color="blue" />
                                ))}
                            </div>
                        </div>
                        <div className="mb-4">
                            <span className="text-xs font-bold text-slate-400 uppercase">Requirements</span>
                            <div className="flex flex-wrap gap-2 mt-1">
                                {data.requirements?.map((r: string, i: number) => (
                                    <Badge key={i} text={r} color="purple" />
                                ))}
                            </div>
                        </div>
                        <GridItem label="Summary" value={data.requirementSummary} fullWidth />
                        <GridItem label="Timeline" value={data.timeline} />
                        <GridItem label="Target Customer" value={data.targetCustomer} />
                        <GridItem label="Service Area" value={data.serviceArea} />
                    </Section>

                    <Section title="Preferences & Match">
                        <GridItem label="Location Pref" value={data.vendorLocationPref} />
                        <GridItem label="Who Handles" value={data.whoHandles} />
                        <GridItem label="Team Details" value={data.teamDetails} />
                        <GridItem label="Content Support" value={data.contentSupport} />
                        <GridItem label="Match Consent" value={data.matchConsent ? 'Yes' : 'No'} />
                    </Section>
                </div>

                {/* Right Column: Workflow */}
                <div className="space-y-6">

                    {/* Actions */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Workflow Actions</h3>
                        <WorkflowActions id={submission.id} currentStatus={submission.status} />
                    </div>

                    {/* Verification Notes */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Verification Notes</h3>
                        <div className="bg-slate-50 p-4 rounded-lg text-sm text-slate-700 whitespace-pre-wrap min-h-[100px]">
                            {submission.verificationNotes || 'No notes yet.'}
                        </div>
                    </div>

                    {/* Audit Log */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">History</h3>
                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                            {auditLog.length === 0 && <p className="text-sm text-slate-400">No history yet.</p>}
                            {[...auditLog].reverse().map((log: any, i: number) => (
                                <div key={i} className="flex gap-3 text-sm border-b border-slate-100 pb-3 last:border-0">
                                    <div className="w-2 h-2 rounded-full bg-slate-300 mt-1.5 shrink-0" />
                                    <div>
                                        <p className="font-medium text-slate-900">
                                            {log.action === 'STATUS_CHANGE' ? `Changed status to ${log.to}` : log.action}
                                        </p>
                                        <p className="text-slate-500 text-xs">
                                            {new Date(log.timestamp).toLocaleString()} by {log.by}
                                        </p>
                                        {log.note && (
                                            <p className="mt-1 text-slate-600 bg-slate-50 p-2 rounded text-xs italic">
                                                "{log.note}"
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

function Section({ title, children }: { title: string, children: React.ReactNode }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 border-b pb-2">{title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                {children}
            </div>
        </div>
    );
}

function GridItem({ label, value, fullWidth = false }: { label: string, value: any, fullWidth?: boolean }) {
    if (!value) return null;
    return (
        <div className={fullWidth ? 'md:col-span-2' : ''}>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">{label}</p>
            <p className="text-slate-900 font-medium break-words">{value}</p>
        </div>
    );
}

function Badge({ text, color }: { text: string, color: 'blue' | 'purple' }) {
    const colors = {
        blue: 'bg-blue-50 text-blue-700 border-blue-200',
        purple: 'bg-purple-50 text-purple-700 border-purple-200'
    };
    return (
        <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${colors[color]}`}>
            {text}
        </span>
    );
}
