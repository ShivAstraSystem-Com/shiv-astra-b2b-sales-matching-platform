
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { User, FileText, Calendar, Clock, CheckCircle } from 'lucide-react';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SECTION_SPACING = "py-24";
const SUBTITLE_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto";

export const HandoverCard: React.FC<SectionProps> = ({ heading, subtitle, lines, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-900/50 relative z-10 overflow-hidden`}>
            <div className="max-w-4xl mx-auto px-4 text-center">
                {heading && (
                    <div className="mb-12">
                        <h2 className={H2_STYLE + " mb-4"}>
                            <EditableText
                                value={heading}
                                onChange={(val) => onUpdate?.('heading', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h2>
                        <div className={SUBTITLE_STYLE}>
                            <EditableText
                                value={subtitle}
                                onChange={(val) => onUpdate?.('subtitle', val)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                    </div>
                )}

                {/* Handover Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-8 max-w-2xl mx-auto text-left relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-green-500"></div>
                    <div className="flex items-center gap-3 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                        <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600">
                            <CheckCircle size={20} />
                        </div>
                        <div className="font-bold text-slate-900 dark:text-white">Confidential Handover Note</div>
                        <div className="ml-auto text-xs text-slate-400 font-mono">ID: #LEAD-829</div>
                    </div>

                    <div className="space-y-5">
                        {lines?.map((line: any, idx: number) => {
                            const [label, ...rest] = (line.text || '').split(':');
                            const value = rest.join(':');

                            return (
                                <div key={idx} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                                    <div className="w-24 shrink-0 text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
                                        <EditableText
                                            value={label}
                                            onChange={(val) => {
                                                const newLines = [...(lines || [])];
                                                newLines[idx] = { text: `${val}:${value}` };
                                                onUpdate?.('lines', newLines);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </div>
                                    <div className="flex-1 text-slate-800 dark:text-slate-200 font-medium bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                                        <EditableText
                                            value={value || ''}
                                            onChange={(val) => {
                                                const newLines = [...(lines || [])];
                                                newLines[idx] = { text: `${label}:${val}` };
                                                onUpdate?.('lines', newLines);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
