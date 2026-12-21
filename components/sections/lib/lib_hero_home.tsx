import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import EarthVisualOrbit9 from '@/components/visuals/earth-visual-orbit-9';
import { EditableText } from '@/components/section-kit/editable-text';

// Typography & Styles (Using Global Colors)
const H1_STYLE = "text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1]";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue)]/90 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--matte-green)] hover:bg-[var(--matte-green)]/90 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BADGE_STYLE = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--matte-blue)]/10 dark:bg-[var(--matte-blue)]/20 text-[var(--matte-blue)] dark:text-blue-300 text-xs font-bold uppercase tracking-widest border border-[var(--matte-blue)]/20 dark:border-[var(--matte-blue)]/30";

export const HeroHome: React.FC<SectionProps> = ({
    title, subtitle, badgeText, ctaPrimaryLabel, ctaSecondaryLabel, primaryCtaUrl, secondaryCtaUrl, onContactClick, videoUrl, footerNote, isEditing, onUpdate
}) => {
    const primaryHref = primaryCtaUrl || null;
    const secondaryHref = secondaryCtaUrl || ROUTES.WHATSAPP;
    return (
        <section id="hero" className={`relative pt-20 pb-16 sm:pt-32 sm:pb-24 lg:pt-48 lg:pb-32 overflow-hidden z-10 w-full`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
                        {badgeText && (
                            <div className={BADGE_STYLE}>
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--matte-blue)] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--matte-blue)]"></span>
                                </span>
                                <EditableText
                                    value={badgeText}
                                    onChange={(val) => onUpdate?.('badgeText', val)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </div>
                        )}
                        <h1 className={H1_STYLE}>
                            <EditableText
                                value={title || "Hero Title"}
                                onChange={(val) => onUpdate?.('title', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h1>
                        <div className={`${BODY_STYLE} max-w-2xl`}>
                            <EditableText
                                value={subtitle || "Hero Subtitle"}
                                onChange={(val) => onUpdate?.('subtitle', val)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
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
                            <a href={secondaryHref} target="_blank" rel="noopener noreferrer" className={BTN_SECONDARY} aria-label={ctaSecondaryLabel || "WhatsApp"}>
                                <MessageCircle size={18} />
                                <EditableText
                                    value={ctaSecondaryLabel || "WhatsApp"}
                                    onChange={(val) => onUpdate?.('ctaSecondaryLabel', val)}
                                    isEditing={isEditing}
                                    tag="span"
                                    className="inline"
                                />
                            </a>
                        </div>
                        {footerNote && (
                            <div className="text-xs text-slate-500 dark:text-slate-500 flex items-center gap-2">
                                <ShieldCheck size={14} className="text-green-500" />
                                <EditableText
                                    value={footerNote}
                                    onChange={(val) => onUpdate?.('footerNote', val)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </div>
                        )}
                    </div>
                    <div className="relative h-[500px] lg:h-[600px] w-full flex items-center justify-center">
                        <EarthVisualOrbit9 videoUrl={videoUrl} />
                    </div>
                </div>
            </div>
        </section>
    );
};
