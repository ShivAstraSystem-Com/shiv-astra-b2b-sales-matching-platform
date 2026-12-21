import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export function StandardCard({ children, className = '', ...props }: CardProps) {
    return (
        <div
            className={`bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function HighlightCard({ children, className = '', ...props }: CardProps) {
    return (
        <div
            className={`bg-[var(--matte-blue)]/5 dark:bg-[var(--matte-blue)]/10 p-8 rounded-2xl border border-[var(--matte-blue)] ring-4 ring-[var(--matte-blue)]/10 shadow-sm relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}
