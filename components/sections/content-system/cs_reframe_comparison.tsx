
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';

export const ReframeComparison: React.FC<SectionProps> = ({
    leftTitle, leftBullets, rightTitle, rightBullets, showDivider, isEditing, onUpdate
}) => {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#94a3b8_1px,transparent_1px)] bg-[length:24px_24px]"></div>
            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-24 relative">

                    {/* Divider Line */}
                    {showDivider !== false && (
                        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-slate-100 dark:bg-slate-800 -translate-x-1/2"></div>
                    )}

                    {/* Left Side: What It IS NOT */}
                    <div className="space-y-8">
                        <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
                            <EditableText
                                value={leftTitle || "What this is NOT"}
                                onChange={(v) => onUpdate?.('leftTitle', v)}
                                isEditing={isEditing}
                                className="text-sm font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase"
                            />
                        </div>
                        <EditableRepeater
                            items={leftBullets || []}
                            onUpdate={(newItems) => onUpdate?.('leftBullets', newItems)}
                            isEditing={isEditing}
                            renderItem={(item: any) => (
                                <div className="flex gap-4 items-start opacity-60 grayscale hover:grayscale-0 transition-all">
                                    <span className="text-slate-300 dark:text-slate-700 text-xl">•</span>
                                    <p className="text-lg text-slate-600 dark:text-slate-400">
                                        {(typeof item === 'object' && item !== null && 'text' in item) ? item.text : (typeof item === 'string' ? item : "Negative point example")}
                                    </p>
                                </div>
                            )}
                            newItemTemplate={{ text: "Just another agency retainer." }}
                        />
                    </div>

                    {/* Right Side: What It IS */}
                    <div className="space-y-8">
                        <div className="pb-4 border-b border-blue-100 dark:border-blue-900/30">
                            <EditableText
                                value={rightTitle || "What this IS"}
                                onChange={(v) => onUpdate?.('rightTitle', v)}
                                isEditing={isEditing}
                                className="text-sm font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase"
                            />
                        </div>
                        <EditableRepeater
                            items={rightBullets || []}
                            onUpdate={(newItems) => onUpdate?.('rightBullets', newItems)}
                            isEditing={isEditing}

                            renderItem={(item: any) => (
                                <div className="flex gap-4 items-start">
                                    <span className="text-blue-500 dark:text-blue-400 text-xl">✓</span>
                                    <p className="text-lg font-medium text-slate-900 dark:text-white">
                                        {(typeof item === 'object' && item !== null && 'text' in item) ? item.text : (typeof item === 'string' ? item : "Positive point example")}
                                    </p>
                                </div>
                            )}
                            newItemTemplate={{ text: "A complete media infrastructure." }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
