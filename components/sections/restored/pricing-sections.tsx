"use client";

import React from 'react';
import Link from 'next/link';
import ShivAstraLogo from '../../ShivAstraLogo';
import { PricingWorkflowBg } from './workflow-overlay';
import {
    Phone, MessageCircle, Database, CheckCircle
} from 'lucide-react';
import {
    SectionProps, H1_STYLE, BODY_STYLE, BTN_PRIMARY, BTN_SECONDARY,
    SECTION_SPACING, BADGE_STYLE
} from './shared-types';
import { EditableText } from '@/components/section-kit/editable-text';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';

// 1. Pricing Hero Section
export const PricingHeroSection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, ctaPrimaryLabel, ctaSecondaryLabel, ctaSecondaryLink, onContactClick, whatsappLink
}) => {
    return (
        <section id="pricing" className={`relative pt - 32 pb - 24 lg: pt - 48 lg: pb - 32 overflow - hidden z - 10`}>
            <PricingWorkflowBg />
            <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                {badgeText && (
                    <div className={`mb - 8 ${BADGE_STYLE} `}>
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--matte-blue)] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--matte-blue)]"></span>
                        </span>
                        <span>{badgeText}</span>
                    </div>
                )}
                <h1 className={H1_STYLE + " mb-6"}>
                    <span dangerouslySetInnerHTML={{ __html: title || '' }} />
                </h1>
                <p className={BODY_STYLE + " max-w-2xl mx-auto mb-10"}>
                    {subtitle}
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button onClick={onContactClick} className={BTN_PRIMARY}>
                        <Phone size={18} /> {ctaPrimaryLabel}
                    </button>
                    <a href={whatsappLink || ctaSecondaryLink || getWhatsAppLink(WHATSAPP_MESSAGES.PRICING_HELP)} target="_blank" rel="noreferrer" className={BTN_SECONDARY}>
                        <MessageCircle size={18} /> {ctaSecondaryLabel}
                    </a>
                </div>
            </div>
        </section>
    );
};

// 2. Setup Fee Strip
export const SetupFeeStrip: React.FC<SectionProps> = ({ title, items }) => {
    return (
        <section className="py-12 bg-slate-900 dark:bg-slate-950 border-y border-slate-800 relative z-20">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[var(--matte-blue)] rounded-full flex items-center justify-center text-white shrink-0">
                        <Database size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">{title}</h3>
                    </div>
                </div>
                <div className="h-8 w-px bg-slate-700 hidden md:block"></div>
                <div className="flex flex-wrap justify-center gap-6">
                    {items?.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                            <CheckCircle size={16} className="text-[var(--matte-green)]" />
                            <span>{item.itemTitle}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

// 3. Pricing Table Section
export const PricingTableSection: React.FC<SectionProps> = ({
    items, footerNote, onContactClick, popularBadgeText, isEditing, onUpdate
}) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10 overflow-hidden`} style={{ display: 'block' }}>
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
                <ShivAstraLogo mode="monochrome" className="w-[1000px] h-[1000px] -translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-3 gap-8">
                    {items?.map((plan, idx) => {
                        const isGrowth = plan.itemTitle === 'Growth';
                        return (
                            <div key={idx} className={`relative flex flex-col bg-white dark:bg-slate-900 border ${isGrowth ? 'border-[var(--matte-blue)] ring-2 ring-[var(--matte-blue)]/20 z-10 shadow-2xl scale-[1.02]' : 'border-slate-200 dark:border-slate-800 shadow-xl'} rounded-2xl overflow-hidden min-h-[400px]`}>
                                {isGrowth && (
                                    <div className="bg-[var(--matte-blue)] text-white text-xs font-bold uppercase tracking-widest text-center py-1">
                                        <EditableText value={popularBadgeText || "Most Popular"} onChange={v => onUpdate?.('popularBadgeText', v)} isEditing={isEditing} />
                                    </div>
                                )}
                                <div className="p-8 border-b border-slate-100 dark:border-slate-800">
                                    <h3 className="text-lg font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                        {plan.itemTitle}
                                    </h3>
                                    <div className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                                        {plan.itemValue}
                                    </div>
                                    {/* Simplified Button Logic with Link Support */}
                                    {(() => {
                                        const href = plan.linkUrl || plan.ctaLink;
                                        return href ? (
                                            <Link href={href} className="w-full py-3 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white rounded-xl font-bold inline-flex items-center justify-center">
                                                {plan.itemLink || "Get Started"}
                                            </Link>
                                        ) : (
                                            <button onClick={onContactClick} className="w-full py-3 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white rounded-xl font-bold">
                                                {plan.itemLink || "Get Started"}
                                            </button>
                                        );
                                    })()}
                                </div>
                                <div className="p-8 flex-1 bg-slate-50/50 dark:bg-slate-900/50">
                                    <div className="space-y-4">
                                        {plan.itemItems?.map((feature: any, i: number) => {
                                            const featureText = typeof feature === 'string' ? feature : feature?.text || '';
                                            return (
                                                <div key={i} className="flex items-start gap-3 text-sm">
                                                    <CheckCircle size={16} className="text-[var(--matte-blue)] shrink-0 mt-0.5" />
                                                    <span className="text-slate-600 dark:text-slate-300">
                                                        {featureText.replace(/\*\*/g, '')}
                                                    </span>
                                                </div>
                                            );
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
                            <EditableText value={footerNote || ''} onChange={v => onUpdate?.('footerNote', v)} isEditing={isEditing} />
                        </p>
                    </div>
                )}
            </div>
        </section >
    )
}
