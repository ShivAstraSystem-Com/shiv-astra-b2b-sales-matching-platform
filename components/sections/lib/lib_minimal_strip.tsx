import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { Code, ArrowRight } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';

const BTN_OUTLINE = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold transition-all cursor-pointer";

export const MinimalStrip: React.FC<SectionProps> = ({ title, subtitle, ctaPrimaryLabel, primaryCtaUrl, onContactClick, isEditing, onUpdate }) => {
    const primaryHref = primaryCtaUrl || null;
    return (
        <section className="py-16 bg-slate-100 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative z-10">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/30">
                        <Code size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                            <EditableText
                                value={title}
                                onChange={(value) => onUpdate?.('title', value)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h2>
                        <div className="text-slate-600 dark:text-slate-400 max-w-2xl">
                            <EditableText
                                value={subtitle}
                                onChange={(value) => onUpdate?.('subtitle', value)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                    </div>
                </div>
                {primaryHref ? (
                    <a href={primaryHref} className={BTN_OUTLINE}>
                        {ctaPrimaryLabel || "Contact"} <ArrowRight size={18} />
                    </a>
                ) : (
                    <button onClick={onContactClick} className={BTN_OUTLINE}>
                        {ctaPrimaryLabel || "Contact"} <ArrowRight size={18} />
                    </button>
                )}
            </div>
        </section>
    )
}

