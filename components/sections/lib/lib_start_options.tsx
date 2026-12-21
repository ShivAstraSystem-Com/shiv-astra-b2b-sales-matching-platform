
import React from 'react';
import Link from 'next/link';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import ShivAstraLogo from '@/components/ShivAstraLogo';
import { ArrowRight } from 'lucide-react';

const SECTION_SPACING = "py-24";
const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SUBTITLE_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto";

export const StartOptions: React.FC<SectionProps> = ({ heading, subtitle, cards, noteText, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10 overflow-hidden bg-slate-50 dark:bg-slate-950/50`}>
            {/* Background elements */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                <ShivAstraLogo mode="monochrome" className="w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2" />
            </div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className={H2_STYLE + " mb-6"}>
                        <EditableText
                            value={heading || "Start Options"}
                            onChange={(val) => onUpdate?.('heading', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </h2>
                    <div className={SUBTITLE_STYLE}>
                        <EditableText
                            value={subtitle || "Choose your path."}
                            onChange={(val) => onUpdate?.('subtitle', val)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {cards?.map((card: any, idx: number) => {
                        return (
                            <div key={idx} className="relative flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                                <div className="p-10 flex flex-col h-full text-center">
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                        <EditableText
                                            value={card.title || ''}
                                            onChange={(val) => {
                                                const newCards = [...(cards || [])];
                                                newCards[idx] = { ...newCards[idx], title: val };
                                                onUpdate?.('cards', newCards);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </h3>
                                    <div className="text-slate-600 dark:text-slate-400 mb-8 flex-grow leading-relaxed">
                                        <EditableText
                                            value={card.text || ''}
                                            onChange={(val) => {
                                                const newCards = [...(cards || [])];
                                                newCards[idx] = { ...newCards[idx], text: val };
                                                onUpdate?.('cards', newCards);
                                            }}
                                            isEditing={isEditing}
                                            tag="div"
                                        />
                                    </div>

                                    <Link
                                        href={card.ctaUrl || '#'}
                                        className="inline-flex items-center justify-center gap-2 w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors"
                                    >
                                        <EditableText
                                            value={card.ctaText || "Get Started"}
                                            onChange={(val) => {
                                                const newCards = [...(cards || [])];
                                                newCards[idx] = { ...newCards[idx], ctaText: val };
                                                onUpdate?.('cards', newCards);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Footer Note */}
                {noteText && (
                    <div className="mt-12 text-center">
                        <p className="text-xs text-slate-500 dark:text-slate-500 uppercase tracking-wider font-semibold">
                            <EditableText
                                value={noteText}
                                onChange={(val) => onUpdate?.('noteText', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};
