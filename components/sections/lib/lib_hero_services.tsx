import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { Phone, MessageCircle, ShieldCheck, Video, Target } from 'lucide-react';
import { HeroWorkflowBg } from '@/components/visuals/workflow-overlay';
import { EditableText } from '@/components/section-kit/editable-text';

const H1_STYLE = "text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1]";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BADGE_STYLE = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-blue-800/50";

export const HeroServices: React.FC<SectionProps> = ({
    title, subtitle, badgeText, ctaPrimaryLabel, ctaSecondaryLabel, primaryCtaUrl, secondaryCtaUrl, onContactClick, footerNote, isEditing, onUpdate
}) => {
    const primaryHref = primaryCtaUrl || null;
    const secondaryHref = secondaryCtaUrl || ROUTES.WHATSAPP;
    return (
        <section className={`relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden z-10`}>
            <HeroWorkflowBg />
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
                                value={title || ''}
                                onChange={(value) => onUpdate?.('title', value)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h1>
                        <div className={`${BODY_STYLE} max-w-2xl`}>
                            <EditableText
                                value={subtitle}
                                onChange={(value) => onUpdate?.('subtitle', value)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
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
                        {footerNote && (
                            <div className="text-xs text-slate-500 dark:text-slate-500 flex items-center gap-2">
                                <ShieldCheck size={14} className="text-green-500" />
                                <EditableText
                                    value={footerNote}
                                    onChange={(value) => onUpdate?.('footerNote', value)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </div>
                        )}
                    </div>
                    <div className="relative h-[400px] lg:h-[500px] w-full flex items-center justify-center">
                        <div className="relative w-full h-full max-w-md mx-auto flex items-center justify-center">
                            <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full"></div>
                            {/* Abstract Node Representation */}
                            <div className="relative z-10 grid grid-cols-1 gap-6 w-full max-w-xs opacity-90">
                                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-float">
                                    <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center"><Video size={24} /></div>
                                    <div>
                                        <div className="h-2 w-24 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
                                        <div className="h-2 w-16 bg-slate-100 dark:bg-slate-800 rounded"></div>
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-float" style={{ animationDelay: '1.5s' }}>
                                    <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center"><Target size={24} /></div>
                                    <div>
                                        <div className="h-2 w-24 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
                                        <div className="h-2 w-16 bg-slate-100 dark:bg-slate-800 rounded"></div>
                                    </div>
                                </div>
                                {/* Connection Line */}
                                <div className="absolute top-1/2 left-12 w-0.5 h-16 bg-slate-300 dark:bg-slate-700 -translate-y-1/2 -z-10"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

