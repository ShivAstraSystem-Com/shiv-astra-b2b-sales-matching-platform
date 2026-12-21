import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { Phone, MessageCircle } from 'lucide-react';
import { PricingWorkflowBg } from '@/components/visuals/workflow-overlay';
import { EditableText } from '@/components/section-kit/editable-text';

const H1_STYLE = "text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1]";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BADGE_STYLE = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-blue-800/50";

export const HeroPricing: React.FC<SectionProps> = ({
    title, subtitle, badgeText, ctaPrimaryLabel, ctaSecondaryLabel, primaryCtaUrl, secondaryCtaUrl, onContactClick, isEditing, onUpdate
}) => {
    const primaryHref = primaryCtaUrl || null;
    const secondaryHref = secondaryCtaUrl || ROUTES.WHATSAPP;
    return (
        <section id="pricing" className={`relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden z-10`}>
            <PricingWorkflowBg />
            <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                {badgeText && (
                    <div className={`mb-8 ${BADGE_STYLE}`}>
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        <EditableText
                            value={badgeText}
                            onChange={(value) => onUpdate?.('badgeText', value)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </div>
                )}
                <h1 className={H1_STYLE + " mb-6"}>
                    <EditableText
                        value={title || ''}
                        onChange={(value) => onUpdate?.('title', value)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h1>
                <div className={BODY_STYLE + " max-w-2xl mx-auto mb-10"}>
                    <EditableText
                        value={subtitle}
                        onChange={(value) => onUpdate?.('subtitle', value)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    {primaryHref ? (
                        <a href={primaryHref} className={BTN_PRIMARY}>
                            <Phone size={18} /> {ctaPrimaryLabel || "Contact"}
                        </a>
                    ) : (
                        <button onClick={onContactClick} className={BTN_PRIMARY}>
                            <Phone size={18} /> {ctaPrimaryLabel || "Contact"}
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

