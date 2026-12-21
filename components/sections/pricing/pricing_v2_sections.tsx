import React from 'react';
import Link from 'next/link';
import {
    ChevronDown, ChevronUp, ArrowRight,
    Camera, Mic, Video
} from 'lucide-react';
import {
    SectionProps, H2_STYLE, BTN_PRIMARY, BTN_OUTLINE,
    SECTION_SPACING
} from '../restored/shared-types';
import { EditableText } from '@/components/section-kit/editable-text';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';

// 1. Pricing Comparison Table
export const PricingComparisonTable: React.FC<SectionProps> = ({
    title, items, isEditing, onUpdate
}) => {
    // Items format expected: { feature: "Feature Name", starter: "Yes", growth: "Yes", scale: "Yes" }
    // Mobile accordion state
    const [openIndex, setOpenIndex] = React.useState<number | null>(null);

    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-950/50`}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className={H2_STYLE}>
                        <EditableText value={title || "Detailed Comparison"} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                </div>

                {/* Desktop View */}
                <div className="hidden lg:block overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                                <th className="p-6 text-left text-sm font-bold text-slate-500 uppercase tracking-widest w-1/3">Feature</th>
                                <th className="p-6 text-center text-lg font-bold text-slate-900 dark:text-white w-1/5">Starter</th>
                                <th className="p-6 text-center text-lg font-bold text-[var(--matte-blue)] w-1/5 bg-[var(--matte-blue)]/10 dark:bg-blue-900/10 border-x border-slate-200 dark:border-slate-800">Growth</th>
                                <th className="p-6 text-center text-lg font-bold text-slate-900 dark:text-white w-1/5">Scale</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {items?.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="p-6 text-slate-700 dark:text-slate-300 font-medium">
                                        <EditableText value={row.feature || ""} onChange={v => {
                                            const newItems = [...(items || [])];
                                            newItems[idx] = { ...row, feature: v };
                                            onUpdate?.('items', newItems);
                                        }} isEditing={isEditing} />
                                    </td>
                                    <td className="p-6 text-center text-slate-600 dark:text-slate-400">
                                        <EditableText value={row.starter || ""} onChange={v => {
                                            const newItems = [...(items || [])];
                                            newItems[idx] = { ...row, starter: v };
                                            onUpdate?.('items', newItems);
                                        }} isEditing={isEditing} />
                                    </td>
                                    <td className="p-6 text-center text-slate-900 dark:text-white font-semibold bg-blue-50/10 dark:bg-blue-900/5 border-x border-slate-100 dark:border-slate-800">
                                        <EditableText value={row.growth || ""} onChange={v => {
                                            const newItems = [...(items || [])];
                                            newItems[idx] = { ...row, growth: v };
                                            onUpdate?.('items', newItems);
                                        }} isEditing={isEditing} />
                                    </td>
                                    <td className="p-6 text-center text-slate-600 dark:text-slate-400">
                                        <EditableText value={row.scale || ""} onChange={v => {
                                            const newItems = [...(items || [])];
                                            newItems[idx] = { ...row, scale: v };
                                            onUpdate?.('items', newItems);
                                        }} isEditing={isEditing} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile View (Accordion) */}
                <div className="lg:hidden space-y-4">
                    {items?.map((row, idx) => (
                        <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                className="w-full flex items-center justify-between p-4 text-left font-semibold text-slate-900 dark:text-white"
                            >
                                <span>{row.feature || ""}</span>
                                {openIndex === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </button>
                            {openIndex === idx && (
                                <div className="p-4 pt-0 text-sm border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
                                    <div className="grid grid-cols-3 gap-4 py-4 text-center">
                                        <div>
                                            <div className="text-xs text-slate-500 uppercase mb-1">Starter</div>
                                            <div className="font-medium">{row.starter || ""}</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-[var(--matte-blue)] uppercase mb-1 font-bold">Growth</div>
                                            <div className="font-bold">{row.growth || ""}</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-slate-500 uppercase mb-1">Scale</div>
                                            <div className="font-medium">{row.scale || ""}</div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// 2. Setup & Recording Info
export const SetupRecordingInfo: React.FC<SectionProps> = ({
    title, items, isEditing, onUpdate
}) => {
    return (
        <section className={`${SECTION_SPACING} border-t border-slate-200 dark:border-slate-800 relative overflow-hidden`}>
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-30 z-0"></div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                {title && (
                    <div className="text-center mb-16">
                        <h2 className={H2_STYLE}>
                            <EditableText value={title} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                        </h2>
                    </div>
                )}
                <div className="grid md:grid-cols-3 gap-8">
                    {items?.map((item, idx) => {
                        const Icon = idx === 0 ? Video : (idx === 1 ? Mic : Camera);
                        return (
                            <div key={idx} className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
                                <div className="w-14 h-14 bg-[var(--matte-blue)]/10 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-[var(--matte-blue)] dark:text-blue-400 mb-6">
                                    <Icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                                    <EditableText value={item.title || ""} onChange={v => {
                                        const newItems = [...(items || [])];
                                        newItems[idx] = { ...item, title: v };
                                        onUpdate?.('items', newItems);
                                    }} isEditing={isEditing} />
                                </h3>
                                <div className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    <EditableText value={item.description || ""} onChange={v => {
                                        const newItems = [...(items || [])];
                                        newItems[idx] = { ...item, description: v };
                                        onUpdate?.('items', newItems);
                                    }} isEditing={isEditing} />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
};

// 3. Optional Add-ons Grid
export const OptionalAddonsGrid: React.FC<SectionProps> = ({
    title, items, isEditing, onUpdate
}) => {
    return (
        <section className={SECTION_SPACING}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className={H2_STYLE}>
                        <EditableText value={title || "Optional Add-ons"} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items?.map((addon, idx) => (
                        <div key={idx} className="group p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 bg-white dark:bg-slate-900 transition-all shadow-sm hover:shadow-md">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                    <EditableText value={addon.title || ""} onChange={v => {
                                        const newItems = [...(items || [])];
                                        newItems[idx] = { ...addon, title: v };
                                        onUpdate?.('items', newItems);
                                    }} isEditing={isEditing} />
                                </h3>
                                <div className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${addon.isActive !== false ? 'bg-[var(--matte-green)]/10 text-[var(--matte-green)]' : 'bg-slate-100 text-slate-500'}`}>
                                    {addon.isActive !== false ? 'Available' : 'Coming Soon'}
                                </div>
                            </div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 min-h-[40px]">
                                <EditableText value={addon.description || ""} onChange={v => {
                                    const newItems = [...(items || [])];
                                    newItems[idx] = { ...addon, description: v };
                                    onUpdate?.('items', newItems);
                                }} isEditing={isEditing} />
                            </p>
                            <div className="font-medium text-slate-900 dark:text-white border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center justify-between">
                                <span>Price</span>
                                <span className="font-bold">
                                    <EditableText value={addon.price || ""} onChange={v => {
                                        const newItems = [...(items || [])];
                                        newItems[idx] = { ...addon, price: v };
                                        onUpdate?.('items', newItems);
                                    }} isEditing={isEditing} />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// 4. Lead-to-Meet Redirect Block
