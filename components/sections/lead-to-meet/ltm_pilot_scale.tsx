
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';

const newItemTemplate = {
    title: "Step 1",
    description: "Details."
};

export const LtmPilotScale: React.FC<SectionProps> = ({
    title, explanation, bullets, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-24 bg-white dark:bg-slate-950">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                        <EditableText
                            value={title || "Pilot first. Then scale."}
                            onChange={(v) => onUpdate?.('title', v)}
                            isEditing={isEditing}
                        />
                    </h2>
                    <div className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        <EditableText
                            value={explanation || "We don't believe in long-term lock-ins without results."}
                            onChange={(v) => onUpdate?.('explanation', v)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                </div>

                <div className="space-y-6">
                    <EditableRepeater
                        items={bullets}
                        onUpdate={(v) => onUpdate?.('bullets', v)}
                        isEditing={isEditing}
                        newItemTemplate={newItemTemplate}
                        renderItem={(item) => (
                            <div className="flex gap-6 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                                <div className="flex-grow">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                                        <EditableText value={item.title} isEditing={false} />
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400">
                                        <EditableText value={item.description} isEditing={false} />
                                    </p>
                                </div>
                            </div>
                        )}
                    />
                </div>
            </div>
        </section>
    );
};
