import React from 'react';
import { ArrowRight, CheckCircle, XCircle, Info, Phone, MessageCircle, HelpCircle, ArrowDown } from 'lucide-react';
import {
    SectionProps, H1_STYLE, H2_STYLE, H3_STYLE, BODY_STYLE,
    BTN_PRIMARY, BTN_SECONDARY, BTN_OUTLINE, SECTION_SPACING
} from '../restored/shared-types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';
import { HeroWorkflowBg } from '../restored/workflow-overlay';
import Link from 'next/link';

/* -------------------------------------------------------------------------- */
/*                 1. Services Hero – System Orientation                      */
/* -------------------------------------------------------------------------- */
export const ServicesHeroOrientation: React.FC<SectionProps> = ({
    title, subtitle, badgeText, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-24 lg:py-32 overflow-hidden bg-slate-50 dark:bg-slate-950">
            <HeroWorkflowBg />
            <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                {badgeText && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--matte-blue)]/10 dark:bg-blue-900/30 text-[var(--matte-blue)] dark:text-blue-300 text-xs font-bold uppercase tracking-widest mb-6">
                        <EditableText value={badgeText} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                    </div>
                )}
                <h1 className={H1_STYLE + " mb-6"}>
                    <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                </h1>
                <div className={BODY_STYLE + " max-w-2xl mx-auto"}>
                    <EditableText value={subtitle || ''} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                </div>
            </div>
        </section>
    );
};

