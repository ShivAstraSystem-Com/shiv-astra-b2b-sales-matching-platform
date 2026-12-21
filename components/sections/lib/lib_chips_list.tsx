
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';

const SECTION_SPACING = "py-24";
const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SUBTITLE_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto";

export const ChipsList: React.FC<SectionProps> = ({ heading, subtitle, chips, microLine, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-900/50 relative z-10 border-t border-slate-200 dark:border-slate-800`}>
            <div className="max-w-4xl mx-auto px-4 text-center">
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
                    <div className={SUBTITLE_STYLE + " mb-12"}>
                        <EditableText
                            value={subtitle}
                            onChange={(val) => onUpdate?.('subtitle', val)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                )}

                {/* Chips Grid */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {chips?.map((chip: string, idx: number) => {
                        if (!chip) return null;
                        return (
                            <div key={idx} className="bg-white dark:bg-slate-800 px-6 py-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200">
                                <EditableText
                                    value={chip}
                                    onChange={(val) => {
                                        const newChips = [...(chips || [])];
                                        newChips[idx] = val;
                                        onUpdate?.('chips', newChips);
                                    }}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </div>
                        );
                    })}
                </div>

                {microLine && (
                    <p className="text-xs text-slate-500 dark:text-slate-500 uppercase tracking-widest font-semibold opacity-75">
                        <EditableText
                            value={microLine}
                            onChange={(val) => onUpdate?.('microLine', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </p>
                )}
            </div>
        </section>
    );
};
