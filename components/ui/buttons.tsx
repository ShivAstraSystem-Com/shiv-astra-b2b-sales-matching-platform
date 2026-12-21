import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    icon?: React.ReactNode;
}

export function PrimaryButton({ children, className = '', ...props }: ButtonProps) {
    return (
        <button
            className={`px-8 py-4 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-sm ${className}`}
            {...props}
        >
            {children}
            <ArrowRight size={18} />
        </button>
    );
}

export function SecondaryButton({ children, className = '', ...props }: ButtonProps) {
    return (
        <button
            className={`px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

export function WhatsAppCTA({ children, className = '', ...props }: ButtonProps) {
    return (
        <button
            className={`px-8 py-4 bg-[var(--matte-green)] hover:bg-[var(--matte-green-hover)] text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-sm ${className}`}
            {...props}
        >
            <MessageCircle size={20} />
            {children}
        </button>
    );
}
