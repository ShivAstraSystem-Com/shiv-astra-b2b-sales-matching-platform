
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';
import { ArrowDown, ArrowRight } from 'lucide-react';

const newItemTemplate = {
    label: "Step Name",
    description: "What happens here."
};

export const LtmGrowthJourney: React.FC<SectionProps> = ({
    title, steps, supportingLine, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-24 bg-white dark:bg-slate-950">
            {/* n8n-style background flow line */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent hidden lg:block"></div>

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white">
                        <EditableText
                            value={title || "From Content to Close."}
                            onChange={(v) => onUpdate?.('title', v)}
                            isEditing={isEditing}
                        />
                    </h2>
                </div>

                <div className="relative">
                    <EditableRepeater
                        items={steps}
                        onUpdate={(v) => onUpdate?.('steps', v)}
                        isEditing={isEditing}
                        newItemTemplate={newItemTemplate}
                        renderItem={(item, index) => (
                            <div className="relative z-10 flex flex-col items-center text-center p-6 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-lg max-w-sm mx-auto">
                                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold mb-4 shadow-md shadow-blue-500/20">
                                    {index + 1}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                    <EditableText value={item.label} isEditing={false} />
                                </h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                                    <EditableText value={item.description} isEditing={false} />
                                </p>

                                {/* Connector Arrow for Mobile (Vertical) */}
                                <div className="lg:hidden absolute -bottom-12 left-1/2 -translate-x-1/2 text-slate-300">
                                    <ArrowDown className="w-6 h-6" />
                                </div>
                            </div>
                        )}
                        className="grid lg:grid-cols-3 gap-12 lg:gap-8"
                    />
                </div>

                {supportingLine && (
                    <div className="mt-20 text-center">
                        <p className="text-slate-500 dark:text-slate-400 font-medium">
                            <EditableText
                                value={supportingLine}
                                onChange={(v) => onUpdate?.('supportingLine', v)}
                                isEditing={isEditing}
                            />
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};
