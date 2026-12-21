import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { ShieldCheck, UserCheck, CheckCircle } from 'lucide-react';
import ShivAstraLogo from '@/components/ShivAstraLogo';
import { EditableText } from '@/components/section-kit/editable-text';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const SECTION_SPACING = "py-24";
const BADGE_STYLE = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-blue-800/50";

export const TrustEngineering: React.FC<SectionProps> = ({ title, subtitle, items, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 relative z-10`}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <div className={`${BADGE_STYLE} mb-6 border-green-200 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30`}>
                            <ShieldCheck size={14} /> Trust Engineering
                        </div>
                        <h2 className={H2_STYLE + " mb-6"}>
                            <EditableText
                                value={title}
                                onChange={(value) => onUpdate?.('title', value)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h2>
                        <div className={BODY_STYLE + " mb-8"}>
                            <EditableText
                                value={subtitle}
                                onChange={(value) => onUpdate?.('subtitle', value)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                        <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-6 rounded-xl">
                            <h4 className="font-bold text-blue-800 dark:text-blue-300 flex items-center gap-2 mb-2"><UserCheck size={18} /> KYC Required</h4>
                            <p className="text-sm text-blue-700/80 dark:text-blue-300/70">For all AI twin services, we verify identity to prevent misuse.</p>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
                        {/* Logo Watermark */}
                        <div className="absolute -bottom-10 -right-10 opacity-[0.05]">
                            <ShivAstraLogo mode="monochrome" className="w-64 h-64" />
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-4 relative z-10">Safety Protocols</h3>
                        <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-6 relative z-10">
                            {items?.map((item: { itemTitle?: string }, i: number) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                                    <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                                    <span>
                                        <EditableText
                                            value={item.itemTitle || ''}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[i] = { ...newItems[i], itemTitle: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

