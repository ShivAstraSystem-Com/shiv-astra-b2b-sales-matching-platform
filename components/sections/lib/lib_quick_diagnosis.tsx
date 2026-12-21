import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { ArrowRight, AlertTriangle, Workflow } from 'lucide-react';
import ShivAstraLogo from '@/components/ShivAstraLogo'; // Check path
import { EditableText } from '@/components/section-kit/editable-text';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";

export const QuickDiagnosis: React.FC<SectionProps> = ({
    title, leftTitle, rightTitle, ctaPrimaryLabel, ctaSecondaryLabel, onContactClick, isEditing, onUpdate
}) => {
    return (
        <section className="py-20 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative z-10 overflow-hidden">
            {/* Dot Grid Background */}
            <div className="absolute inset-0 opacity-[0.15] dark:opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle, #64748b 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-10">
                    <h2 className={H2_STYLE}>
                        <EditableText
                            value={title || "Diagnosis"}
                            onChange={(value) => onUpdate?.('title', value)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
                    <div className="bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center relative overflow-hidden group hover:border-red-200 dark:hover:border-red-900/50 transition-colors">
                        <div className="absolute -right-6 -bottom-6 opacity-5">
                            <ShivAstraLogo mode="monochrome" className="w-24 h-24" />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center justify-center mb-4"><AlertTriangle size={20} /></div>
                        <div className="text-slate-700 dark:text-slate-300 font-medium relative z-10">
                            <EditableText
                                value={leftTitle || "Problem A"}
                                onChange={(value) => onUpdate?.('leftTitle', value)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center relative overflow-hidden group hover:border-green-200 dark:hover:border-green-900/50 transition-colors">
                        <div className="absolute -left-6 -bottom-6 opacity-5 transform scale-x-[-1]">
                            <ShivAstraLogo mode="monochrome" className="w-24 h-24" />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center mb-4"><Workflow size={20} /></div>
                        <div className="text-slate-700 dark:text-slate-300 font-medium relative z-10">
                            <EditableText
                                value={rightTitle || "Solution B"}
                                onChange={(value) => onUpdate?.('rightTitle', value)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button onClick={onContactClick} className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2" aria-label={ctaPrimaryLabel || "Action 1"}>
                        <EditableText
                            value={ctaPrimaryLabel || "Action 1"}
                            onChange={(value) => onUpdate?.('ctaPrimaryLabel', value)}
                            isEditing={isEditing}
                            tag="span"
                        />
                        <ArrowRight size={16} />
                    </button>
                    <button onClick={onContactClick} className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2" aria-label={ctaSecondaryLabel || "Action 2"}>
                        <EditableText
                            value={ctaSecondaryLabel || "Action 2"}
                            onChange={(value) => onUpdate?.('ctaSecondaryLabel', value)}
                            isEditing={isEditing}
                            tag="span"
                        />
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
}

