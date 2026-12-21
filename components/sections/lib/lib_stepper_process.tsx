
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SECTION_SPACING = "py-24";

export const StepperProcess: React.FC<SectionProps> = ({ heading, subtitle, steps, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} bg-white dark:bg-slate-950 relative z-10 overflow-hidden`}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className={H2_STYLE + " mb-6"}>
                        <EditableText
                            value={heading || "How We Work"}
                            onChange={(val) => onUpdate?.('heading', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </h2>
                    <div className="text-lg text-slate-600 dark:text-slate-400">
                        <EditableText
                            value={subtitle || "Our Process"}
                            onChange={(val) => onUpdate?.('subtitle', val)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[40px] left-0 right-0 h-0.5 bg-slate-100 dark:bg-slate-800 z-0"></div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                        {steps?.map((step: any, idx: number) => (
                            <div key={idx} className="relative group">
                                <div className="flex flex-col items-center text-center">
                                    {/* Number Circle */}
                                    <div className="w-20 h-20 rounded-full bg-white dark:bg-slate-900 border-4 border-slate-100 dark:border-slate-800 flex items-center justify-center mb-6 shadow-sm group-hover:border-blue-100 dark:group-hover:border-blue-900/40 transition-colors z-10">
                                        <span className="text-2xl font-bold text-slate-300 dark:text-slate-700 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {idx + 1}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                                        <EditableText
                                            value={step.title}
                                            onChange={(val) => {
                                                const newSteps = [...(steps || [])];
                                                newSteps[idx] = { ...newSteps[idx], title: val };
                                                onUpdate?.('steps', newSteps);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </h3>
                                    <div className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xs">
                                        <EditableText
                                            value={step.text}
                                            onChange={(val) => {
                                                const newSteps = [...(steps || [])];
                                                newSteps[idx] = { ...newSteps[idx], text: val };
                                                onUpdate?.('steps', newSteps);
                                            }}
                                            isEditing={isEditing}
                                            tag="p"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
