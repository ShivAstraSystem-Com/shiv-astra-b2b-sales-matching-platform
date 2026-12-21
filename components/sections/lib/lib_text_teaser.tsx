import React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { Phone, MessageCircle } from 'lucide-react';
import { PricingWorkflowBg } from '@/components/visuals/workflow-overlay';
import { EditableText } from '@/components/section-kit/editable-text';
import { useWhatsApp } from '@/components/providers/whatsapp-provider';
import { resolveWhatsAppLink } from '@/lib/whatsapp-utils';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_OUTLINE = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold transition-all cursor-pointer";

export const TextTeaser: React.FC<SectionProps & { hideViewPricing?: boolean }> = ({ title, subtitle, ctaPrimaryLabel, ctaSecondaryLabel, primaryCtaUrl, secondaryCtaUrl, onContactClick, isEditing, onUpdate, hideViewPricing }) => {
    const { settings } = useWhatsApp();

    // We don't have the specific button key (page::path) passed here yet.
    // So we rely on Global Defaults or Component Defaults.
    // If a specific override is needed, we would need to know the 'key'.
    // For now, "Global Default" is the priority.

    const waLink = resolveWhatsAppLink(
        settings,
        null, // No Override Key yet
        secondaryCtaUrl || "Hi ShivAstra, please guide me on the right service for my business." // Fallback / Default
    );
    const primaryHref = primaryCtaUrl || null;

    return (
        <section className="py-24 bg-white dark:bg-slate-950 text-center px-4 z-10 relative overflow-hidden">
            <PricingWorkflowBg />
            <div className="max-w-3xl mx-auto relative z-10">
                <h2 className={H2_STYLE + " mb-6"}>
                    <EditableText
                        value={title}
                        onChange={(value) => onUpdate?.('title', value)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className={BODY_STYLE + " mb-10"}>
                    <EditableText
                        value={subtitle}
                        onChange={(value) => onUpdate?.('subtitle', value)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    {!hideViewPricing && (
                        <Link href={ROUTES.PRICING} className={BTN_OUTLINE}>View Pricing</Link>
                    )}

                    {primaryHref ? (
                        <a href={primaryHref} className={BTN_PRIMARY} aria-label={ctaPrimaryLabel || "Contact"}>
                            <Phone size={18} />
                            <EditableText
                                value={ctaPrimaryLabel || "Contact"}
                                onChange={(val) => onUpdate?.('ctaPrimaryLabel', val)}
                                isEditing={isEditing}
                                tag="span"
                                className="inline"
                            />
                        </a>
                    ) : (
                        <button onClick={onContactClick} className={BTN_PRIMARY} aria-label={ctaPrimaryLabel || "Contact"}>
                            <Phone size={18} />
                            <EditableText
                                value={ctaPrimaryLabel || "Contact"}
                                onChange={(val) => onUpdate?.('ctaPrimaryLabel', val)}
                                isEditing={isEditing}
                                tag="span"
                                className="inline"
                            />
                        </button>
                    )}

                    <a href={waLink} target="_blank" rel="noreferrer" className={BTN_SECONDARY} aria-label={ctaSecondaryLabel || "WhatsApp"}>
                        <MessageCircle size={18} />
                        <EditableText
                            value={ctaSecondaryLabel || "WhatsApp"}
                            onChange={(val) => onUpdate?.('ctaSecondaryLabel', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </a>
                </div>
            </div>
        </section >
    );
};

