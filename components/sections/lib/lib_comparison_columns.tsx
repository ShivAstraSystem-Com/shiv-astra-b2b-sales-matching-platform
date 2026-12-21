
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { Check, X } from 'lucide-react';

const SECTION_SPACING = "py-24";
const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SUBTITLE_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto";

export const ComparisonColumns: React.FC<SectionProps> = ({ heading, subtitle, leftTitle, leftBullets, rightTitle, rightBullets, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} bg-white dark:bg-slate-950 relative z-10`}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    {heading && (
                        <h2 className={H2_STYLE + " mb-6"}>
                            <EditableText
                                value={heading}
                                onChange={(val) => onUpdate?.('heading', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h2>
                    )}
                    {subtitle && (
                        <div className={SUBTITLE_STYLE}>
                            <EditableText
                                value={subtitle}
                                onChange={(val) => onUpdate?.('subtitle', val)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                    )}
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Left Column - Positive */}
                    <div className="bg-green-50/50 dark:bg-green-900/10 p-8 sm:p-10 rounded-3xl border border-green-100 dark:border-green-800/20">
                        <h3 className="text-2xl font-bold text-green-700 dark:text-green-400 mb-8">
                            <EditableText
                                value={leftTitle || "Best fit if..."}
                                onChange={(val) => onUpdate?.('leftTitle', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h3>
                        <ul className="space-y-4">
                            {leftBullets?.map((item: { text: string }, idx: number) => (
                                <li key={idx} className="flex items-start gap-4">
                                    <div className="bg-green-100 dark:bg-green-900/40 rounded-full p-1 mt-0.5 shrink-0">
                                        <Check size={14} className="text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                                        <EditableText
                                            value={item.text}
                                            onChange={(val) => {
                                                const newItems = [...(leftBullets || [])];
                                                newItems[idx] = { text: val };
                                                onUpdate?.('leftBullets', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Column - Negative/Warning */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800">
                        <h3 className="text-2xl font-bold text-slate-500 dark:text-slate-400 mb-8">
                            <EditableText
                                value={rightTitle || "Not a fit if..."}
                                onChange={(val) => onUpdate?.('rightTitle', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h3>
                        <ul className="space-y-4">
                            {rightBullets?.map((item: { text: string }, idx: number) => (
                                <li key={idx} className="flex items-start gap-4 opacity-75">
                                    <div className="bg-slate-200 dark:bg-slate-800 rounded-full p-1 mt-0.5 shrink-0">
                                        <X size={14} className="text-slate-500 dark:text-slate-400" />
                                    </div>
                                    <span className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                        <EditableText
                                            value={item.text}
                                            onChange={(val) => {
                                                const newItems = [...(rightBullets || [])];
                                                newItems[idx] = { text: val };
                                                onUpdate?.('rightBullets', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