/* -------------------------------------------------------------------------- */
/*              2. Problem Split – Visibility vs Conversations               */
/* -------------------------------------------------------------------------- */
export const ProblemSplit: React.FC<SectionProps> = ({
    title, leftTitle, leftDescription, rightTitle, rightDescription,
    leftItems, rightItems, leftCtaLabel, rightCtaLabel, leftCtaLink, rightCtaLink,
    isEditing, onUpdate, onContactClick
}) => {
    const renderList = (items: any[], updateKey: string) => (
        <EditableRepeater
            items={items || []}
            onUpdate={(newItems) => onUpdate?.(updateKey, newItems)}
            isEditing={isEditing}
            newItemTemplate={{ text: "New point" }}
            renderItem={(item: any) => (
                <div className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <span className="text-red-400 mt-1">×</span>
                    <span>{item.text}</span>
                </div>
            )}
        />
    );

    return (
        <section className={SECTION_SPACING + " bg-white dark:bg-slate-900"}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className={H2_STYLE}>
                        <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Card: Visibility */}
                    <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
                        <h3 className={H3_STYLE + " mb-4"}>
                            <EditableText value={leftTitle || ''} onChange={v => onUpdate?.('leftTitle', v)} isEditing={isEditing} />
                        </h3>
                        <p className={BODY_STYLE + " mb-8 text-base"}>
                            <EditableText value={leftDescription || ''} onChange={v => onUpdate?.('leftDescription', v)} isEditing={isEditing} />
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2">This usually looks like:</li>
                            {renderList(leftItems || [], 'leftItems')}
                        </ul>
                        <Link href={leftCtaLink || '#'} className="text-[var(--matte-blue)] font-bold hover:underline flex items-center gap-1">
                            <EditableText value={leftCtaLabel || 'Start here'} onChange={v => onUpdate?.('leftCtaLabel', v)} isEditing={isEditing} /> <ArrowRight size={16} />
                        </Link>
                    </div>

                    {/* Right Card: Conversations */}
                    <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-green-200 dark:hover:border-green-800 transition-colors">
                        <h3 className={H3_STYLE + " mb-4"}>
                            <EditableText value={rightTitle || ''} onChange={v => onUpdate?.('rightTitle', v)} isEditing={isEditing} />
                        </h3>
                        <p className={BODY_STYLE + " mb-8 text-base"}>
                            <EditableText value={rightDescription || ''} onChange={v => onUpdate?.('rightDescription', v)} isEditing={isEditing} />
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2">This usually looks like:</li>
                            {renderList(rightItems || [], 'rightItems')}
                        </ul>
                        <Link href={rightCtaLink || '#'} className="text-[var(--matte-green)] font-bold hover:underline flex items-center gap-1">
                            <EditableText value={rightCtaLabel || 'Start here'} onChange={v => onUpdate?.('rightCtaLabel', v)} isEditing={isEditing} /> <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

/* -------------------------------------------------------------------------- */
/*               3. System Overview – Content System                          */
/* -------------------------------------------------------------------------- */
export const SystemOverviewContent: React.FC<SectionProps> = ({
    title, subtitle, items, rightItems, ctaPrimaryLabel, ctaPrimaryLink,
    isEditing, onUpdate
}) => {
    return (
        <section className={SECTION_SPACING + " bg-slate-50 dark:bg-slate-950"}>
            <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <div className="inline-block px-3 py-1 rounded bg-[var(--matte-blue)]/10 dark:bg-blue-900 text-[var(--matte-blue)] dark:text-blue-300 text-xs font-bold uppercase mb-6">
                        Content System
                    </div>
                    <h2 className={H2_STYLE + " mb-6"}>
                        <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                    <div className={BODY_STYLE + " mb-10"}>
                        <EditableText value={subtitle || ''} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                    </div>
                    <Link href={ctaPrimaryLink || '/services/content-system'} className={BTN_OUTLINE}>
                        <EditableText value={ctaPrimaryLabel || 'Explore System'} onChange={v => onUpdate?.('ctaPrimaryLabel', v)} isEditing={isEditing} />
                    </Link>
                </div>
                <div className="grid sm:grid-cols-2 gap-8">
                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Clarity</h4>
                        <EditableRepeater
                            items={items || []}
                            onUpdate={(newItems) => onUpdate?.('items', newItems)}
                            isEditing={isEditing}
                            newItemTemplate={{ text: "New clarity point" }}
                            renderItem={(item: any) => (
                                <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400 mb-2">
                                    <CheckCircle size={14} className="text-[var(--matte-blue)] mt-1 shrink-0" />
                                    <span>{item.text}</span>
                                </div>
                            )}
                        />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Delivery</h4>
                        <EditableRepeater
                            items={rightItems || []}
                            onUpdate={(newItems) => onUpdate?.('rightItems', newItems)}
                            isEditing={isEditing}
                            newItemTemplate={{ text: "New delivery point" }}
                            renderItem={(item: any) => (
                                <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400 mb-2">
                                    <CheckCircle size={14} className="text-[var(--matte-blue)] mt-1 shrink-0" />
                                    <span>{item.text}</span>
                                </div>
                            )}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

/* -------------------------------------------------------------------------- */
/*               4. System Overview – Lead-to-Meet                            */
/* -------------------------------------------------------------------------- */
export const SystemOverviewLtm: React.FC<SectionProps> = ({
    title, subtitle, items, rightItems, ctaPrimaryLabel, ctaPrimaryLink, ctaSecondaryLabel, ctaSecondaryLink,
    isEditing, onUpdate
}) => {
    return (
        <section className={SECTION_SPACING + " bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800"}>
            <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1 grid sm:grid-cols-2 gap-8">
                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Positioning</h4>
                        <EditableRepeater
                            items={items || []}
                            onUpdate={(newItems) => onUpdate?.('items', newItems)}
                            isEditing={isEditing}
                            newItemTemplate={{ text: "New positioning point" }}
                            renderItem={(item: any) => (
                                <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400 mb-2">
                                    <CheckCircle size={14} className="text-[var(--matte-green)] mt-1 shrink-0" />
                                    <span>{item.text}</span>
                                </div>
                            )}
                        />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Differentiation</h4>
                        <EditableRepeater
                            items={rightItems || []}
                            onUpdate={(newItems) => onUpdate?.('rightItems', newItems)}
                            isEditing={isEditing}
                            newItemTemplate={{ text: "New diff point" }}
                            renderItem={(item: any) => (
                                <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400 mb-2">
                                    <CheckCircle size={14} className="text-[var(--matte-green)] mt-1 shrink-0" />
                                    <span>{item.text}</span>
                                </div>
                            )}
                        />
                    </div>
                </div>
                <div className="order-1 lg:order-2">
                    <div className="inline-block px-3 py-1 rounded bg-[var(--matte-green)]/10 dark:bg-green-900 text-[var(--matte-green)] dark:text-green-300 text-xs font-bold uppercase mb-6">
                        Lead-to-Meet System
                    </div>
                    <h2 className={H2_STYLE + " mb-6"}>
                        <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                    <div className={BODY_STYLE + " mb-10"}>
                        <EditableText value={subtitle || ''} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                    </div>
                    <div className="flex gap-4">
                        <Link href={ctaPrimaryLink || '/services/lead-to-meet-system'} className={BTN_OUTLINE}>
                            <EditableText value={ctaPrimaryLabel || 'Explore System'} onChange={v => onUpdate?.('ctaPrimaryLabel', v)} isEditing={isEditing} />
                        </Link>
                        {ctaSecondaryLabel && (
                            <a href={ctaSecondaryLink || '#'} target="_blank" className="font-bold text-slate-600 dark:text-slate-400 hover:text-[var(--matte-blue)] flex items-center px-4">
                                <EditableText value={ctaSecondaryLabel} onChange={v => onUpdate?.('ctaSecondaryLabel', v)} isEditing={isEditing} />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

/* -------------------------------------------------------------------------- */
/*               5. Free Match – Bridge Explanation                           */
/* -------------------------------------------------------------------------- */
export const FreeMatchBridge: React.FC<SectionProps> = ({
    title, subtitle, items, rightItems, ctaPrimaryLabel, ctaPrimaryLink,
    isEditing, onUpdate
}) => {
    return (
        <section className="py-20 bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800">
            <div className="max-w-4xl mx-auto px-4 text-center mb-12">
                <h2 className={H2_STYLE + " mb-4"}>
                    <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                </h2>
                <div className={BODY_STYLE}>
                    <EditableText value={subtitle || ''} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                </div>
            </div>
            <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-12">
                <div className="bg-white dark:bg-slate-900 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                    <h4 className="font-bold text-slate-400 uppercase text-xs tracking-widest mb-6">What it is</h4>
                    <EditableRepeater
                        items={items || []}
                        onUpdate={(newItems) => onUpdate?.('items', newItems)}
                        isEditing={isEditing}
                        newItemTemplate={{ text: "New point" }}
                        renderItem={(item: any) => (
                            <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300 mb-3">
                                <CheckCircle size={16} className="text-[var(--matte-blue)] mt-1 shrink-0" />
                                <span>{item.text}</span>
                            </div>
                        )}
                    />
                </div>
                <div className="bg-white dark:bg-slate-900 p-8 rounded-xl border border-slate-200 dark:border-slate-800 opacity-75">
                    <h4 className="font-bold text-slate-400 uppercase text-xs tracking-widest mb-6">What it is NOT</h4>
                    <EditableRepeater
                        items={rightItems || []}
                        onUpdate={(newItems) => onUpdate?.('rightItems', newItems)}
                        isEditing={isEditing}
                        newItemTemplate={{ text: "New point" }}
                        renderItem={(item: any) => (
                            <div className="flex items-start gap-3 text-slate-500 dark:text-slate-500 mb-3">
                                <XCircle size={16} className="text-slate-400 mt-1 shrink-0" />
                                <span>{item.text}</span>
                            </div>
                        )}
                    />
                </div>
            </div>
            <div className="text-center mt-12">
                <a href={ctaPrimaryLink || '#'} target="_blank" className={BTN_OUTLINE}>
                    <EditableText value={ctaPrimaryLabel || 'Application Form'} onChange={v => onUpdate?.('ctaPrimaryLabel', v)} isEditing={isEditing} />
                </a>
            </div>
        </section>
    );
};

/* -------------------------------------------------------------------------- */
/*               6. Systems Flow – How They Work Together                     */
/* -------------------------------------------------------------------------- */
export const SystemsFlow: React.FC<SectionProps> = ({
    title, items, footerNote, isEditing, onUpdate
}) => {
    return (
        <section className={SECTION_SPACING + " bg-white dark:bg-slate-900"}>
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className={H2_STYLE + " mb-16"}>
                    <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                </h2>

                <div className="relative">
                    {/* Vertical connecting line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 -translate-x-1/2 z-0 hidden md:block"></div>

                    <div className="space-y-12 relative z-10">
                        {items?.map((step: any, idx: number) => (
                            <div key={idx} className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-xl mx-auto relative shadow-sm">
                                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-bold px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                                    Step {idx + 1}
                                </span>
                                <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-2">
                                    {isEditing ? <EditableText value={step.title || ''} onChange={v => {
                                        const newItems = [...(items || [])];
                                        newItems[idx] = { ...newItems[idx], title: v };
                                        onUpdate?.('items', newItems);
                                    }} isEditing={isEditing} tag="span" /> : step.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400">
                                    {isEditing ? <EditableText value={step.description || ''} onChange={v => {
                                        const newItems = [...(items || [])];
                                        newItems[idx] = { ...newItems[idx], description: v };
                                        onUpdate?.('items', newItems);
                                    }} isEditing={isEditing} tag="span" /> : step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 text-slate-400 text-sm">
                    <EditableText value={footerNote || ''} onChange={v => onUpdate?.('footerNote', v)} isEditing={isEditing} />
                </div>
            </div>
        </section>
    );
};

/* -------------------------------------------------------------------------- */
/*               7. Starting Point – Decision Guide                           */
/* -------------------------------------------------------------------------- */
export const DecisionGuide: React.FC<SectionProps> = ({
    title, leftTitle, rightTitle, leftItems, rightItems, footerNote,
    isEditing, onUpdate
}) => {
    return (
        <section className="py-20 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className={H2_STYLE}>
                        <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    {/* System 1 */}
                    <div className="p-8">
                        <h3 className="font-bold text-xl text-[var(--matte-blue)] mb-6 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-[var(--matte-blue)]/10 flex items-center justify-center text-sm">1</span>
                            <EditableText value={leftTitle || ''} onChange={v => onUpdate?.('leftTitle', v)} isEditing={isEditing} />
                        </h3>
                        <EditableRepeater
                            items={leftItems || []}
                            onUpdate={(newItems) => onUpdate?.('leftItems', newItems)}
                            isEditing={isEditing}
                            newItemTemplate={{ text: "New condition" }}
                            renderItem={(item: any) => (
                                <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300 mb-3 text-sm">
                                    <span className="text-[var(--matte-blue)]/70">•</span>
                                    <span>{item.text}</span>
                                </div>
                            )}
                        />
                    </div>
                    {/* System 2 */}
                    <div className="p-8 border-l border-slate-200 dark:border-slate-800">
                        <h3 className="font-bold text-xl text-[var(--matte-green)] mb-6 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-[var(--matte-green)]/10 flex items-center justify-center text-sm">2</span>
                            <EditableText value={rightTitle || ''} onChange={v => onUpdate?.('rightTitle', v)} isEditing={isEditing} />
                        </h3>
                        <EditableRepeater
                            items={rightItems || []}
                            onUpdate={(newItems) => onUpdate?.('rightItems', newItems)}
                            isEditing={isEditing}
                            newItemTemplate={{ text: "New condition" }}
                            renderItem={(item: any) => (
                                <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300 mb-3 text-sm">
                                    <span className="text-[var(--matte-green)]/70">•</span>
                                    <span>{item.text}</span>
                                </div>
                            )}
                        />
                    </div>
                </div>
                <div className="text-center mt-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 max-w-2xl mx-auto">
                    <HelpCircle className="mx-auto text-slate-400 mb-2" size={24} />
                    <p className="text-slate-600 dark:text-slate-400 italic">
                        <EditableText value={footerNote || ''} onChange={v => onUpdate?.('footerNote', v)} isEditing={isEditing} />
                    </p>
                </div>
            </div>
        </section>
    );
};

/* -------------------------------------------------------------------------- */
/*               8. Services Final CTA                                        */
/* -------------------------------------------------------------------------- */
export const ServicesFinalCta: React.FC<SectionProps> = ({
    title, ctaPrimaryLabel, ctaPrimaryLink, ctaSecondaryLabel, ctaSecondaryLink, footerNote,
    isEditing, onUpdate, onContactClick
}) => {
    return (
        <section className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className={H2_STYLE + " mb-10"}>
                    <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href={ctaPrimaryLink || '/services/content-system'} className={BTN_PRIMARY}>
                        <EditableText value={ctaPrimaryLabel || 'Content System'} onChange={v => onUpdate?.('ctaPrimaryLabel', v)} isEditing={isEditing} />
                    </Link>
                    <Link href={ctaSecondaryLink || '/services/lead-to-meet-system'} className={BTN_SECONDARY}>
                        <EditableText value={ctaSecondaryLabel || 'Lead-to-Meet System'} onChange={v => onUpdate?.('ctaSecondaryLabel', v)} isEditing={isEditing} />
                    </Link>
                    <a href={getWhatsAppLink(WHATSAPP_MESSAGES.SERVICES_CHOOSER)} target="_blank" className={BTN_OUTLINE}>
                        <MessageCircle size={18} /> WhatsApp
                    </a>
                </div>
                <p className="text-slate-400 text-sm mt-8">
                    <EditableText value={footerNote || ''} onChange={v => onUpdate?.('footerNote', v)} isEditing={isEditing} />
                </p>
            </div>
        </section>
    );
};
