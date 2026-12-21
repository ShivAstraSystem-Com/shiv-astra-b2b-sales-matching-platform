import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { BookOpen, AlertTriangle, Milestone } from 'lucide-react';

export const HowToReadCaseStudies: React.FC<SectionProps> = ({ content, isEditing, onUpdate }) => {
    return (
        <section className="py-16 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex items-center gap-3 mb-8 justify-center">
                    <BookOpen className="text-slate-400" size={20} />
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">
                        <EditableText
                            value={content?.label || "User Guide"}
                            onChange={(val) => onUpdate?.('label', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </h3>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-900 dark:text-slate-100 mb-12">
                    <EditableText
                        value={content?.headline || "How to read these case studies"}
                        onChange={(val) => onUpdate?.('headline', val)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="flex items-start gap-4">
                            <div className="mt-1 text-amber-500 shrink-0">
                                <AlertTriangle size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2">Outcomes are System Effects</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                    <EditableText
                                        value={content?.point1 || "We don't claim magic. Changes in revenue are lagging indicators of changes in system behavior. We focus on the system changes first."}
                                        onChange={(val) => onUpdate?.('point1', val)}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="flex items-start gap-4">
                            <div className="mt-1 text-blue-500 shrink-0">
                                <Milestone size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2">Consistency over Intensity</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                    <EditableText
                                        value={content?.point2 || "Look for stories of stability. The biggest win isn't a viral spike, but the ability to execute the same workflow 50 weeks a year without burnout."}
                                        onChange={(val) => onUpdate?.('point2', val)}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
