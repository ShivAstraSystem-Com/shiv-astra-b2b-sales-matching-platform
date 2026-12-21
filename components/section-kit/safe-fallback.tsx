
import React from 'react';

export const SafeFallbackSection = ({ type, message }: { type?: string, message?: string }) => {
    return (
        <div className="py-12 border-y-2 border-dashed border-red-200 bg-red-50 dark:bg-red-950/20 text-center rounded-lg m-4">
            <h3 className="text-red-700 dark:text-red-400 font-bold text-lg mb-2">
                Section Load Error
            </h3>
            <p className="text-red-600 dark:text-red-500 text-sm">
                {message || `The section type "${type}" could not be loaded safely.`}
            </p>
            <div className="mt-4 text-xs font-mono bg-white dark:bg-black p-2 inline-block rounded border border-red-100 dark:border-red-900">
                Type: {type || 'Unknown'}
            </div>
        </div>
    );
};
