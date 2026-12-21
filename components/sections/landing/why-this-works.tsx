"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';
import { Target, Shield, Users, Database } from 'lucide-react';

export const WhyThisWorks: React.FC<SectionProps> = ({ heading, body, cards }) => {
    // Default icons mapping
    const icons = [Target, Users, Shield, Database];

    return (
        <section className="py-20 bg-slate-950 text-white relative border-b border-slate-900">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12 max-w-2xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-4">{heading || "Not random leads. Clean matching."}</h2>
                    <p className="text-slate-400">{body || "Most “lead databases” fail because they are random. This system works because it’s built on intent + relevance."}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(cards && cards.length > 0 ? cards : [
                        { title: "Relevant match only", text: "(category + location + real requirement)" },
                        { title: "One clean intro", text: "(with context, not spreadsheets)" },
                        { title: "No spam/blasting", text: "No reselling your data" },
                        { title: "Long-term connections", text: "Built for MSME referral growth" }
                    ]).map((card: any, i: number) => {
                        const Icon = icons[i % icons.length];
                        return (
                            <div key={i} className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-blue-900/50 transition-colors">
                                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-blue-400 mb-4">
                                    <Icon size={20} />
                                </div>
                                <h3 className="font-bold text-slate-200 mb-2">{card.title}</h3>
                                <p className="text-sm text-slate-500">{card.text}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
};
