
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';
import { X } from 'lucide-react';

const newItemTemplate = {
    title: "New Pain Point",
    description: "Description of the problem goes here."
};

export const LtmProblem: React.FC<SectionProps> = ({
    title, painPoints, bridgeLine, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-24 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
            {/* Dotted Grid Background */}
            <div className="absolute inset-0 z-0 opacity-[0.05] bg-[radial-gradient(#64748b_1px,transparent_1px)] bg-[length:24px_24px]"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                        <EditableText
                            value={title || "The lead gen trap."}
                            onChange={(v) => onUpdate?.('title', v)}
                            isEditing={isEditing}
                        />
                    </h2>
                </div>

                <div className="grid gap-8">
                    <EditableRepeater
                        items={painPoints}
                        onUpdate={(v) => onUpdate?.('painPoints', v)}
                        isEditing={isEditing}
                        newItemTemplate={newItemTemplate}
                        renderItem={(item) => (
                            <div className="flex gap-6 items-start p-6 rounded-2xl bg-white dark:bg-slate-950 border border-red-100 dark:border-red-900/20 shadow-sm">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500">
                                    <X className="w-6 h-6" />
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

                {bridgeLine && (
                    <div className="mt-16 text-center">
                        <p className="text-xl font-medium text-slate-500 dark:text-slate-400 italic">
                            <EditableText
                                value={bridgeLine}
                                onChange={(v) => onUpdate?.('bridgeLine', v)}
                                isEditing={isEditing}
                            />
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};
