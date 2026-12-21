
import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { Phone, MessageCircle, ShieldCheck, ArrowRight, Target, Search, FileCheck, UserCheck } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';

// Styles
const H1_STYLE = "text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1]";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_TERTIARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BADGE_STYLE = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-blue-800/50";

export const HeroLeadWorkflow: React.FC<SectionProps> = ({
    title, subtitle, badgeText,
    ctaPrimaryLabel, ctaPrimaryUrl,
    ctaSecondaryLabel, ctaSecondaryUrl,
    ctaTertiaryLabel, ctaTertiaryUrl,
    microLine, responseLine, isEditing, onUpdate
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
                                value={title || 'Lead-to-Meet'}
                                onChange={(value) => onUpdate?.('title', value)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h1>
                        <div className={`${BODY_STYLE} max-w-2xl`}>
                            <EditableText
                                value={subtitle || "Workflow description"}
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
                            <a href={ctaSecondaryUrl || ROUTES.WHATSAPP} target="_blank" rel="noreferrer" className={BTN_SECONDARY}>
                                <MessageCircle size={18} />
                                <EditableText
                                    value={ctaSecondaryLabel || "WhatsApp"}
                                    onChange={(v) => onUpdate?.('ctaSecondaryLabel', v)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </a>

                            {/* Tertiary */}
                            <a href={ctaTertiaryUrl || '/forms/sales'} className={BTN_TERTIARY}>
                                <EditableText
                                    value={ctaTertiaryLabel || "Free Match"}
                                    onChange={(v) => onUpdate?.('ctaTertiaryLabel', v)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </a>
                        </div>

                        <div className="space-y-2">
                            {microLine && (
                                <div className="text-xs text-slate-500 dark:text-slate-500 flex items-center justify-center lg:justify-start gap-2">
                                    <ShieldCheck size={14} className="text-green-500" />
                                    <EditableText
                                        value={microLine}
                                        onChange={(value) => onUpdate?.('microLine', value)}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </div>
                            )}
                            {responseLine && (
                                <div className="text-xs text-slate-400 dark:text-slate-600">
                                    <EditableText
                                        value={responseLine}
                                        onChange={(value) => onUpdate?.('responseLine', value)}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Side: Workflow Preview Card */}
                    <div className="relative h-full w-full flex items-center justify-center p-4">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-2xl relative max-w-md w-full">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-t-3xl"></div>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 text-center">Workflow Prevention</h3>
                            <div className="space-y-6 relative">
                                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-100 dark:bg-slate-800"></div>

                                {/* Step 1 */}
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center shrink-0 border-4 border-white dark:border-slate-900">
                                        <Target size={14} />
                                    </div>
                                    <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">Scope & Target</div>
                                </div>

                                {/* Step 2 */}
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center shrink-0 border-4 border-white dark:border-slate-900">
                                        <Search size={14} />
                                    </div>
                                    <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">Execute & Prospect</div>
                                </div>

                                {/* Step 3 */}
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center shrink-0 border-4 border-white dark:border-slate-900">
                                        <UserCheck size={14} />
                                    </div>
                                    <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">Qualify Intent</div>
                                </div>

                                {/* Step 4 */}
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center shrink-0 border-4 border-white dark:border-slate-900">
                                        <FileCheck size={14} />
                                    </div>
                                    <div className="text-sm font-bold text-slate-900 dark:text-white">Meeting Ready Handover</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
