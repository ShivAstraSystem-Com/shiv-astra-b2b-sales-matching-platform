
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { CheckCircle } from 'lucide-react';

const SECTION_SPACING = "py-24";
const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SUBTITLE_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto";

export const TextList: React.FC<SectionProps> = ({ heading, subtitle, items, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} bg-white dark:bg-slate-950 relative z-10`}>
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
                    <div className={SUBTITLE_STYLE + " mb-12"}>
                        <EditableText
                            value={subtitle}
                            onChange={(val) => onUpdate?.('subtitle', val)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                )}

                <div className="max-w-2xl mx-auto text-left bg-slate-50 dark:bg-slate-900/50 p-8 md:p-12 rounded-3xl border border-slate-100 dark:border-slate-800">
                    <div className="space-y-6">
                        {items?.map((item: { text: string }, idx: number) => {
                            if (!item?.text) return null;
                            return (
                                <div key={idx} className="flex items-start gap-4">
                                    <CheckCircle className="text-blue-600 mt-1 shrink-0" size={20} />
                                    <div className="text-lg text-slate-700 dark:text-slate-300 font-medium">
                                        <EditableText
                                            value={item.text}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[idx] = { text: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
