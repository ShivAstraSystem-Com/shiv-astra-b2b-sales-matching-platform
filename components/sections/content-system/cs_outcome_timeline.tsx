
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';

import { EditableRepeater } from '@/components/section-kit/editable-repeater';

export const OutcomeTimeline: React.FC<SectionProps> = ({
    items, isEditing, onUpdate
}) => {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#94a3b8_1px,transparent_1px)] bg-[length:24px_24px]"></div>
            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <div className="relative border-l-2 border-slate-100 dark:border-slate-800 ml-6 md:ml-12 space-y-12">
                    <EditableRepeater
                        items={items || []}
                        onUpdate={(newItems) => onUpdate?.('items', newItems)}
                        isEditing={isEditing}
                        renderItem={(item: any) => (
                            <div className="relative pl-8 md:pl-12">
                                {/* Dot */}
                                <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-white dark:bg-slate-950 border-4 border-slate-200 dark:border-slate-700"></div>

                                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-2">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                        {item.phaseTitle || "Phase name"}
                                    </h3>
                                    <span className="text-xs font-mono py-1 px-2 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 uppercase tracking-widest">
                                        {item.timeRange || "Month 1-3"}
                                    </span>
                                </div>

                                <p className="text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                                    {item.description || "Description of outcome."}
                                </p>
                            </div>
                        )}
                        newItemTemplate={{ phaseTitle: 'Foundation', timeRange: 'Month 1', description: 'Systems setup.' }}
                    />
                </div>
            </div>
        </section>
    );
};
