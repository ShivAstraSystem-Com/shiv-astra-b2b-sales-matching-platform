"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';
import { ListChecks } from 'lucide-react';

export const FormPreview: React.FC<SectionProps> = ({ heading, body, bullets, lineText }) => {
    return (
        <section className="py-20 bg-slate-900 text-white relative border-b border-slate-800">
            <div className="max-w-3xl mx-auto px-4">
                <div className="bg-slate-950 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden">
                    <div className="bg-slate-800/50 p-4 border-b border-slate-800 flex items-center gap-3">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500/50 text-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50 text-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500/50 text-green-500" />
                        </div>
                        <div className="text-xs text-slate-500 font-mono flex-1 text-center pr-12">MATCHING FORM PREVIEW</div>
                    </div>

                    <div className="p-8 md:p-10">
                        <div className="mb-8 text-center">
                            <h2 className="text-2xl font-bold mb-2">{heading || "What you’ll share in the form"}</h2>
                            <p className="text-slate-400 text-sm">{body || "We only ask what’s needed for accurate matching:"}</p>
                        </div>

                        <div className="space-y-4 max-w-lg mx-auto">
                            {(bullets && bullets.length > 0 ? bullets : [
                                { text: "Business name + city" },
                                { text: "Service/product category" },
                                { text: "Current requirement (need)" },
                                { text: "Preferred contact method" },
                                { text: "Service area" },
                                { text: "Consent to match" }
                            ]).map((item: any, i: number) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800/50 hover:border-slate-700 transition-colors">
                                    <div className="w-5 h-5 rounded border-2 border-slate-600 flex items-center justify-center">
                                        <div className="w-2.5 h-2.5 bg-blue-500 rounded-sm" />
                                    </div>
                                    <span className="text-slate-300 font-medium text-sm">{item.text || item}</span>
                                </div>
                            ))}
                        </div>

                        {lineText && (
                            <div className="mt-8 text-center text-xs text-slate-500 border-t border-slate-900 pt-6">
                                {lineText}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
