
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';

const newItemTemplate = {
    text: "New belief point"
};

export const LtmReframe: React.FC<SectionProps> = ({
    title, explanation, bullets, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-24 bg-white dark:bg-slate-950">
            <div className="max-w-5xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                            <EditableText
                                value={title || "Stop paying for leads."}
                                onChange={(v) => onUpdate?.('title', v)}
                                isEditing={isEditing}
                            />
                        </h2>
                        <div className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                            <EditableText
                                value={explanation || "Start investing in conversations. The old way of dumping 1000 names into a csv doesn't work anymore."}
                                onChange={(v) => onUpdate?.('explanation', v)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
                        <EditableRepeater
                            items={bullets}
                            onUpdate={(v) => onUpdate?.('bullets', v)}
                            isEditing={isEditing}
                            newItemTemplate={newItemTemplate}
                            renderItem={(item) => (
                                <div className="flex items-start gap-4 mb-4 last:mb-0">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 flex-shrink-0" />
                                    <span className="text-lg text-slate-700 dark:text-slate-300 font-medium">
                                        <EditableText value={item.text} isEditing={false} />
                                    </span>
                                </div>
                            )}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
