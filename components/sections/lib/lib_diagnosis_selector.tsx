
'use client'; // Client component for interactivity

import React, { useState } from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';
import Link from 'next/link';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SECTION_SPACING = "py-24";

interface Option {
    id: string;
    text: string;
}

export const DiagnosisSelector: React.FC<SectionProps> = ({
    heading, options, ctas, isEditing, onUpdate
}) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Ensure options array exists
    const safeOptions = Array.isArray(options) ? options : [
        { id: 'A', text: 'Option A placeholder' },
        { id: 'B', text: 'Option B placeholder' }
    ];

    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800 relative z-10 overflow-hidden`}>
            {/* Dot Grid Background */}
            <div className="absolute inset-0 opacity-[0.15] dark:opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle, #64748b 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

            <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
                <h2 className={H2_STYLE + " mb-12"}>
                    <EditableText
                        value={heading || "Quick Diagnosis"}
                        onChange={(val) => onUpdate?.('heading', val)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>

                <div className="grid md:grid-cols-2 gap-4 mb-12">
                    {safeOptions.map((opt: any, idx: number) => {
                        const isSelected = selectedId === idx.toString();
                        return (
                            <button
                                key={idx}
                                onClick={() => setSelectedId(idx.toString())}
                                className={`text-left p-6 rounded-xl border transition-all duration-200 flex items-center gap-4 group 
                                    ${isSelected
                                        ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 ring-1 ring-red-200 dark:ring-red-800'
                                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md'
                                    }`}
                            >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-colors
                                    ${isSelected ? 'bg-red-100 text-red-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600'}`}>
                                    {String.fromCharCode(65 + idx)}
                                </div>
                                <div className="text-lg font-medium text-slate-700 dark:text-slate-200">
                                    <EditableText
                                        value={opt.text}
                                        onChange={(val) => {
                                            const newOpts = [...safeOptions];
                                            newOpts[idx] = { ...newOpts[idx], text: val };
                                            onUpdate?.('options', newOpts);
                                        }}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </div>
                                {isSelected && <AlertCircle className="ml-auto text-red-500 animate-pulse" size={20} />}
                            </button>
                        );
                    })}
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                    {ctas?.map((cta: any, idx: number) => (
                        <Link
                            key={idx}
                            href={cta.url || '#'}
                            className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-transform hover:-translate-y-0.5 
                                ${idx === 0
                                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100'
                                    : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 hover:bg-slate-50'}`}
                        >
                            <EditableText
                                value={cta.label || "Action"}
                                onChange={(val) => {
                                    const newCtas = [...(ctas || [])];
                                    newCtas[idx] = { ...newCtas[idx], label: val };
                                    onUpdate?.('ctas', newCtas);
                                }}
                                isEditing={isEditing}
                                tag="span"
                            />
                            <ArrowRight size={16} />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};
