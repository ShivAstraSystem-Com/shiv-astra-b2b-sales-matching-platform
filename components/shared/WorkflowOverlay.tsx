import React, { useState, useRef, useEffect } from 'react';

/* -------------------------------------------------------------------------- */
/*                           EFFECT WRAPPER                                   */
/* -------------------------------------------------------------------------- */

const BackgroundEffectWrapper: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                setMousePos({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top
                });
                setOpacity(1);
            }
        };

        const handleMouseLeave = () => {
            setOpacity(0);
        };

        const el = containerRef.current;
        if (el) {
            el.addEventListener('mousemove', handleMouseMove);
            el.addEventListener('mouseleave', handleMouseLeave);
        }

        return () => {
            if (el) {
                el.removeEventListener('mousemove', handleMouseMove);
                el.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
            style={{
                // Goal 2: Center max opacity, boundary 0
                maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 100%)'
            }}
        >
            {/* Goal 4: Net-like motion (floating) */}
            <div className="w-full h-full animate-float">
                {children}
            </div>

            {/* Goal 3: Cursor Glow Effect */}
            <div
                className="absolute inset-0 transition-opacity duration-500 ease-out"
                style={{
                    opacity: opacity,
                    background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
                    mixBlendMode: 'screen'
                }}
            />
        </div>
    );
};

/* Shared Grid Pattern */
const GridPattern = () => (
    <defs>
        <pattern id="grid-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" className="fill-slate-400 dark:fill-slate-600" />
        </pattern>
    </defs>
);

/* -------------------------------------------------------------------------- */
/*                           BACKGROUND COMPONENTS                            */
/* -------------------------------------------------------------------------- */

/* 
   Goal 1: Opacity increased by ~30% (from 0.15 to 0.45/0.50) 
*/

/* 1. Hero Section Background - Complex Hub */
export const HeroWorkflowBg: React.FC = () => (
    <BackgroundEffectWrapper className="opacity-50">
        <svg width="100%" height="100%" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMid slice" className="w-full h-full stroke-slate-400 dark:stroke-slate-600 fill-none">
            <GridPattern />
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />

            {/* Central Hub Connections */}
            <g strokeWidth="2">
                <path d="M 700 400 L 400 200" />
                <path d="M 700 400 L 1000 200" />
                <path d="M 700 400 L 400 600" />
                <path d="M 700 400 L 1000 600" />

                {/* Curving Inputs */}
                <path d="M 100 400 C 300 400, 300 400, 500 400" />
                <path d="M 900 400 C 1100 400, 1100 400, 1300 400" />
            </g>

            {/* Nodes */}
            <g className="fill-white dark:fill-slate-900 stroke-slate-500 dark:stroke-slate-500" strokeWidth="2">
                {/* Center Node */}
                <circle cx="700" cy="400" r="40" className="stroke-blue-600 dark:stroke-blue-400" />

                {/* Satellite Nodes */}
                <rect x="340" y="170" width="120" height="60" rx="8" />
                <rect x="940" y="170" width="120" height="60" rx="8" />
                <rect x="340" y="570" width="120" height="60" rx="8" />
                <rect x="940" y="570" width="120" height="60" rx="8" />

                {/* Side Connectors */}
                <circle cx="500" cy="400" r="10" />
                <circle cx="900" cy="400" r="10" />
            </g>
        </svg>
    </BackgroundEffectWrapper>
);

/* 2. Process Section Background - Linear Steps */
export const ProcessWorkflowBg: React.FC = () => (
    <BackgroundEffectWrapper className="opacity-50">
        <svg width="100%" height="100%" viewBox="0 0 1400 600" preserveAspectRatio="none" className="w-full h-full stroke-slate-400 dark:stroke-slate-600 fill-none">
            <g strokeWidth="2" strokeDasharray="6 6">
                {/* Flow line across the screen */}
                <path d="M 0 300 C 400 300, 400 100, 700 100 C 1000 100, 1000 300, 1400 300" />
                <path d="M 0 300 C 400 300, 400 500, 700 500 C 1000 500, 1000 300, 1400 300" />
            </g>

            {/* Step Markers */}
            <g className="fill-slate-200 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-500">
                <circle cx="200" cy="300" r="8" />
                <circle cx="700" cy="100" r="8" />
                <circle cx="700" cy="500" r="8" />
                <circle cx="1200" cy="300" r="8" />
            </g>
        </svg>
    </BackgroundEffectWrapper>
);

