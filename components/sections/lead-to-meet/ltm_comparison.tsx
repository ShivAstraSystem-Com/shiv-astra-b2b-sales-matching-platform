
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';

const newItemTemplate = { text: "Comparison point" };

export const LtmComparison: React.FC<SectionProps> = ({
    title, freeMatchBullets, systemBullets, clarification, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-24 bg-slate-50 dark:bg-slate-900/50">
            {/* Dotted Grid Background */}
            <div className="absolute inset-0 z-0 opacity-[0.05] bg-[radial-gradient(#64748b_1px,transparent_1px)] bg-[length:24px_24px]"></div>

            <div className="relative z-10 max-w-5xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                        <EditableText
                            value={title || "Free match vs. The system."}
                            onChange={(v) => onUpdate?.('title', v)}
                            isEditing={isEditing}
                        />
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-stretch">
                    {/* Free Match - Lighter */}
                    <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Free Match</h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-8">Good for testing the waters.</p>

                        <div className="flex-grow">
                            <EditableRepeater
                                items={freeMatchBullets}
                                onUpdate={(v) => onUpdate?.('freeMatchBullets', v)}
                                isEditing={isEditing}
                                newItemTemplate={newItemTemplate}
                                renderItem={(item) => (
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2.5 flex-shrink-0" />
                                        <span className="text-lg text-slate-600 dark:text-slate-300">
                                            <EditableText value={item.text} isEditing={false} />
                                        </span>
                                    </div>
                                )}
                            />
                        </div>
                    </div>

                    {/* System - Stronger */}
                    <div className="p-8 rounded-3xl bg-[var(--matte-blue)] text-white shadow-xl flex flex-col transform md:-translate-y-4">
                        <h3 className="text-2xl font-bold mb-2">Lead-to-Meet System</h3>
                        <p className="text-blue-100 mb-8">Built for scalable revenue.</p>

                        <div className="flex-grow">
                            <EditableRepeater
                                items={systemBullets}
                                onUpdate={(v) => onUpdate?.('systemBullets', v)}
                                isEditing={isEditing}
                                addLabel="System Item"
                                newItemTemplate={newItemTemplate}
                                renderItem={(item) => (
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-200/50 mt-2.5 flex-shrink-0" />
                                        <span className="text-lg font-medium text-white">
                                            <EditableText value={item.text} isEditing={false} />
                                        </span>
                                    </div>
                                )}
                            />
                        </div>
                    </div>
                </div>

                {clarification && (
                    <div className="mt-12 text-center">
                        <p className="text-slate-500 dark:text-slate-400 text-lg">
                            <EditableText
                                value={clarification}
                                onChange={(v) => onUpdate?.('clarification', v)}
                                isEditing={isEditing}
                            />
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};
