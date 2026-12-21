"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';
import { Network } from 'lucide-react';

export const ReferralAngle: React.FC<SectionProps> = ({ heading, bullets, smallLine }) => {
    return (
        <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="max-w-4xl mx-auto px-4">
                <div className="flex flex-col md:flex-row gap-8 md:items-center">
                    <div className="w-full md:w-2/3">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3">
                            <Network className="text-blue-500" />
                            {heading || "Build a stronger MSME network"}
                        </h2>
                        <ul className="space-y-4">
                            {(bullets && bullets.length > 0 ? bullets : [
                                { text: "Get one relevant connection now" },
                                { text: "Build trusted business relationships" },
                                { text: "Exchange referrals with verified MSMEs" }
                            ]).map((item: any, i: number) => (
                                <li key={i} className="flex items-start gap-3 pl-2 border-l-2 border-slate-700">
                                    <span className="text-slate-300 text-lg">{item.text || item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="w-full md:w-1/3 text-right md:border-l border-slate-800 md:pl-8">
                        {smallLine && (
                            <p className="text-xl font-serif italic text-slate-400">
                                "{smallLine}"
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
