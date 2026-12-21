
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';

const newItemTemplate = {
    title: "Responsibility",
    description: "Details."
};

export const LtmRealityCheck: React.FC<SectionProps> = ({
    title, explanation, responsibilityBullets, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-24 bg-slate-100 dark:bg-slate-900">
            {/* Dotted Grid Background */}
            <div className="absolute inset-0 z-0 opacity-[0.05] bg-[radial-gradient(#64748b_1px,transparent_1px)] bg-[length:24px_24px]"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                        <EditableText
                            value={title || "Conversations. Not closed deals."}
                            onChange={(v) => onUpdate?.('title', v)}
                            isEditing={isEditing}
                        />
                    </h2>
                    <div className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12">
                        <EditableText
                            value={explanation || "We bring the horse to water. You must make it drink."}
                            onChange={(v) => onUpdate?.('explanation', v)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                </div>

                <div className="w-full text-left">
                    <EditableRepeater
                        className="grid md:grid-cols-2 gap-8"
                        items={responsibilityBullets}
                        onUpdate={(v) => onUpdate?.('responsibilityBullets', v)}
                        isEditing={isEditing}
                        newItemTemplate={newItemTemplate}
                        renderItem={(item) => (
                            <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                    <EditableText value={item.title} isEditing={false} />
                                </h3>
                                <p className="text-slate-500 dark:text-slate-400">
                                    <EditableText value={item.description} isEditing={false} />
                                </p>
                            </div>
                        )}
                    />
                </div>
            </div>
        </section>
    );
};
