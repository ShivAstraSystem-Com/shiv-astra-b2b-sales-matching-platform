"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';
import { CheckCircle2, Gift } from 'lucide-react';

export const OutcomeSection: React.FC<SectionProps> = ({ heading, body, bullets, microNote }) => {
    return (
        <section className="py-20 bg-slate-900 text-white relative">
            <div className="max-w-5xl mx-auto px-4">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="w-full md:w-1/2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-900/30 text-green-400 rounded-full text-xs font-bold uppercase mb-6 tracking-wide border border-green-800">
                            <Gift size={12} /> What you receive
                        </div>
                        <h2 className="text-3xl font-bold mb-4">{heading || "What you receive (free)"}</h2>
                        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                            {body || "You don’t get a list. You get one match + a clean handover."}
                        </p>
                        {microNote && (
                            <p className="text-xs text-slate-600 mt-4 italic border-l-2 border-slate-700 pl-3">
                                {microNote}
                            </p>
                        )}
                    </div>

                    <div className="w-full md:w-1/2">
                        <div className="bg-slate-950 rounded-2xl p-2 border border-slate-800 shadow-xl">
                            <div className="bg-slate-900/50 rounded-xl p-6 md:p-8 space-y-6">
                                {(bullets && bullets.length > 0 ? bullets : [
                                    { text: "1 relevant MSME contact (fit-based)" },
                                    { text: "Requirement summary (offer + need)" },
                                    { text: "Preferred contact method & best time" },
                                    { text: "A clear next step to start the conversation" }
                                ]).map((item: any, i: number) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="mt-1">
                                            <CheckCircle2 size={20} className="text-green-500" />
                                        </div>
                                        <p className="text-slate-300 font-medium">{item.text || item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
