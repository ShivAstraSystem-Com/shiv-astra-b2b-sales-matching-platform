import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { User } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const SECTION_SPACING = "py-24";

export const FounderSpotlight: React.FC<SectionProps> = ({ title, items, isEditing, onUpdate }) => {
    const founder = items?.[0];
    return (
        <section className={`${SECTION_SPACING} relative z-10 bg-slate-50 dark:bg-slate-900/50`}>
            <div className="max-w-6xl mx-auto px-4">
                <h2 className={H2_STYLE + " mb-12 text-center"}>
                    <EditableText
                        value={title}
                        onChange={(value) => onUpdate?.('title', value)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative aspect-square md:aspect-[4/5] bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden flex items-center justify-center">
                        <div className="text-slate-400 font-bold uppercase tracking-widest flex flex-col items-center gap-4">
                            <User size={64} />
                            <span>Founder Photo</span>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                            <EditableText
                                value={founder?.itemTitle}
                                onChange={(val) => {
                                    const newItems = [...(items || [])];
                                    if (newItems[0]) {
                                        newItems[0] = { ...newItems[0], itemTitle: val };
                                        onUpdate?.('items', newItems);
                                    }
                                }}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h3>
                        <p className="text-blue-600 dark:text-blue-400 font-medium mb-6">Founder, ShivAstra System</p>
                        <div className={BODY_STYLE + " mb-8"}>
                            <EditableText
                                value={founder?.itemSubtitle}
                                onChange={(val) => {
                                    const newItems = [...(items || [])];
                                    if (newItems[0]) {
                                        newItems[0] = { ...newItems[0], itemSubtitle: val };
                                        onUpdate?.('items', newItems);
                                    }
                                }}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>

                        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">How we think</h4>
                        <ul className="space-y-4">
                            {founder?.itemItems?.map((point: string, i: number) => (
                                <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 shrink-0"></div>
                                    <span>
                                        <EditableText
                                            value={point}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                const newPoints = [...(newItems[0].itemItems || [])];
                                                newPoints[i] = val;
                                                newItems[0] = { ...newItems[0], itemItems: newPoints };
                                                onUpdate?.('items', newItems);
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
    )
}

