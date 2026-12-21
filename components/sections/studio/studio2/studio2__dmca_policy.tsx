import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { AlertTriangle, Scale, FileText, Mail, Ban, MessageCircle, Copyright } from 'lucide-react';

const DMCAPolicySection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, footerNote, isEditing, onUpdate
}) => {
    // defaults
    const defaultTitle = "DMCA / Copyright Notice";
    const defaultSubtitle = "How to report copyright concerns and how we respond.";
    const defaultBadge = "LEGAL / COPYRIGHT";
    const defaultLastUpdated = "Last updated: 01 January 2026";

    return (
        <section id="dmca" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10">
            <div className="max-w-4xl mx-auto px-4">

                {/* 01 Hero */}
                <div className="mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest border border-slate-200 dark:border-slate-700 mb-6">
                        <EditableText value={badgeText || defaultBadge} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                        <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h1>
                    <p className="text-sm font-mono text-slate-500 mb-6">
                        <EditableText value={footerNote || defaultLastUpdated} onChange={v => onUpdate?.('footerNote', v)} isEditing={isEditing} />
                    </p>
                    <div className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} tag="p" />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">

                    {/* 02 Block Report Issue */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                        <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-600 dark:text-red-400 mb-6">
                            <AlertTriangle size={24} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">1) Report an issue</h2>
                        <p className="text-sm text-slate-500 mb-6">What to include in your notice</p>

                        <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            <p>ShivAstra System respects intellectual property rights. If you believe content infringes your copyright, please email <strong className="text-slate-900 dark:text-white">contact@example.test</strong> with subject line: <span className="font-mono bg-slate-200 dark:bg-slate-800 px-1 rounded text-xs">“Copyright Notice — [Your Name]”</span></p>

                            <p className="font-bold text-slate-800 dark:text-slate-200 mt-4">Include the following:</p>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></div>
                                    <span>Your full name and contact details</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></div>
                                    <span>Link (URL) to the infringing material</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></div>
                                    <span>Identification of the original copyrighted work</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></div>
                                    <span>Statement of good-faith belief regarding unauthorized use</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></div>
                                    <span>Statement that information is accurate</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></div>
                                    <span>Proof of ownership or authority to act</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* 03 Block Response Process */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                        <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                            <Scale size={24} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">2) Our response process</h2>
                        <p className="text-sm text-slate-500 mb-6">What we do after receiving your notice</p>

                        <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            <p>After receiving your notice, we may:</p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                    <FileText size={18} className="text-blue-500 shrink-0 mt-0.5" />
                                    <span>Review the claim and the referenced material</span>
                                </li>
                                <li className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                    <Mail size={18} className="text-blue-500 shrink-0 mt-0.5" />
                                    <span>Request additional information if needed</span>
                                </li>
                                <li className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                    <Ban size={18} className="text-red-500 shrink-0 mt-0.5" />
                                    <span>Remove or restrict access to the material where appropriate</span>
                                </li>
                                <li className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                    <MessageCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                                    <span>Respond to you with next steps</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* 04 Contact Card Strong */}
                <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
                    {/* Decorative bg */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-white/10 rounded-lg">
                                <Copyright size={24} className="text-slate-300" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Contact Legal Team</h3>
                        </div>
                        <p className="text-slate-400 mb-6 max-w-sm">For copyright notices, IP concerns, and formal requests.</p>
                        <div className="text-xs font-mono text-slate-500 bg-slate-950/50 inline-block px-3 py-2 rounded-lg border border-slate-800">
                            Registered Address: 123 Business Park, Demo District, Demo City - 000000, India
                        </div>
                    </div>
                    <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <a href="mailto:contact@example.test" className="flex items-center justify-center gap-2 px-6 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition-colors shadow-lg shadow-white/10">
                            <Mail size={20} /> contact@example.test
                        </a>
                        <a href={ROUTES.WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-4 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 border border-slate-700 transition-colors">
                            <MessageCircle size={20} className="text-green-500" /> WhatsApp
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default DMCAPolicySection;
