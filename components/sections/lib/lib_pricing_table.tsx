import React from 'react';
import Link from 'next/link';
import { SectionProps } from '@/components/section-kit/types';
import { Check, Minus } from 'lucide-react';
import ShivAstraLogo from '@/components/ShivAstraLogo';

import { EditableText } from '@/components/section-kit/editable-text';

const SECTION_SPACING = "py-24";


export const PricingTable: React.FC<SectionProps & { onContactClick?: () => void }> = ({ title, subtitle, items, footerNote, isEditing, onUpdate, onContactClick }) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10 overflow-hidden`}>
            {/* Branding Watermark */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
                <ShivAstraLogo mode="monochrome" className="w-[1000px] h-[1000px] -translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                {(title || subtitle) && (
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        {title && (
                            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-6 leading-tight">
                                <EditableText
                                    value={title}
                                    onChange={(value) => onUpdate?.('title', value)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </h2>
                        )}
                        {subtitle && (
                            <div className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                                <EditableText
                                    value={subtitle}
                                    onChange={(value) => onUpdate?.('subtitle', value)}
                                    isEditing={isEditing}
                                    tag="p"
                                />
                            </div>
                        )}
                    </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items?.map((plan: { itemTitle?: string; itemValue?: string; itemLink?: string; itemItems?: string[]; ctaLink?: string; href?: string }, idx: number) => {
                        const isGrowth = plan.itemTitle === 'Growth';
                        return (
                            <div key={idx} className={`relative flex flex-col bg-white dark:bg-slate-900 border ${isGrowth ? 'border-blue-500 ring-2 ring-blue-500/20 z-10 shadow-2xl scale-[1.02]' : 'border-slate-200 dark:border-slate-800 shadow-xl'} rounded-2xl overflow-hidden`}>
                                {isGrowth && (
                                    <div className="bg-blue-600 text-white text-xs font-bold uppercase tracking-widest text-center py-1">
                                        Most Popular
                                    </div>
                                )}
                                <div className="p-8 border-b border-slate-100 dark:border-slate-800">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                        <EditableText
                                            value={plan.itemTitle || ''}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[idx] = { ...newItems[idx], itemTitle: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </h3>
                                    <div className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                                        <EditableText
                                            value={plan.itemValue || ''}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[idx] = { ...newItems[idx], itemValue: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="div"
                                        />
                                    </div>
                                    {(() => {
                                        const finalHref = plan.ctaLink || plan.href || `/payment?plan=${encodeURIComponent(plan.itemTitle || '')}`;
                                        const isContact = finalHref === '/contact' || finalHref === '/contact-us';

                                        if (isContact) {
                                            return (
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        if (onContactClick) onContactClick();
                                                    }}
                                                    className={`block w-full py-3 rounded-xl font-bold transition-all text-center ${isGrowth ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white'}`}
                                                >
                                                    <EditableText
                                                        value={plan.itemLink || "Talk to us"}
                                                        onChange={(val) => {
                                                            const newItems = [...(items || [])];
                                                            newItems[idx] = { ...newItems[idx], itemLink: val };
                                                            onUpdate?.('items', newItems);
                                                        }}
                                                        isEditing={isEditing}
                                                        tag="span"
                                                    />
                                                </button>
                                            )
                                        }

                                        return (
                                            <Link
                                                href={finalHref}
                                                className={`block w-full py-3 rounded-xl font-bold transition-all text-center ${isGrowth ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white'}`}
                                            >
                                                <EditableText
                                                    value={plan.itemLink || "Choose Plan"}
                                                    onChange={(val) => {
                                                        const newItems = [...(items || [])];
                                                        newItems[idx] = { ...newItems[idx], itemLink: val };
                                                        onUpdate?.('items', newItems);
                                                    }}
                                                    isEditing={isEditing}
                                                    tag="span"
                                                />
                                            </Link>
                                        )
                                    })()}
                                </div>
                                <div className="p-8 flex-1 bg-slate-50/50 dark:bg-slate-900/50">
                                    <div className="space-y-4">
                                        {plan.itemItems?.map((feature: string, i: number) => {
                                            const isHeader = feature.startsWith('**');
                                            const cleanFeature = feature.replace(/\*\*/g, '');

                                            if (isHeader) {
                                                return (
                                                    <div key={i} className="pt-4 pb-2 text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 dark:border-slate-800/50 mb-2">
                                                        <EditableText
                                                            value={cleanFeature}
                                                            onChange={(val) => {
                                                                const newItems = [...(items || [])];
                                                                const newFeatures = [...(newItems[idx].itemItems || [])];
                                                                newFeatures[i] = `**${val}`; // Re-apply header marker
                                                                newItems[idx] = { ...newItems[idx], itemItems: newFeatures };
                                                                onUpdate?.('items', newItems);
                                                            }}
                                                            isEditing={isEditing}
                                                            tag="span"
                                                        />
                                                    </div>
                                                )
                                            }

                                            return (
                                                <div key={i} className="flex items-start gap-3 text-sm">
                                                    {cleanFeature === '—' ? (
                                                        <Minus size={16} className="text-slate-300 shrink-0 mt-0.5" />
                                                    ) : (
                                                        <Check size={16} className={`shrink-0 mt-0.5 ${isGrowth ? 'text-blue-500' : 'text-slate-500 dark:text-slate-400'}`} />
                                                    )}
                                                    <span className={cleanFeature === '—' ? 'text-slate-400' : 'text-slate-600 dark:text-slate-300'}>
                                                        <EditableText
                                                            value={cleanFeature === '—' ? 'Not included' : cleanFeature}
                                                            onChange={(val) => {
                                                                const newItems = [...(items || [])];
                                                                const newFeatures = [...(newItems[idx].itemItems || [])];
                                                                newFeatures[i] = val === 'Not included' ? '—' : val;
                                                                newItems[idx] = { ...newItems[idx], itemItems: newFeatures };
                                                                onUpdate?.('items', newItems);
                                                            }}
                                                            isEditing={isEditing}
                                                            tag="span"
                                                        />
                                                    </span>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {footerNote && (
                    <div className="mt-12 text-center">
                        <p className="text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 inline-block px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800">
                            {footerNote}
                        </p>
                    </div>
                )}
            </div>
        </section>
    )
}

