import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    className?: string;
}

export function HeroBadge({ children, className = '' }: BadgeProps) {
    return (
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-slate-800/80 border border-blue-100 dark:border-slate-700 mb-8 ${className}`}>
            <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            <span className="text-sm font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wider">
                {children}
            </span>
        </div>
    );
}

export function SectionBadge({ children, className = '' }: BadgeProps) {
    return (
        <span className={`inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest ${className}`}>
            {children}
        </span>
    );
}
