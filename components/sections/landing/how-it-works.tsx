"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';

export const HowItWorks: React.FC<SectionProps> = ({ heading, steps, noteText }) => {
    return (
        <section className="py-20 bg-slate-950 text-white relative overflow-hidden border-t border-slate-900">
            {/* Background Grid Line */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-slate-800/50 -translate-y-1/2 hidden md:block" />

            <div className="max-w-6xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-2xl sm:text-3xl font-bold">{heading || "How the free match works"}</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {(steps && steps.length > 0 ? steps : [
                        { title: "Submit your details", text: "What you offer + what you need right now." },
                        { title: "Manual verification", text: "We review entries (3–7 days) to keep it clean." },
                        { title: "We connect one match", text: "If a fit is available, we introduce both sides." }
                    ]).map((step: any, i: number) => (
                        <div key={i} className="relative group">
                            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl relative z-10 hover:border-blue-900/50 transition-colors h-full flex flex-col items-center text-center">
                                <div className="w-12 h-12 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center text-xl font-bold text-slate-500 mb-6 group-hover:text-blue-400 group-hover:border-blue-900 transition-all shadow-lg shadow-black/20">
                                    {i + 1}
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{step.text}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {noteText && (
                    <div className="mt-12 text-center">
                        <p className="inline-block px-4 py-2 bg-slate-900/50 rounded-lg text-xs text-slate-500 border border-slate-800/50">
                            {noteText}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};
