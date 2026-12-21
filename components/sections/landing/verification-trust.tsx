"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';
import { ShieldCheck, Check } from 'lucide-react';

export const VerificationTrust: React.FC<SectionProps> = ({ heading, body, bullets, lineText, speedTip }) => {
    return (
        <section className="py-20 bg-slate-900 border-y border-slate-800 text-white">
            <div className="max-w-4xl mx-auto px-4">
                <div className="bg-gradient-to-br from-blue-900/10 to-transparent p-8 md:p-12 rounded-3xl border border-blue-900/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                        <ShieldCheck size={200} />
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-blue-900/20 rounded-xl text-blue-400">
                                <ShieldCheck size={24} />
                            </div>
                            <h2 className="text-2xl font-bold">{heading || "Why we verify every request"}</h2>
                        </div>

                        <p className="text-slate-400 text-lg mb-8 max-w-2xl">
                            {body || "This is not an open database. It’s a verified MSME matching flow."}
                        </p>

                        <div className="grid sm:grid-cols-2 gap-4 mb-8">
                            {(bullets && bullets.length > 0 ? bullets : [
                                { text: "Reduce incorrect entries" },
                                { text: "Prevent misuse and spam" },
                                { text: "Improve match relevance" },
                                { text: "Keep communication professional" }
                            ]).map((item: any, i: number) => (
                                <div key={i} className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                                    <Check size={16} className="text-[var(--matte-blue)]" />
                                    <span className="text-slate-300 font-medium text-sm">{item.text || item}</span>
                                </div>
                            ))}
                        </div>

                        {lineText && (
                            <div className="flex items-center gap-2 text-sm text-slate-400 border-t border-slate-800/50 pt-6">
                                <span className="w-2 h-2 rounded-full bg-[var(--matte-blue)] animate-pulse" />
                                {lineText}
                            </div>
                        )}

                        {speedTip && (
                            <p className="mt-2 text-xs text-slate-500 italic">
                                {speedTip}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
