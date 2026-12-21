import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { Star } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const SECTION_SPACING = "py-24";

export const MissionGrid: React.FC<SectionProps> = ({ title, subtitle, items, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10 bg-white dark:bg-slate-950`}>
            <div className="max-w-3xl mx-auto px-4 text-center">
                <h2 className={H2_STYLE + " mb-6"}>
                    <EditableText
                        value={title || ''}
                        onChange={(val) => onUpdate?.('title', val)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className={BODY_STYLE + " mb-10"}>
                    <EditableText
                        value={subtitle || ''}
                        onChange={(val) => onUpdate?.('subtitle', val)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>
                <div className="grid sm:grid-cols-3 gap-6">
                    {items?.map((item: any, i: number) => (
                        <div key={i} className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                            <div className="w-10 h-10 mx-auto bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                <Star size={20} />
                            </div>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                                <EditableText
                                    value={item.itemTitle}
                                    onChange={(val) => {
                                        const newItems = [...(items || [])];
                                        newItems[i] = { ...newItems[i], itemTitle: val };
                                        onUpdate?.('items', newItems);
                                    }}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </h4>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                                <EditableText
                                    value={item.itemSubtitle}
                                    onChange={(val) => {
                                        const newItems = [...(items || [])];
                                        newItems[i] = { ...newItems[i], itemSubtitle: val };
                                        onUpdate?.('items', newItems);
                                    }}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
