import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import ShivAstraLogo from '@/components/ShivAstraLogo';
import { ProcessWorkflowBg } from '@/components/visuals/workflow-overlay';
import { EditableText } from '@/components/section-kit/editable-text';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const H3_STYLE = "text-xl font-semibold text-slate-900 dark:text-white";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const SECTION_SPACING = "py-24";
const CARD_STYLE = "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-200 shadow-sm hover:shadow-md";

export const ProcessSteps: React.FC<SectionProps> = ({ title, subtitle, items, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10 bg-white dark:bg-slate-950 overflow-hidden`}>
            <ProcessWorkflowBg />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className={H2_STYLE + " mb-4"}>
                        <EditableText
                            value={title}
                            onChange={(value) => onUpdate?.('title', value)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </h2>
                </div>
                <div className="grid md:grid-cols-4 gap-6 relative z-10">
                    {items?.map((step: any, i: number) => (
                        <div key={i} className={`${CARD_STYLE} relative overflow-hidden group bg-white/80 dark:bg-slate-900/80 backdrop-blur`}>
                            <div className="absolute top-0 right-0 opacity-10">
                                <ShivAstraLogo mode="monochrome" className="w-24 h-24 transform translate-x-4 -translate-y-4" />
                            </div>
                            <div className="text-5xl font-black text-slate-100 dark:text-slate-800 mb-4">{step.itemValue}</div>
                            <h3 className={H3_STYLE + " mb-3 relative z-10"}>
                                <EditableText
                                    value={step.itemTitle}
                                    onChange={(val) => {
                                        const newItems = [...(items || [])];
                                        newItems[i] = { ...newItems[i], itemTitle: val };
                                        onUpdate?.('items', newItems);
                                    }}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </h3>
                            <div className={BODY_STYLE + " text-sm relative z-10"}>
                                <EditableText
                                    value={step.itemSubtitle}
                                    onChange={(val) => {
                                        const newItems = [...(items || [])];
                                        newItems[i] = { ...newItems[i], itemSubtitle: val };
                                        onUpdate?.('items', newItems);
                                    }}
                                    isEditing={isEditing}
                                    tag="p"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

