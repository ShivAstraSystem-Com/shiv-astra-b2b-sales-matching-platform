
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';

import { EditableRepeater } from '@/components/section-kit/editable-repeater';

export const ServiceModes: React.FC<SectionProps> = ({
    cards, isEditing, onUpdate
}) => {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#94a3b8_1px,transparent_1px)] bg-[length:20px_20px]"></div>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <EditableRepeater
                    items={cards || []}
                    onUpdate={(newItems) => onUpdate?.('cards', newItems)}
                    isEditing={isEditing}
                    className="grid md:grid-cols-3 gap-8"
                    renderItem={(item: any) => <ModeCard item={item} />}
                    newItemTemplate={{
                        title: 'Mode name',
                        description: 'Description of this mode.',
                        badge: 'Recommended',
                        isHybrid: false
                    }}
                />
            </div>
        </section>
    );
};

const ModeCard = ({ item }: { item: any }) => {
    const isHybrid = item.isHybrid === true || item.isHybrid === 'true'; // Handle string toggle from some builders

    return (
        <div className={`relative p-8 rounded-2xl border transition-all duration-300 flex flex-col h-full ${isHybrid
            ? 'bg-white dark:bg-slate-800 border-blue-500 shadow-xl scale-105 z-10'
            : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
            }`}>
            {/* Badge - Only show if provided, recommended enforced for Hybrid by request but flexible via props */}
            {item.badge && (
                <div className="absolute -top-3 left-8 px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                    {item.badge}
                </div>
            )}

            <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {item.title || "Mode title"}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed min-h-[60px]">
                    {item.description || "Mode description."}
                </p>
            </div>

            <div className="space-y-4 mb-8 flex-grow">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Best for</h4>
                <ul className="space-y-2">
                    {/* Render raw array or parse if needed. For simplicity assuming array of strings or simple object */}
                    {Array.isArray(item.bullets) ? item.bullets.map((b: any, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                            <span className="text-blue-500">•</span>
                            <span>{(typeof b === 'object' && b !== null && 'text' in b) ? (b as any).text : (typeof b === 'string' ? b : '')}</span>
                        </li>
                    )) : (
                        <li className="text-sm text-slate-500 italic">No bullets added</li>
                    )}
                </ul>
            </div>

            {item.notes && (
                <div className="pt-6 border-t border-slate-100 dark:border-slate-700/50 mt-auto">
                    <p className="text-xs text-slate-500 text-center">
                        {item.notes}
                    </p>
                </div>
            )}
        </div>
    )
}
