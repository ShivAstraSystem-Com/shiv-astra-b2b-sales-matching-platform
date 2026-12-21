
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';

export const PlansBridge: React.FC<SectionProps> = ({
    title, description, notes, isEditing, onUpdate
}) => {
    return (
        <section className="py-32 text-center bg-white dark:bg-slate-950 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#94a3b8_1px,transparent_1px)] bg-[length:24px_24px]"></div>
            <div className="max-w-2xl mx-auto px-6 relative z-10">
                <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
                    <EditableText
                        value={title || "Simple, monthly pricing."}
                        onChange={(v) => onUpdate?.('title', v)}
                        isEditing={isEditing}
                    />
                </h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
                    <EditableText
                        value={description || "No confusing retainers. No hidden fees. Pause or cancel anytime."}
                        onChange={(v) => onUpdate?.('description', v)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>
                {notes && (
                    <div className="inline-block px-6 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-sm text-slate-500">
                        <EditableText
                            value={notes}
                            onChange={(v) => onUpdate?.('notes', v)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </div>
                )}
            </div>
        </section>
    );
};
