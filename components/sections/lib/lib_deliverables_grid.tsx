
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { Box, Check } from 'lucide-react';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SECTION_SPACING = "py-24";
const SUBTITLE_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto";

export const DeliverablesGrid: React.FC<SectionProps> = ({ heading, subtitle, bullets, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} bg-white dark:bg-slate-950 relative z-10 overflow-hidden`}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className={H2_STYLE + " mb-6"}>
                        <EditableText
                            value={heading || "What You Receive"}
                            onChange={(val) => onUpdate?.('heading', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </h2>
                    <div className={SUBTITLE_STYLE}>
                        <EditableText
                            value={subtitle || "Deliverables"}
                            onChange={(val) => onUpdate?.('subtitle', val)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {bullets?.map((item: any, idx: number) => (
                        <div key={idx} className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex items-start gap-4 hover:border-blue-200 dark:hover:border-blue-900 transition-colors group">
                            <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center shrink-0 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <Box size={20} />
                            </div>
                            <div className="flex-1">
                                <div className="font-bold text-slate-900 dark:text-white mb-1">
                                    <EditableText
                                        value={item.text}
                                        onChange={(val) => {
                                            const newBullets = [...(bullets || [])];
                                            newBullets[idx] = { text: val };
                                            onUpdate?.('bullets', newBullets);
                                        }}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </div>
                                <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">Deliverable {idx + 1}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
