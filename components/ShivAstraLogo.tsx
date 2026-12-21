import React from 'react';

interface LogoProps {
    className?: string;
    mode?: 'full' | 'monochrome';
}

const ShivAstraLogo: React.FC<LogoProps> = ({ className = "w-10 h-10", mode = "full" }) => {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-label="ShivAstra Logo"
        >
            {/* 
         DESIGN: 'ab' geometric logo.
         Left ('a') = Circle + Descending Stem
         Right ('b') = Ascending Stem + Circle
         Stems are adjacent in the center.
      */}

            {/* 
         Letter 'a' (Left) 
         - Color: Theme Dependent (Blue/White) or Monochrome
         - Geometry: Circle on left, Stem on right going down.
      */}
            <g className={mode === 'full' ? 'text-blue-900 dark:text-blue-500' : 'text-current'}>
                {/* 'a' Bowl */}
                <circle
                    cx="28"
                    cy="52"
                    r="21"
                    stroke="currentColor"
                    strokeWidth="14"
                />
                {/* 'a' Stem (Descender) */}
                <line
                    x1="49"
                    y1="32"
                    x2="49"
                    y2="90"
                    stroke="currentColor"
                    strokeWidth="14"
                    strokeLinecap="butt"
                />
            </g>

            {/* 
         Letter 'b' (Right)
         - Color: Yellow (in full mode) or Monochrome
         - Geometry: Stem on left going up, Circle on right.
      */}
            <g className={mode === 'full' ? 'text-yellow-500' : 'text-current'}>
                {/* 'b' Bowl */}
                <circle
                    cx="72"
                    cy="52"
                    r="21"
                    stroke="currentColor"
                    strokeWidth="14"
                />
                {/* 'b' Stem (Ascender) */}
                <line
                    x1="51"
                    y1="10"
                    x2="51"
                    y2="72"
                    stroke="currentColor"
                    strokeWidth="14"
                    strokeLinecap="butt"
                />
            </g>
        </svg>
    );
};

export default ShivAstraLogo;
