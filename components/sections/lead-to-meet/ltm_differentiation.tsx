
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';
import { EditableImage } from '@/components/section-kit/editable-image';
import { Check } from 'lucide-react';
import { AbstractVisual } from '@/components/visuals/abstract-visual';

const newItemTemplate = {
    title: "New differentiator",
    description: "Explain why this matters."
};

export const LtmDifferentiation: React.FC<SectionProps> = ({
    title, points, supportingLine, visual, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-24 bg-slate-50 dark:bg-slate-900/50">
            {/* Dotted Grid Background */}
            <div className="absolute inset-0 z-0 opacity-[0.05] bg-[radial-gradient(#64748b_1px,transparent_1px)] bg-[length:24px_24px]"></div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-10 leading-tight">
                        <EditableText
                            value={title || "Execution. Not just leads."}
                            onChange={(v) => onUpdate?.('title', v)}
                            isEditing={isEditing}
                        />
                    </h2>

                    <div className="space-y-8">
                        <EditableRepeater
                            items={points}
                            onUpdate={(v) => onUpdate?.('points', v)}
                            isEditing={isEditing}
                            newItemTemplate={newItemTemplate}
                            renderItem={(item) => (
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-[var(--matte-blue)]/10 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 text-[var(--matte-blue)] dark:text-blue-400">
                                        <Check className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                            <EditableText value={item.title} isEditing={false} />
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                            <EditableText value={item.description} isEditing={false} />
                                        </p>
                                    </div>
                                </div>
                            )}
                        />
                    </div>

                    {supportingLine && (
                        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
                            <p className="text-lg font-medium text-slate-500 dark:text-slate-400">
                                <EditableText
                                    value={supportingLine}
                                    onChange={(v) => onUpdate?.('supportingLine', v)}
                                    isEditing={isEditing}
                                />
                            </p>
                        </div>
                    )}
                </div>

                <div className="order-1 lg:order-2 relative">
                    {/* Visual Container */}
                    <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center p-8">
                        {visual ? (
                            <EditableImage
                                src={visual}
                                alt="Differentiation Visual"
                                onUpdate={(v: string) => onUpdate?.('visual', v)}
                                isEditing={isEditing}
                                className="w-full h-full object-contain"
                            />
                        ) : (
                            <AbstractVisual className="rounded-2xl" />
                        )}
                        {/* n8n style flow line decoration */}
                        <div className="absolute top-1/2 -right-12 w-24 h-[2px] bg-gradient-to-r from-[var(--matte-blue)] to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};
