import React from 'react';
import WorkflowBackgroundSVG from '@/components/visuals/workflow-background';

export interface SalesHeroProps {
    title?: string;
    subtitle?: string;
    trustText?: string;
    dataPromise?: string;
    ctaLabel?: string;
    ctaMicrocopy?: string;
    infographicSteps?: { title: string }[];
}

export function SalesHero({
    title = "Request Your 1 Free MSME Match",
    subtitle = "Fill this short form. We manually verify every request and connect you with one relevant business match where available.",
    trustText = "Takes 2–4 minutes • Manual verification • Update within 3–7 business days",
    dataPromise = "Your details are shared only for matching purposes. No bulk marketing. No reselling.",
    ctaLabel = "Start Free Match Form",
    ctaMicrocopy = "You’ll receive a confirmation update instantly after submission.",
    infographicSteps = [
        { title: "Submit" },
        { title: "Verify" },
        { title: "Match" }
    ]
}: SalesHeroProps) {

    const scrollToForm = () => {
        const formElement = document.getElementById('sales-form-start');
        if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative w-full py-12 md:py-20 overflow-hidden bg-slate-950 text-white border-b border-slate-800">
            {/* Dotted Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
            </div>

            {/* Brand Motion (Subtle) */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse" />

            <div className="container relative z-10 px-4 mx-auto max-w-lg md:max-w-2xl text-center">

                {/* H1 */}
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
                    {title}
                </h1>

                {/* Subtitle */}
                <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                    {subtitle}
                </p>

                {/* Trust Line */}
                <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-slate-400 mb-8 font-medium bg-slate-900/50 py-1 px-3 rounded-full w-fit mx-auto border border-slate-800/50">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    {trustText}
                </div>

                {/* Infographic Strip */}
                <div className="flex items-center justify-center mb-8 relative">
                    <div className="absolute top-1/2 left-10 right-10 h-0.5 bg-slate-800 -z-10" />
                    <div className="flex justify-between w-full max-w-xs px-4">
                        {infographicSteps.map((step, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 bg-slate-950 px-2">
                                <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-blue-400">
                                    {i + 1}
                                </div>
                                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{step.title}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <button
                    onClick={scrollToForm}
                    className="w-full md:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-95 text-lg"
                >
                    {ctaLabel}
                </button>
                <p className="mt-3 text-xs text-slate-500">
                    {ctaMicrocopy}
                </p>

                {/* Data Promise */}
                <div className="mt-8 pt-6 border-t border-slate-800/50">
                    <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5 opacity-80">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        {dataPromise}
                    </p>
                </div>

            </div>
        </section>
    );
}
