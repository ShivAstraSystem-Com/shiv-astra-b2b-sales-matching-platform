"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';
import { Scale } from 'lucide-react';

export const CleanMatchingRules: React.FC<SectionProps> = ({ heading, body, rules, microLine }) => {
    return (
        <section className="py-20 bg-slate-950 text-white border-b border-slate-900">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <div className="inline-flex items-center justify-center p-3 bg-slate-900 rounded-full text-slate-400 mb-6">
                    <Scale size={24} />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">{heading || "Clean matching standards"}</h2>
                <p className="text-slate-400 mb-10 max-w-2xl mx-auto">{body || "To keep this network valuable:"}</p>

                <div className="grid sm:grid-cols-2 text-left gap-4 max-w-3xl mx-auto">
                    {(rules && rules.length > 0 ? rules : [
                        { text: "One free match per business" },
                        { text: "Manual review before connection" },
                        { text: "Low-quality entries rejected" },
                        { text: "No data reselling" },
                        { text: "Opt-out anytime" },
                        { text: "Respectful contact only" }
                    ]).map((rule: any, i: number) => (
                        <div key={i} className="flex items-center gap-3 p-4 bg-slate-900 rounded-lg border border-slate-800">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span className="text-slate-300 font-medium">{rule.text || rule}</span>
                        </div>
                    ))}
                </div>

                {microLine && (
                    <p className="mt-10 text-sm font-bold tracking-wider text-slate-500 uppercase">
                        {microLine}
                    </p>
                )}
            </div>
        </section>
    );
};
