
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { Check, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const SECTION_SPACING = "py-24";
const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SUBTITLE_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";

export const CtaWithList: React.FC<SectionProps> = ({ heading, subtitle, items, ctaText, ctaUrl, microNote, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-900/40 relative z-10 border-y border-slate-200 dark:border-slate-800`}>
            <div className="max-w-4xl mx-auto px-4 text-center">
                {heading && (
                    <h2 className={H2_STYLE + " mb-6"}>
                        <EditableText
                            value={heading}
                            onChange={(val) => onUpdate?.('heading', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </h2>
                )}

                {subtitle && (
                    <div className={SUBTITLE_STYLE + " mb-10"}>
                        <EditableText
                            value={subtitle}
                            onChange={(val) => onUpdate?.('subtitle', val)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                )}

                {/* List Items */}
                {items && items.length > 0 && (
                    <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-8 mb-12">
                        {items?.map((item: { text: string }, idx: number) => (
                            <div key={idx} className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium bg-white dark:bg-slate-900 py-2 px-4 rounded-lg shadow-sm">
                                <Check className="text-green-500" size={16} />
                                <EditableText
                                    value={item.text}
                                    onChange={(val) => {
                                        const newItems = [...items];
                                        newItems[idx] = { text: val };
                                        onUpdate?.('items', newItems);
                                    }}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </div>
                        ))}
                    </div>
                )}

                {/* Primary CTA */}
                <div className="flex flex-col items-center gap-4">
                    <Link href={ctaUrl || '/contact'} className={BTN_PRIMARY}>
                        <EditableText
                            value={ctaText || "Get Started"}
                            onChange={(val) => onUpdate?.('ctaText', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                        <ArrowRight size={18} />
                    </Link>

                    {microNote && (
                        <p className="text-xs text-slate-400 dark:text-slate-500 max-w-lg">
                            <EditableText
                                value={microNote}
                                onChange={(val) => onUpdate?.('microNote', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};