export const LeadToMeetRedirect: React.FC<SectionProps> = ({
    title, subtitle, ctaPrimaryLabel, ctaPrimaryLink, ctaSecondaryLabel, isEditing, onUpdate, whatsappLink
}) => {
    return (
        <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden rounded-3xl mx-4 lg:mx-8 mb-24">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--matte-blue)] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--matte-blue)]/20 text-blue-300 text-xs font-bold uppercase tracking-widest mb-6 border border-[var(--matte-blue)]/30">
                    Not looking for content?
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                    <EditableText value={title || "Need Meetings Instead?"} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                </h2>
                <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                    <EditableText value={subtitle || "If your primary goal is booked sales calls, our Lead-to-Meet System might be the better fit."} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link href={ctaPrimaryLink || "/services/lead-to-meet-system"} className={BTN_PRIMARY}>
                        {ctaPrimaryLabel || "View Lead-to-Meet System"} <ArrowRight size={18} />
                    </Link>
                    <a href={whatsappLink || getWhatsAppLink(WHATSAPP_MESSAGES.PRICING_HELP)} target="_blank" rel="noreferrer" className={BTN_OUTLINE + " border-white/20 text-white hover:bg-white/10"}>
                        {ctaSecondaryLabel || "Talk on WhatsApp"}
                    </a>
                </div>
            </div>
        </section>
    );
};
