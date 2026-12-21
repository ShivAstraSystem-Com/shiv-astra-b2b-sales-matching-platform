
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { ArrowRight } from 'lucide-react';

const BTN_PRIMARY = "group inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--matte-blue)] hover:bg-[var(--matte-blue)]/90 text-white font-bold transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[var(--matte-blue)]/20";
const BTN_OUTLINE = "inline-flex items-center justify-center px-8 py-4 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-900 transition-all transform hover:-translate-y-0.5";

export const LtmFinalCta: React.FC<SectionProps> = ({
    title, subtitle, ctaPrimaryLabel, ctaPrimaryLink, ctaSecondaryLabel, ctaSecondaryLink, microTrust, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-32 overflow-hidden bg-slate-900">
            {/* Grainy Gradient Background */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950"></div>
            <div className="absolute inset-0 z-0 opacity-20 bg-[url('/noise.png')] mix-blend-overlay"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                    <EditableText
                        value={title || "Ready to fill your calendar?"}
                        onChange={(v) => onUpdate?.('title', v)}
                        isEditing={isEditing}
                    />
                </h2>

                <div className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto font-light">
                    <EditableText
                        value={subtitle || "Stop relying on luck. Start running a system."}
                        onChange={(v) => onUpdate?.('subtitle', v)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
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
                        className={BTN_OUTLINE + " border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-600"}
                    >
                        <EditableText
                            value={ctaSecondaryLabel || "See the protocol"}
                            onChange={v => onUpdate?.('ctaSecondaryLabel', v)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </a>
                </div>

                {microTrust && (
                    <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">
                        <EditableText
                            value={microTrust}
                            onChange={(v) => onUpdate?.('microTrust', v)}
                            isEditing={isEditing}
                        />
                    </p>
                )}
            </div>
        </section>
    );
};
