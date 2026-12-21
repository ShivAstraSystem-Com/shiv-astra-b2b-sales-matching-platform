import React from 'react';
import Link from 'next/link';
import { SectionProps } from '@/components/section-kit/types';
import { Bot, ArrowRight } from 'lucide-react';
import { CalculatorWorkflowBg } from '@/components/visuals/workflow-overlay';
import { EditableText } from '@/components/section-kit/editable-text';

const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";

export const AgentTeaser: React.FC<SectionProps> = ({ title, items, ctaPrimaryLabel, isEditing, onUpdate }) => {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative z-10 overflow-hidden">
            <CalculatorWorkflowBg />
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <div className="w-16 h-16 bg-[var(--matte-blue)] rounded-2xl mx-auto flex items-center justify-center text-white mb-6 shadow-sm">
                    <Bot size={32} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
                    <EditableText
                        value={title || "Ask ShivAstra Agent"}
                        onChange={(value) => onUpdate?.('title', value)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm max-w-2xl mx-auto mb-8 bg-opacity-80 backdrop-blur-sm">
                    <div className="flex flex-wrap justify-center gap-3">
                        {items?.map((item: { itemTitle?: string }, i: number) => (
                            <Link key={i} href="/agent">
                                <div className="px-4 py-2 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-full text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors border border-transparent hover:border-blue-200 dark:hover:border-blue-800" aria-label={item.itemTitle}>
                                    <EditableText
                                        value={item.itemTitle || ''}
                                        onChange={(val) => {
                                            const newItems = [...(items || [])];
                                            newItems[i] = { ...newItems[i], itemTitle: val };
                                            onUpdate?.('items', newItems);
                                        }}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
                <Link href="/agent">
                    <div className={BTN_PRIMARY} aria-label={ctaPrimaryLabel || "Open Agent"}>
                        <EditableText
                            value={ctaPrimaryLabel || "Open Agent"}
                            onChange={(val) => onUpdate?.('ctaPrimaryLabel', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                        <ArrowRight size={18} />
                    </div>
                </Link>
            </div>
        </section>
    );
};

