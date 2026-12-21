
import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { Phone, MessageCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import EarthVisual from '@/components/visuals/earth-visual';
import { EditableText } from '@/components/section-kit/editable-text';

// Styles
const H1_STYLE = "text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1]";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_TERTIARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BADGE_STYLE = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-blue-800/50";

export const HeroTripleCta: React.FC<SectionProps> = ({
    title, subtitle, badgeText,
    ctaPrimaryLabel, ctaPrimaryUrl,
    ctaSecondaryLabel, ctaSecondaryUrl,
    ctaTertiaryLabel, ctaTertiaryUrl,
    microLine, videoUrl, isEditing, onUpdate
}) => {
    return (
        <section className={`relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden z-10`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
                        {badgeText && (
                            <div className={BADGE_STYLE}>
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
                        <h1 className={H1_STYLE}>
                            <EditableText
                                value={title || 'Hero Title'}
                                onChange={(value) => onUpdate?.('title', value)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h1>
                        <div className={`${BODY_STYLE} max-w-2xl`}>
                            <EditableText
                                value={subtitle || "Hero Subtitle"}
                                onChange={(value) => onUpdate?.('subtitle', value)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full sm:w-auto pt-4 justify-center lg:justify-start">
                            {/* Primary */}
                            <a href={ctaPrimaryUrl || '/contact'} className={BTN_PRIMARY}>
                                <Phone size={18} />
                                <EditableText
                                    value={ctaPrimaryLabel || "Contact"}
                                    onChange={(v) => onUpdate?.('ctaPrimaryLabel', v)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </a>

                            {/* Secondary */}
                            <a href={ctaSecondaryUrl || '#'} className={BTN_SECONDARY}>
                                <EditableText
                                    value={ctaSecondaryLabel || "Get Started"}
                                    onChange={(v) => onUpdate?.('ctaSecondaryLabel', v)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </a>

                            {/* Tertiary */}
                            <a href={ctaTertiaryUrl || ROUTES.WHATSAPP} target="_blank" rel="noreferrer" className={BTN_TERTIARY}>
                                <MessageCircle size={18} />
                                <EditableText
                                    value={ctaTertiaryLabel || "WhatsApp"}
                                    onChange={(v) => onUpdate?.('ctaTertiaryLabel', v)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </a>
                        </div>

                        {microLine && (
                            <div className="text-xs text-slate-500 dark:text-slate-500 flex items-center gap-2">
                                <ShieldCheck size={14} className="text-green-500" />
                                <EditableText
                                    value={microLine}
                                    onChange={(value) => onUpdate?.('microLine', value)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </div>
                        )}
                    </div>
                    <div className="relative h-[500px] lg:h-[600px] w-full flex items-center justify-center">
                        <EarthVisual videoUrl={videoUrl} />
                    </div>
                </div>
            </div>
        </section>
    );
};
