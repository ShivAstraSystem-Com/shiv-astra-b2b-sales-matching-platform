import React from 'react';

/**
 * Universal Abstract Visual Component
 * 
 * Used as a fallback when no image is provided for visual sections.
 * Shows an elegant, brand-aligned abstract pattern instead of placeholder text.
 * 
 * Design: Matte, minimal, wireframe/grid style
 */

export const AbstractVisual: React.FC<{ className?: string }> = ({ className = "" }) => {
    return (
        <div className={`relative w-full h-full flex items-center justify-center overflow-hidden ${className}`}>
            {/* Base gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900" />

            {/* Wireframe grid pattern */}
            <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path
                                d="M 40 0 L 0 0 0 40"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="0.5"
                                className="text-slate-300 dark:text-slate-700"
                            />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            {/* n8n-style node/flow visual */}
            <div className="relative z-10 flex items-center gap-4 opacity-30">
                {/* Node 1 */}
                <div className="w-16 h-16 rounded-xl border-2 border-blue-400 dark:border-blue-600 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                </div>

                {/* Connection line */}
                <div className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-slate-400 dark:from-blue-600 dark:to-slate-600" />

                {/* Node 2 */}
                <div className="w-16 h-16 rounded-xl border-2 border-slate-400 dark:border-slate-600 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-slate-500" />
                </div>

                {/* Connection line */}
                <div className="w-12 h-0.5 bg-gradient-to-r from-slate-400 to-blue-400 dark:from-slate-600 dark:to-blue-600" />

                {/* Node 3 */}
                <div className="w-16 h-16 rounded-xl border-2 border-blue-400 dark:border-blue-600 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                </div>
            </div>

            {/* Subtle overlay texture */}
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.015] mix-blend-overlay pointer-events-none" />
        </div>
    );
};

/**
 * Simple Grid Visual - Alternative pattern
 * Lightweight dotted grid for smaller visual areas
 */
export const GridVisual: React.FC<{ className?: string }> = ({ className = "" }) => {
    return (
        <div className={`relative w-full h-full ${className}`}>
            <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800" />
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#64748b_1.5px,transparent_1.5px)] bg-[length:32px_32px]" />
        </div>
    );
};
