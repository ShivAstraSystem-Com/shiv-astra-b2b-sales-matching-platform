"use client";

import React, { useState } from 'react';
import { SectionProps } from '../restored/shared-types';
import { Plus, Minus } from 'lucide-react';

export const MiniFaqs: React.FC<SectionProps> = ({ faqs }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const defaultFaqs = [
        { q: "Is this really free?", a: "Yes. One match is free, based on fit and availability." },
        { q: "When will I receive the match?", a: "After manual verification—typically 3–7 business days." },
        { q: "Will my data be sold or shared publicly?", a: "No. It’s shared only for matching, never for bulk marketing." },
        { q: "What if no match is available?", a: "We’ll email you an update. Your request stays in review for future matching." }
    ];

    const displayFaqs = (faqs && faqs.length > 0) ? faqs : defaultFaqs;

    return (
        <section className="py-20 bg-slate-950 text-white border-t border-slate-900">
            <div className="max-w-3xl mx-auto px-4">
                <div className="space-y-4">
                    {displayFaqs.map((faq: any, i: number) => (
                        <div key={i} className="border border-slate-800 rounded-xl bg-slate-900/50 overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-800/50 transition-colors"
                            >
                                <span className="font-bold pr-8">{faq.q || faq.question}</span>
                                {openIndex === i ? <Minus size={20} className="text-blue-500 shrink-0" /> : <Plus size={20} className="text-slate-500 shrink-0" />}
                            </button>
                            {openIndex === i && (
                                <div className="p-5 pt-0 text-slate-400 text-sm leading-relaxed border-t border-transparent">
                                    {faq.a || faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
