import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { Database, CheckCircle } from 'lucide-react';

import { EditableText } from '@/components/section-kit/editable-text';

export const SetupFeeStrip: React.FC<SectionProps> = ({ title, items, isEditing, onUpdate }) => {
    return (
        <section className="py-12 bg-slate-900 dark:bg-slate-950 border-y border-slate-800 relative z-20">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shrink-0">
                        <Database size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">
                            <EditableText
                                value={title}
                                onChange={(val) => onUpdate?.('title', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h3>
                    </div>
                </div>
                <div className="h-8 w-px bg-slate-700 hidden md:block"></div>
                <div className="flex flex-wrap justify-center gap-6">
                    {items?.map((item: any, i: number) => (
                        <div key={i} className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                            <CheckCircle size={16} className="text-green-500" />
                            <span>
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
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

