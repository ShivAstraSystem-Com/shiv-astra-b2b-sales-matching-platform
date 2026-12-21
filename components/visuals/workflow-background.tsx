import React from 'react';

export default function WorkflowBackgroundSVG() {
    return (
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden">
            <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M0 0 L100 100" stroke="currentColor" strokeWidth="0.5" fill="none" />
                <path d="M100 0 L0 100" stroke="currentColor" strokeWidth="0.5" fill="none" />
            </svg>
        </div>
    );
}
