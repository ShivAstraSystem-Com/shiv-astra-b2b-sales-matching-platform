
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';

export const ProblemRecognition: React.FC<SectionProps> = ({
    title, bullets, bridgeLine, isEditing, onUpdate
}) => {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-100 dark:border-slate-800 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#94a3b8_1px,transparent_1px)] bg-[length:20px_20px]"></div>
            <div className="max-w-4xl mx-auto px-6 relative z-10">

                {/* Section Title */}
                <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 dark:text-white mb-12 text-center md:text-left">
                    <EditableText
                        value={title || "The inconsistency trap."}
                        onChange={(v) => onUpdate?.('title', v)}
                        isEditing={isEditing}
                    />
                </h2>

                {/* Bullets Repeater */}
                <div className="space-y-6">
                    <EditableRepeater
                        items={bullets || []}
                        onUpdate={(newItems) => onUpdate?.('bullets', newItems)}
                        isEditing={isEditing}
                        renderItem={(item: any) => (
                            <div className="flex gap-6 items-start p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-mono text-sm">
                                    ✕
                                </span>
                                <div>
                                    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
                                        {item.title || "The Problem Title"}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {item.description || "Description of the pain point goes here."}
                                    </p>
                                </div>
                            </div>
                        )}
                        newItemTemplate={{ title: 'New problem', description: 'Describe the issue.' }}
                    />
                </div>

                {/* Bridge Line */}
                <div className="mt-16 text-center border-t border-slate-200 dark:border-slate-800 pt-8">
                    <EditableText
                        value={bridgeLine || "Most brands fail here. Not because of ideas, but lack of pipeline."}
                        onChange={(v) => onUpdate?.('bridgeLine', v)}
                        isEditing={isEditing}
                        className="text-xl font-medium text-slate-800 dark:text-slate-200 italic font-serif"
                    />
                </div>
            </div>
        </section>
    );
};
