"use client";

import React, { useState } from 'react';
import { Database, MessageSquare, Brain, Zap, Globe } from 'lucide-react';

interface EarthVisualProps {
    videoUrl?: string;
}

export default function EarthVisualPlanets({ videoUrl }: EarthVisualProps) {
    // Default to env if not provided, but prop takes precedence
    const finalVideoUrl = videoUrl || process.env.NEXT_PUBLIC_HERO_VIDEO_URL;

    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    return (
        <div className="relative w-full h-[500px] lg:h-[600px] flex items-center justify-center">

            {/* Central Scale Container */}
            <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:scale-110">

                {/* Glow Effects */}
                <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full animate-pulse"></div>

                {/* Main Central Sphere (Video Mask) */}
                <div className="absolute inset-0 rounded-full overflow-hidden border border-slate-200/20 dark:border-slate-700/50 shadow-2xl shadow-blue-500/20 z-10 bg-slate-900 group">

                    {/* Fallback / Loader */}
                    {!isVideoLoaded && !hasError && (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-900 z-20">
                            <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    )}

                    {/* Error State */}
                    {hasError && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 z-20 text-slate-500">
                            <Globe className="w-12 h-12 mb-2 opacity-50" />
                            <span className="text-xs uppercase tracking-widest">Visual Offline</span>
                        </div>
                    )}

                    {/* Video */}
                    {!hasError && (
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            onCanPlay={() => setIsVideoLoaded(true)}
                            onError={() => setHasError(true)}
                            className={`w-full h-full object-cover scale-[1.30] transition-opacity duration-700 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
                        >
                            {finalVideoUrl && <source src={finalVideoUrl} type="video/webm" />}
                            {finalVideoUrl && <source src={finalVideoUrl.replace('.webm', '.mp4')} type="video/mp4" />}
                        </video>
                    )}

                    {/* Inner Shadow Overlay for Depth */}
                    <div className="absolute inset-0 rounded-full shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] pointer-events-none"></div>
                </div>

                {/* Orbit Ring 1 (Data) */}
                <div className="absolute top-1/2 left-1/2 w-[140%] h-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-300/30 dark:border-slate-700/30 animate-[spin_20s_linear_infinite]">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-900 p-2 rounded-full border border-slate-200 dark:border-slate-700 shadow-lg">
                        <Database className="w-5 h-5 text-blue-500" />
                    </div>
                </div>

                {/* Orbit Ring 2 (AI) - Reverse Spin */}
                <div className="absolute top-1/2 left-1/2 w-[180%] h-[180%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-300/20 dark:border-slate-700/20 animate-[spin_25s_linear_infinite_reverse]">
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white dark:bg-slate-900 p-2 rounded-full border border-slate-200 dark:border-slate-700 shadow-lg">
                        <Brain className="w-5 h-5 text-purple-500" />
                    </div>
                </div>

                {/* Orbit Ring 3 (Chat) */}
                <div className="absolute top-1/2 left-1/2 w-[220%] h-[220%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-300/10 dark:border-slate-700/10 animate-[spin_30s_linear_infinite]">
                    <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-900 p-2 rounded-full border border-slate-200 dark:border-slate-700 shadow-lg">
                        <MessageSquare className="w-5 h-5 text-green-500" />
                    </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-12 right-0 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-xl animate-float z-30 max-w-[200px]">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                            <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">Efficiency</div>
                            <div className="text-lg font-bold text-slate-900 dark:text-white">+ 400%</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
