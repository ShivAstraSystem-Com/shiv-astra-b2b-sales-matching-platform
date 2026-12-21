"use client";

import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { StandardDotGrid } from '@/components/sections/studio/shared/workflow-overlay';
import { Unplug, Home, MessageCircle, ArrowLeft } from 'lucide-react';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';

const NotFoundSection: React.FC<SectionProps> = ({
    title, subtitle, isEditing, onUpdate
}) => {
    const defaultTitle = "This Page Doesn’t Exist.";
    const defaultSubtitle = "The link may be broken, or the page may have moved. Let’s get you back to the right path.";

    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 relative z-10 overflow-hidden">
            <StandardDotGrid />

            <div className="max-w-3xl mx-auto px-4 relative z-10 flex flex-col items-center text-center">

                {/* 01 Main Element: Broken Node Icon */}
                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-8 border border-slate-200 dark:border-slate-700 shadow-sm">
                    <Unplug size={32} className="text-slate-400" />
                </div>

                {/* 01/Copy Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest border border-slate-200 dark:border-slate-700 mb-6">
                    LOST ROUTE • SYSTEM NOT FOUND
                </div>

                {/* Copy H1 */}
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                    <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                </h2>

                {/* Copy Subtext */}
                <div className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-lg leading-relaxed">
                    <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} tag="p" />
                </div>

                {/* 02 Primary Actions */}
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
                    <button
                        onClick={() => window.location.href = '/'}
                        className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white rounded-xl font-bold transition-all hover:-translate-y-0.5 shadow-lg shadow-[var(--matte-blue)]/20"
                    >
                        <Home size={20} /> Go to Home
                    </button>
                    <button
                        onClick={() => window.location.href = '/contact'}
                        className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold transition-all"
                    >
                        Contact Support
                    </button>
                </div>

                {/* 03 Secondary Action */}
                <a
                    href={getWhatsAppLink(WHATSAPP_MESSAGES.CANT_FIND_INFO)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-[var(--matte-green)] hover:text-[#185528] font-medium mb-12 transition-colors"
                >
                    <MessageCircle size={18} /> <span>Need quick help? Message us on WhatsApp.</span>
                </a>

                {/* 04 Quick Links */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-12 w-full max-w-2xl border-t border-slate-200 dark:border-slate-800 pt-10 mb-10">
                    {[
                        { label: 'Services', href: '/services' },
                        { label: 'Pricing', href: '/pricing/content-system' },
                        { label: 'Agent', href: '/agent' },
                        { label: 'Contact', href: '/contact' }
                    ].map((item) => (
                        <a key={item.label} href={item.href} className="text-sm font-medium text-slate-500 hover:text-[var(--matte-blue)] dark:text-slate-400 dark:hover:text-[var(--matte-blue)] transition-colors">
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* 06 Micro UX - Back Link */}
                <button onClick={() => window.history.back()} className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-medium mb-8 flex items-center gap-1">
                    <ArrowLeft size={14} /> Go back
                </button>

                {/* 05 Optional System Line */}
                <p className="text-xs text-slate-400 font-mono opacity-60">
                    “Structured systems don’t break—routes sometimes do.”
                </p>

            </div>
        </section>
    )
}

export default NotFoundSection;
