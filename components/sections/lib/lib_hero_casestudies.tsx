import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { Phone, MessageCircle } from 'lucide-react';
import { ProblemWorkflowBg } from '@/components/visuals/workflow-overlay';
import { EditableText } from '@/components/section-kit/editable-text';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';

const H1_STYLE = "text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1]";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer shadow-lg hover:shadow-xl";
const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:hover:bg-slate-700 rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BADGE_STYLE = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest border border-slate-200 dark:border-slate-700";

export const HeroCaseStudies: React.FC<SectionProps> = ({
    title, subtitle, badgeText, ctaPrimaryLabel, ctaSecondaryLabel, primaryCtaUrl, secondaryCtaUrl, ctaSecondaryLink, onContactClick, isEditing, onUpdate
}) => {
    const primaryHref = primaryCtaUrl || null;
    const secondaryHref = secondaryCtaUrl || ctaSecondaryLink || getWhatsAppLink(WHATSAPP_MESSAGES.CASE_STUDY_INTEREST);
    return (
        <section className={`relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden z-10 bg-slate-50 dark:bg-slate-950`}>
            {/* Dotted Grid Background */}
            <div className="absolute inset-0 z-0 opacity-[0.15]"
                style={{ backgroundImage: 'radial-gradient(circle, #94a3b8 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
            </div>

            {/* Flow Line Accent */}
            <div className="absolute left-0 top-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent opacity-50 z-0"></div>

            <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                {badgeText && (
                    <div className={`mb-8 ${BADGE_STYLE}`}>
                        <EditableText
                            value={badgeText} // Default: "Real Execution. Real Systems."
                            onChange={(value) => onUpdate?.('badgeText', value)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </div>
                )}
                <h1 className={H1_STYLE + " mb-6"}>
                    <EditableText
                        value={title || ''} // Default: "Real Execution. Real Systems. Real Outcomes."
                        onChange={(value) => onUpdate?.('title', value)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h1>
                <div className={BODY_STYLE + " max-w-2xl mx-auto mb-10"}>
                    <EditableText
                        value={subtitle} // Default: "Selected case studies showing how structured systems..."
                        onChange={(value) => onUpdate?.('subtitle', value)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>

                {/* Micro Line */}
                <div className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-10">
                    No hype. No inflated numbers. Just applied systems.
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    {primaryHref ? (
                        <a href={primaryHref} className={BTN_PRIMARY}>
                            <Phone size={18} /> {ctaPrimaryLabel || "Start Your System"}
                        </a>
                    ) : (
                        <button onClick={onContactClick} className={BTN_PRIMARY}>
                            <Phone size={18} /> {ctaPrimaryLabel || "Start Your System"}
                        </button>
                    )}
                    <a href={secondaryHref} target="_blank" rel="noreferrer" className={BTN_SECONDARY}>
                        <MessageCircle size={18} /> {ctaSecondaryLabel || "WhatsApp"}
                    </a>
                </div>
            </div>
        </section>
    );
};

