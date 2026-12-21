
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';
import { Check, X } from 'lucide-react';

const newItemTemplate = { text: "Qualification criteria" };

export const LtmFitFilter: React.FC<SectionProps> = ({
    title, worksBestIf, notIdealIf, disclaimer, isEditing, onUpdate
}) => {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white">
                        <EditableText
                            value={title || "Is this system for you?"}
                            onChange={(v) => onUpdate?.('title', v)}
                            isEditing={isEditing}
                        />
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Works Best If */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                                <Check className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Works best if...</h3>
                        </div>
                        <EditableRepeater
                            items={worksBestIf}
                            onUpdate={(v) => onUpdate?.('worksBestIf', v)}
                            isEditing={isEditing}
                            newItemTemplate={newItemTemplate}
                            renderItem={(item) => (
                                <div className="mb-4 pl-11 relative">
                                    <div className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-green-500" />
                                    <p className="text-lg text-slate-700 dark:text-slate-300">
                                        <EditableText value={item.text} isEditing={false} />
                                    </p>
                                </div>
                            )}
                        />
                    </div>

                    {/* Not Ideal If */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400">
                                <X className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Not ideal if...</h3>
                        </div>
                        <EditableRepeater
                            items={notIdealIf}
                            onUpdate={(v) => onUpdate?.('notIdealIf', v)}
                            isEditing={isEditing}
                            addLabel="Disqualifier"
                            newItemTemplate={newItemTemplate}
                            renderItem={(item) => (
                                <div className="mb-4 pl-11 relative">
                                    <div className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-red-500" />
                                    <p className="text-lg text-slate-600 dark:text-slate-400">
                                        <EditableText value={item.text} isEditing={false} />
                                    </p>
                                </div>
                            )}
                        />
                    </div>
                </div>

                {disclaimer && (
                    <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 text-center">
                        <p className="text-slate-400 text-sm">
                            <EditableText
                                value={disclaimer}
                                onChange={(v) => onUpdate?.('disclaimer', v)}
                                isEditing={isEditing}
                            />
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};
