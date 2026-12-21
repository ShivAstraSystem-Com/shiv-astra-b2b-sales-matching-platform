"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';
import { CheckCircle2 } from 'lucide-react';

export const QuickTrustStrip: React.FC<SectionProps> = ({ items }) => {
    return (
        <section className="bg-slate-900 border-y border-slate-800 py-6 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                    {/* If items is passed, use it. Else default */}
                    {(items && items.length > 0 ? items : [
                        { text: "Fit-based matching" },
                        { text: "Spam-free network" },
                        { text: "No bulk sharing" },
                        { text: "Matching with consent only" }
                    ]).map((item: any, i: number) => (
                        <div key={i} className="flex items-center gap-2 text-slate-300 font-medium text-sm sm:text-base whitespace-nowrap">
                            <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                            <span>{item.text || item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