/* 3. Calculator Background - Inputs merging to Output */
export const CalculatorWorkflowBg: React.FC = () => (
    <BackgroundEffectWrapper className="opacity-40">
        <svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="w-full h-full stroke-slate-400 dark:stroke-slate-600 fill-none">
            {/* Inputs on Left merging to Right */}
            <path d="M 100 200 C 400 200, 400 400, 600 400" strokeWidth="2" />
            <path d="M 100 600 C 400 600, 400 400, 600 400" strokeWidth="2" />
            <path d="M 600 400 L 1100 400" strokeWidth="2" />

            <g className="fill-white dark:fill-slate-900 stroke-slate-500">
                <rect x="50" y="170" width="100" height="60" rx="6" />
                <rect x="50" y="570" width="100" height="60" rx="6" />
                <circle cx="600" cy="400" r="30" className="stroke-green-500" />
                <rect x="1000" y="370" width="100" height="60" rx="6" />
            </g>
        </svg>
    </BackgroundEffectWrapper>
);

/* 4. Pricing Background - Grid / Matrix */
export const PricingWorkflowBg: React.FC = () => (
    <BackgroundEffectWrapper className="opacity-40">
        <svg width="100%" height="100%" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMid slice" className="w-full h-full stroke-slate-400 dark:stroke-slate-600 fill-none">
            {/* Vertical Lines */}
            <path d="M 350 0 L 350 800" strokeWidth="1" />
            <path d="M 700 0 L 700 800" strokeWidth="1" />
            <path d="M 1050 0 L 1050 800" strokeWidth="1" />

            {/* Horizontal Connections */}
            <path d="M 350 200 L 1050 200" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M 350 600 L 1050 600" strokeWidth="1" strokeDasharray="4 4" />

            {/* Intersection Nodes */}
            <g className="fill-slate-300 dark:fill-slate-700">
                <circle cx="350" cy="200" r="6" />
                <circle cx="700" cy="200" r="6" />
                <circle cx="1050" cy="200" r="6" />
                <circle cx="350" cy="600" r="6" />
                <circle cx="700" cy="600" r="6" />
                <circle cx="1050" cy="600" r="6" />
            </g>
        </svg>
    </BackgroundEffectWrapper>
);

/* 5. Leads Problem - Chaos/Messy lines */
export const ProblemWorkflowBg: React.FC = () => (
    <BackgroundEffectWrapper className="opacity-40">
        <svg width="100%" height="100%" viewBox="0 0 1400 800" preserveAspectRatio="none" className="w-full h-full stroke-red-300 dark:stroke-red-900/50 fill-none">
            {/* Chaotic Paths */}
            <path d="M 100 100 Q 400 700 700 100 T 1300 700" strokeWidth="2" />
            <path d="M 100 700 Q 400 100 700 700 T 1300 100" strokeWidth="2" />

            <g className="fill-red-100 dark:fill-red-900/20 stroke-red-400 dark:stroke-red-700">
                <rect x="300" y="300" width="50" height="50" rx="4" transform="rotate(15 325 325)" />
                <rect x="900" y="400" width="50" height="50" rx="4" transform="rotate(-15 925 425)" />
            </g>
        </svg>
    </BackgroundEffectWrapper>
);

/* 6. Leads Engine - Star/Burst Topology */
export const LeadsEngineWorkflowBg: React.FC = () => (
    <BackgroundEffectWrapper className="opacity-40">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="w-full h-full stroke-blue-300 dark:stroke-blue-700 fill-none">
            <g transform="translate(500, 500)">
                {/* Radial Lines */}
                <line x1="0" y1="0" x2="0" y2="-400" strokeWidth="2" />
                <line x1="0" y1="0" x2="350" y2="-200" strokeWidth="2" />
                <line x1="0" y1="0" x2="350" y2="200" strokeWidth="2" />
                <line x1="0" y1="0" x2="0" y2="400" strokeWidth="2" />
                <line x1="0" y1="0" x2="-350" y2="200" strokeWidth="2" />
                <line x1="0" y1="0" x2="-350" y2="-200" strokeWidth="2" />

                {/* Concentric Circles */}
                <circle cx="0" cy="0" r="150" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="0" cy="0" r="300" strokeWidth="1" strokeDasharray="8 8" />
            </g>
        </svg>
    </BackgroundEffectWrapper>
);

/* 7. Standard Dot Grid - Replaces manual dot grids */
export const StandardDotGrid: React.FC = () => (
    <BackgroundEffectWrapper className="opacity-40">
        <div
            className="w-full h-full"
            style={{
                backgroundImage: 'radial-gradient(circle, #64748b 1.5px, transparent 1.5px)',
                backgroundSize: '24px 24px'
            }}
        />
    </BackgroundEffectWrapper>
);
