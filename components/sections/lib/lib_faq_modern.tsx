import React, { useState } from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';

import Link from 'next/link';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SECTION_SPACING = "py-24";

export const FaqModern: React.FC<SectionProps> = ({ title, items, isEditing, onUpdate }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className={`${SECTION_SPACING} bg-white dark:bg-slate-950 relative z-10`}>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className={H2_STYLE + " text-center mb-12"}>
                    <EditableText
                        value={title}
                        onChange={(value) => onUpdate?.('title', value)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className="space-y-4">
                    {items?.map((item: any, i: number) => (
                        <div key={i} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-5 text-left bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                            >
                                <span className="font-bold text-slate-800 dark:text-slate-200">
                                    <EditableText
                                        value={item.itemTitle}
                                        onChange={(val) => {
                                            const newItems = [...(items || [])];
                                            newItems[i] = { ...newItems[i], itemTitle: val };
                                            onUpdate?.('items', newItems);
                                        }}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </span>
                                {openIndex === i ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                            </button>
                            {openIndex === i && (
                                <div className="p-5 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
                                    <div className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        <EditableText
                                            value={item.itemSubtitle}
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
                            )}
                        </div>
                    ))}
                </div>
                <div className="text-center mt-10">
                    <Link href="/faq" className="text-blue-600 dark:text-blue-400 font-bold text-sm hover:underline" prefetch={false}>See all FAQs</Link>
                </div>
            </div>
        </section>
    );
};

