import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { CalculatorWorkflowBg } from '@/components/visuals/workflow-overlay';
import { EditableText } from '@/components/section-kit/editable-text';

export const SimpleHeader: React.FC<SectionProps> = ({ title, subtitle, isEditing, onUpdate }) => {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative z-10 overflow-hidden">
            <CalculatorWorkflowBg />
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                    <EditableText
                        value={title || "Section Title"}
                        onChange={(value) => onUpdate?.('title', value)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    <EditableText
                        value={subtitle || ""}
                        onChange={(value) => onUpdate?.('subtitle', value)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>
            </div>
        </section>
    );
};
