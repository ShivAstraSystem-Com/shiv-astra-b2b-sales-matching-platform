import React, { useState } from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { ChevronDown, FileSignature, Ban, MessageCircle, Mail } from 'lucide-react';

const ConsentPolicySection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, isEditing, onUpdate
}) => {
    const [openItem, setOpenItem] = useState<string | null>("1");

    const defaultTitle = "Consent Policy";
    const defaultSubtitle = "How we handle AI identity work safely—with consent, scope control, and safeguards.";
    const defaultBadge = "TRUST / CONSENT-FIRST AI";

    const policyPoints = [
        { id: "1", title: "Consent requirement (KYC + signed consent)", content: "If AI voice/avatar is involved, we require KYC (Standard) verification and signed written consent from the person whose identity is used. We do not begin identity-based AI work without completed consent." },
        { id: "2", title: "Disclosure (where needed)", content: "Where required (by platform rules, context, or ethical clarity), we disclose that content is AI-generated or AI-assisted." },
        { id: "3", title: "Scope definition (platform + duration + formats)", content: "Consent is valid only within a clearly defined scope, confirmed in writing. Any use outside this scope requires fresh written permission." },
        { id: "4", title: "Revocation (withdrawal of consent)", content: "Consent can be withdrawn. If consent is revoked, we stop creating new outputs using that identity and handling of existing outputs follows the written scope agreement. We coordinate next steps with the client to ensure safe and respectful closure." },
        { id: "5", title: "Data retention (30 days)", content: "Sensitive/raw identity assets used for AI twin workflows are retained for 30 days and then removed, unless a longer retention is required by a written agreement." },
        { id: "6", title: "Ownership / IP (no cross-client training)", content: "The client owns final deliverables created for them (unless agreed otherwise in writing). We do not use your identity assets to support other clients or for cross-client training." },
        { id: "7", title: "Identity safeguards (verified channels)", content: "We apply safeguards to reduce misuse, including use limited to verified/approved channels, controlled access to sensitive assets, and clear labeling/scope controls in internal delivery." },
        { id: "8", title: "Approval gate (daily approvals)", content: "Publishing is approval-gated. Daily approvals are required before content is published (where publishing is part of delivery). We also conduct bi-weekly or monthly improvement meetings." },
        { id: "9", title: "Restricted categories", content: "We do not support celebrity or politician cloning, deceptive impersonation/misinformation, or any use intended to manipulate or mislead audiences about identity." },
        { id: "10", title: "Questions or concerns", content: "If you have questions about consent scope, revocation, or safeguards, contact us at contact@example.test or via WhatsApp." },
    ];

    return (
        <section id="consent" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10">
            <div className="max-w-4xl mx-auto px-4">

                {/* 01 Hero */}
                <div className="mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-slate-800 mb-6">
                        <EditableText value={badgeText || defaultBadge} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                        <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h1>
                    <p className="text-sm font-mono text-slate-500 mb-6">Last updated: 01 January 2026</p>
                    <div className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} tag="p" />
                    </div>
                </div>

                {/* 02 Trust Callouts */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    <div className="p-6 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30 rounded-2xl flex items-start gap-4">
                        <FileSignature size={24} className="text-amber-600 mt-1 shrink-0" />
                        <div>
                            <h4 className="font-bold text-amber-900 dark:text-amber-200 text-sm mb-1">Strict Verification</h4>
                            <p className="text-sm text-amber-800 dark:text-amber-300 leading-relaxed">AI twin work requires KYC (Standard) + signed written consent from the identity owner.</p>
                        </div>
                    </div>
                    <div className="p-6 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 rounded-2xl flex items-start gap-4">
                        <Ban size={24} className="text-blue-600 mt-1 shrink-0" />
                        <div>
                            <h4 className="font-bold text-blue-900 dark:text-blue-200 text-sm mb-1">No Impersonation</h4>
                            <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">No celebrity/politician cloning. No deceptive impersonation allowed.</p>
                        </div>
                    </div>
                </div>

                {/* 04 Policy Accordions + Visuals Integrated */}
                <div className="space-y-4">
                    {policyPoints.map((point) => {
                        const isOpen = openItem === point.id;
                        return (
                            <div key={point.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm transition-all hover:border-blue-300 dark:hover:border-blue-700">
                                <button
                                    onClick={() => setOpenItem(isOpen ? null : point.id)}
                                    className="w-full flex items-center justify-between p-5 text-left"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                                            {point.id}
                                        </div>
                                        <span className={`font-bold ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                                            {point.title}
                                        </span>
                                    </div>
                                    <ChevronDown size={20} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                                </button>

                                <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <div className="p-5 pt-0 pl-[4.5rem]">
                                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                                            {point.content}
                                        </p>

                                        {/* Visual Integration: Scope Box */}
                                        {point.id === "3" && (
                                            <div className="mb-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
                                                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Verified Scope Fields</h5>
                                                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                                    {['Platforms', 'Duration', 'Formats', 'Purpose', 'Channels'].map(field => (
                                                        <div key={field} className="bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-100 dark:border-slate-700 text-center">
                                                            <span className="text-[10px] text-slate-400 block mb-1">Field</span>
                                                            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{field}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Visual Integration: Approval Workflow */}
                                        {point.id === "8" && (
                                            <div className="mb-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                                                <div className="flex flex-col items-center gap-2">
                                                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500">1</div>
                                                    <span className="text-xs font-bold text-slate-500">Draft Content</span>
                                                </div>
                                                <div className="h-0.5 w-12 bg-slate-300 dark:bg-slate-600 hidden md:block"></div>
                                                <div className="flex flex-col items-center gap-2">
                                                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 border-2 border-blue-500">2</div>
                                                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Daily Approval</span>
                                                </div>
                                                <div className="h-0.5 w-12 bg-slate-300 dark:bg-slate-600 hidden md:block"></div>
                                                <div className="flex flex-col items-center gap-2">
                                                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600">3</div>
                                                    <span className="text-xs font-bold text-green-600 dark:text-green-400">Publish</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* 07 Contact Card End */}
                <div className="mt-12 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="font-bold text-slate-900 dark:text-white mb-1">Questions about consent?</h3>
                        <p className="text-sm text-slate-500">Report a concern or verify a scope.</p>
                    </div>
                    <div className="flex gap-3">
                        <a href={ROUTES.WHATSAPP} className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-green-500 text-slate-700 dark:text-slate-200 font-bold rounded-xl transition-all">
                            <MessageCircle size={18} className="text-green-600" /> WhatsApp
                        </a>
                        <a href="mailto:contact@example.test" className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20">
                            <Mail size={18} /> Email Support
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ConsentPolicySection;
