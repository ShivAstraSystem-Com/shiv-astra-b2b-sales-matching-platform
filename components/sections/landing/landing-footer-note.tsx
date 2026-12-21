"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';

export const LandingFooterNote: React.FC<SectionProps> = ({ text }) => {
    return (
        <section className="py-8 bg-slate-950 text-center px-4 border-t border-slate-900">
            <p className="text-xs text-slate-600 max-w-2xl mx-auto">
                {text || "By submitting the form, you agree to share your business requirement summary only for matching purposes."}
            </p>
        </section>
    );
};
