
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';

export const FitFilter: React.FC<SectionProps> = ({
    title, forList, notForList, isEditing, onUpdate
}) => {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#94a3b8_1px,transparent_1px)] bg-[length:20px_20px]"></div>
            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <h2 className="text-3xl font-bold text-center mb-16 text-slate-900 dark:text-white">
                    <EditableText
                        value={title || "Is this for you?"}
                        onChange={(v) => onUpdate?.('title', v)}
                        isEditing={isEditing}
                    />
                </h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* THIS IS FOR */}
                    <div className="bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--matte-green)] mb-8 border-b border-slate-100 pb-4">
                            This is for you if...
                        </h3>
                        <EditableRepeater
                            items={forList || []}
                            onUpdate={(newItems) => onUpdate?.('forList', newItems)}
                            isEditing={isEditing}
                            renderItem={(item) => (
                                <div className="flex gap-4 items-start mb-4">
                                    <span className="text-[var(--matte-green)] font-bold">✓</span>
                                    <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                                        {(typeof item === 'object' && item !== null && 'text' in item) ? item.text : (typeof item === 'string' ? item : "Fit criteria")}
                                    </p>
                                </div>
                            )}
                            newItemTemplate={{ text: "You value systems." }}
                        />
                    </div>

                    {/* THIS IS NOT FOR */}
                    <div className="bg-slate-100 dark:bg-slate-900/50 p-8 rounded-2xl border border-transparent dark:border-slate-800">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-8 border-b border-slate-200 dark:border-slate-700 pb-4">
                            This is NOT for you if...
                        </h3>
                        <EditableRepeater
                            items={notForList || []}
                            onUpdate={(newItems) => onUpdate?.('notForList', newItems)}
                            isEditing={isEditing}
                            renderItem={(item: any) => (
                                <div className="flex gap-4 items-start mb-4 opacity-75">
                                    <span className="text-slate-400 font-bold">✕</span>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        {(typeof item === 'object' && item !== null && 'text' in item) ? item.text : (typeof item === 'string' ? item : "Unfit criteria")}
                                    </p>
                                </div>
                            )}
                            newItemTemplate={{ text: "You want a generic agency." }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
