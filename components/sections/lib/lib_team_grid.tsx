import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { User } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SECTION_SPACING = "py-24";

export const TeamGrid: React.FC<SectionProps> = ({ title, items, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10`}>
            <div className="max-w-7xl mx-auto px-4">
                <h2 className={H2_STYLE + " mb-12 text-center"}>
                    <EditableText
                        value={title}
                        onChange={(value) => onUpdate?.('title', value)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {items?.map((member: { itemTitle?: string; itemMeta?: string; itemSubtitle?: string }, i: number) => (
                        <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                            <div className="aspect-square bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-300 dark:text-slate-600 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors">
                                <User size={48} />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                                    <EditableText
                                        value={member.itemTitle || ''}
                                        onChange={(val) => {
                                            const newItems = [...(items || [])];
                                            newItems[i] = { ...newItems[i], itemTitle: val };
                                            onUpdate?.('items', newItems);
                                        }}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </h3>
                                <div className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">
                                    <EditableText
                                        value={member.itemMeta || ''}
                                        onChange={(val) => {
                                            const newItems = [...(items || [])];
                                            newItems[i] = { ...newItems[i], itemMeta: val };
                                            onUpdate?.('items', newItems);
                                        }}
                                        isEditing={isEditing}
                                        tag="p"
                                    />
                                </div>
                                <div className="text-sm text-slate-500 dark:text-slate-400">
                                    <EditableText
                                        value={member.itemSubtitle || ''}
                                        onChange={(val) => {
                                            const newItems = [...(items || [])];
                                            newItems[i] = { ...newItems[i], itemSubtitle: val };
                                            onUpdate?.('items', newItems);
                                        }}
                                        isEditing={isEditing}
                                        tag="p"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

