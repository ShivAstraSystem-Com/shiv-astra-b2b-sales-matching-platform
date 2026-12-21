import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { ArrowRight, Target } from 'lucide-react';

const SECTION_SPACING = "py-20";
const H2_STYLE = "text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";

export const FreeMatchBridge: React.FC<SectionProps> = ({
    title, subtitle, ctaLabel, ctaUrl, footerNote, isEditing, onUpdate
}) => {
    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800`}>
            <div className="max-w-4xl mx-auto px-4 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2  rounded-full bg-[var(--matte-blue)]/5 dark:bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] text-xs font-bold uppercase tracking-widest border border-[var(--matte-blue)]/10 dark:border-[var(--matte-blue)]/20 mb-6">
                    <Target size={14} />
                    <span>One-Time Sampling</span>
                </div>

                <h2 className={H2_STYLE + " mb-4"}>
                    <EditableText value={title || "Try Our Free MSME Match"} onChange={(val) => onUpdate?.('title', val)} isEditing={isEditing} />
                </h2>
                <p className={BODY_STYLE + " mb-8 max-w-2xl mx-auto"}>
                    <EditableText value={subtitle || "Get one verified B2B lead match. No upsell, no follow-up. Just a clean introduction to see if our network fits your business."} onChange={(val) => onUpdate?.('subtitle', val)} isEditing={isEditing} tag="span" />
                </p>

                <a
                    href={ctaUrl || "/services/free-match"}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-[var(--matte-blue)]/30 dark:border-[var(--matte-blue)]/40 text-[var(--matte-blue)] hover:bg-[var(--matte-blue)]/5 dark:hover:bg-[var(--matte-blue)]/10 rounded-xl font-bold transition-all cursor-pointer"
                >
                    <EditableText value={ctaLabel || "Request Free Match"} onChange={(val) => onUpdate?.('ctaLabel', val)} isEditing={isEditing} tag="span" className="inline" />
                    <ArrowRight size={18} />
                </a>

                {footerNote && (
                    <p className="text-xs text-slate-500 dark:text-slate-500 mt-6">
                        <EditableText value={footerNote} onChange={(val) => onUpdate?.('footerNote', val)} isEditing={isEditing} tag="span" />
                    </p>
                )}
            </div>
        </section>
    );
};
