
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableImage } from '@/components/section-kit/editable-image';
import { ArrowRight } from 'lucide-react';
import { HeroWorkflowBg } from '@/components/visuals/workflow-overlay';

const BTN_PRIMARY = "group inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--matte-blue)] hover:bg-[var(--matte-blue)]/90 text-white font-bold transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[var(--matte-blue)]/20";
const BTN_OUTLINE = "inline-flex items-center justify-center px-8 py-4 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-900 transition-all transform hover:-translate-y-0.5";

export const LtmHero: React.FC<SectionProps> = ({
    title, subtitle, clarityLine, ctaPrimaryLabel, ctaPrimaryLink, ctaSecondaryLabel, ctaSecondaryLink, bgVisual, isEditing, onUpdate
}) => {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white dark:bg-slate-950 pt-20">
            <HeroWorkflowBg />
            {/* Background Visual - Subtle Grid */}
            <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#64748b_1px,transparent_1px)] bg-[length:32px_32px]"></div>

            {/* Optional Background Image Override */}
            {bgVisual && (
                <div className="absolute inset-0 z-0 w-full h-full">
                    <EditableImage
                        src={bgVisual}
                        alt="Hero Background"
                        onUpdate={(v: string) => onUpdate?.('bgVisual', v)}
                        isEditing={isEditing}
                        className="object-cover w-full h-full opacity-20"
                    />
                </div>
            )}

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                {/* H1 Title */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-8 leading-[1.1]">
                    <EditableText
                        value={title || "Conversations.\nNot just leads."}
                        onChange={(v) => onUpdate?.('title', v)}
                        isEditing={isEditing}
                    />
                </h1>

                {/* Subtitle */}
                <div className="max-w-2xl mx-auto mb-12">
                    <EditableText
                        value={subtitle || "Stop chasing ghost leads. Build a system that turns market demand into actual sales conversations."}
                        onChange={(v) => onUpdate?.('subtitle', v)}
                        isEditing={isEditing}
                        className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-light"
                        tag="p"
                    />
                </div>

                {/* Micro Clarity Line */}
                {clarityLine && (
                    <div className="mb-10 text-sm font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        <EditableText
                            value={clarityLine}
                            onChange={(v) => onUpdate?.('clarityLine', v)}
                            isEditing={isEditing}
                        />
                    </div>
                )}

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href={ctaPrimaryLink || "#contact"}
                        title="Primary CTA"
                        className={BTN_PRIMARY}
                    >
                        <EditableText
                            value={ctaPrimaryLabel || "Start your system"}
                            onChange={v => onUpdate?.('ctaPrimaryLabel', v)}
                            isEditing={isEditing}
                            tag="span"
                        />
                        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>

                    <a
                        href={ctaSecondaryLink || "#"}
                        title="Secondary CTA"
                        className={BTN_OUTLINE}
                    >
                        <EditableText
                            value={ctaSecondaryLabel || "See the map"}
                            onChange={v => onUpdate?.('ctaSecondaryLabel', v)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </a>
                </div>
            </div>
        </section>
    );
};
