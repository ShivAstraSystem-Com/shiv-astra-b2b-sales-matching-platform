import React from 'react';
import { SectionProps } from '@/components/section-kit/types';

import { EditableText } from '@/components/section-kit/editable-text';

export const CaseStudiesFilter: React.FC<SectionProps> = ({ content, isEditing, onUpdate }) => {
    // Default categories if none provided
    const items = content?.items || [
        { itemTitle: 'All' },
        { itemTitle: 'Content System' },
        { itemTitle: 'Lead-to-Meet' },
        { itemTitle: 'Visibility' },
        { itemTitle: 'Conversations' },
        { itemTitle: 'Structure' }
    ];

    // State for active filter (frontend only for now)
    const [activeFilter, setActiveFilter] = React.useState('All');

    return (
        <section className="py-8 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 sticky top-[70px] z-40 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex overflow-x-auto pb-2 -mb-2 scrollbar-hide gap-3 mask-linear-fade">
                    {items.map((item: any, index: number) => {
                        const isActive = activeFilter === item.itemTitle;
                        return (
                            <button
                                key={item.itemTitle}
                                onClick={() => setActiveFilter(item.itemTitle)}
                                className={`px - 6 py - 2 rounded - full text - sm font - medium transition - colors duration - 300 whitespace - nowrap
                                    ${isActive
                                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-md ring-1 ring-slate-900 dark:ring-slate-100 transform scale-105'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 border border-transparent hover:border-slate-300 dark:hover:border-slate-700'
                                    } `}
                            >
                                <EditableText
                                    value={item.itemTitle}
                                    onChange={(val) => onUpdate?.(`items.${index}.itemTitle`, val)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}

