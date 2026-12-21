
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';
import { Check, X } from 'lucide-react';

const newItemTemplate = { text: "Item text" };

export const LtmExpectations: React.FC<SectionProps> = ({
    title, getList, dontList, footnote, isEditing, onUpdate
}) => {
    return (
        <section className="relative py-24 bg-white dark:bg-slate-950">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white">
                        <EditableText
                            value={title || "What to expect."}
                            onChange={(v) => onUpdate?.('title', v)}
                            isEditing={isEditing}
                        />
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* GET Side */}
                    <div className="p-8 rounded-3xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
                        <div className="text-xl font-bold text-blue-700 dark:text-blue-400 mb-8 uppercase tracking-wide">
                            What you get
                        </div>
                        <EditableRepeater
                            items={getList}
                            onUpdate={(v) => onUpdate?.('getList', v)}
                            isEditing={isEditing}
                            newItemTemplate={newItemTemplate}
                            renderItem={(item) => (
                                <div className="flex items-start gap-4 mb-4">
                                    <Check className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                                    <span className="text-lg font-medium text-slate-900 dark:text-white">
                                        <EditableText value={item.text} isEditing={false} />
                                    </span>
                                </div>
                            )}
                        />
                    </div>

                    {/* DON'T Side - Muted */}
                    <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 opacity-80 hover:opacity-100 transition-opacity">
                        <div className="text-xl font-bold text-slate-500 dark:text-slate-500 mb-8 uppercase tracking-wide">
                            What you don't get
                        </div>
                        <EditableRepeater
                            items={dontList}
                            onUpdate={(v) => onUpdate?.('dontList', v)}
                            isEditing={isEditing}
                            addLabel="Don't Item"
                            newItemTemplate={newItemTemplate}
                            renderItem={(item) => (
                                <div className="flex items-start gap-4 mb-4">
                                    <X className="w-5 h-5 text-slate-400 mt-1 flex-shrink-0" />
                                    <span className="text-lg text-slate-500 dark:text-slate-400">
                                        <EditableText value={item.text} isEditing={false} />
                                    </span>
                                </div>
                            )}
                        />
                    </div>
                </div>

                {footnote && (
                    <div className="mt-12 text-center text-slate-400 text-sm">
                        <EditableText
                            value={footnote}
                            onChange={(v) => onUpdate?.('footnote', v)}
                            isEditing={isEditing}
                        />
                    </div>
                )}
            </div>
        </section>
    );
};
