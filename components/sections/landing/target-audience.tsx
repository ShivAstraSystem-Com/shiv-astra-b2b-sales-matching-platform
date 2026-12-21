"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';
import { CheckCircle2, XCircle } from 'lucide-react';

export const TargetAudience: React.FC<SectionProps> = ({ heading, bestFitBullets, notFitBullets }) => {
    return (
        <section className="py-20 bg-slate-950 text-white">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-2xl sm:text-3xl font-bold">{heading || "This is for serious MSME owners"}</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Best Fit */}
                    <div className="bg-slate-900/30 border border-green-900/30 rounded-2xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-600 to-green-400" />
                        <h3 className="text-xl font-bold text-green-400 mb-6 flex items-center gap-2">
                            Best Fit for:
                        </h3>
                        <ul className="space-y-4">
                            {(bestFitBullets && bestFitBullets.length > 0 ? bestFitBullets : [
                                { text: "Clear service/product offering" },
                                { text: "Real requirement (need)" },
                                { text: "Availability to respond" }
                            ]).map((item: any, i: number) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 size={20} className="text-green-500 mt-0.5 shrink-0" />
                                    <span className="text-slate-300">{item.text || item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Not Fit */}
                    <div className="bg-slate-900/30 border border-red-900/30 rounded-2xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-red-400" />
                        <h3 className="text-xl font-bold text-red-400 mb-6 flex items-center gap-2">
                            Not for:
                        </h3>
                        <ul className="space-y-4">
                            {(notFitBullets && notFitBullets.length > 0 ? notFitBullets : [
                                { text: "People looking for bulk leads" },
                                { text: "Fake/incomplete submissions" },
                                { text: "Businesses who don't respond" }
                            ]).map((item: any, i: number) => (
                                <li key={i} className="flex items-start gap-3">
                                    <XCircle size={20} className="text-red-500 mt-0.5 shrink-0" />
                                    <span className="text-slate-400">{item.text || item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
