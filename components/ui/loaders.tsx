import React from 'react';
import { Loader2, AlertCircle } from 'lucide-react';

export function VideoLoader() {
    return (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 dark:bg-slate-900/60 backdrop-blur-md z-10">
            <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
        </div>
    );
}

export function ErrorState({ message = "Visual Unavailable" }: { message?: string }) {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 z-10 border border-slate-200 dark:border-slate-800 rounded-xl">
            <AlertCircle className="w-10 h-10 text-slate-400 mb-2" />
            <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">{message}</span>
        </div>
    );
}
