"use client";

import React, { useState } from 'react';
import {
    Zap, Bot, MessageSquare, Workflow, Server,
    Database, Search, Video, Mic, Globe
} from 'lucide-react';

interface EarthVisualProps {
    videoUrl?: string;
}

export default function EarthVisualOrbit9({ videoUrl }: EarthVisualProps) {
    const [isVideoReady, setIsVideoReady] = useState(false);
    const [videoError, setVideoError] = useState(false);

    // Default to env if not provided, consistent with other visual components
    const finalVideoUrl = videoUrl || process.env.NEXT_PUBLIC_HERO_VIDEO_URL;
    const VIDEO_URL = finalVideoUrl ? encodeURI(finalVideoUrl) : "";

    const orbits = [
        { id: 'mercury', name: 'Zapier', icon: <Zap size={28} strokeWidth={1.25} />, size: 260, duration: 8, delay: -2, reverse: false },
        { id: 'venus', name: 'OpenAI', icon: <Bot size={32} strokeWidth={1.25} />, size: 310, duration: 13, delay: -8, reverse: false },
        { id: 'earth', name: 'WhatsApp', icon: <MessageSquare size={36} strokeWidth={1.25} />, size: 360, duration: 20, delay: -15, reverse: false },
        { id: 'mars', name: 'n8n', icon: <Workflow size={32} strokeWidth={1.25} />, size: 410, duration: 26, delay: -5, reverse: false },
        { id: 'jupiter', name: 'VPS', icon: <Server size={44} strokeWidth={1.25} />, size: 480, duration: 40, delay: -30, reverse: false },
        { id: 'saturn', name: 'Airtable', icon: <Database size={40} strokeWidth={1.25} />, size: 550, duration: 55, delay: -10, reverse: false },
        { id: 'uranus', name: 'SerpApi', icon: <Search size={36} strokeWidth={1.25} />, size: 620, duration: 80, delay: -60, reverse: false },
        { id: 'neptune', name: 'HeyGen', icon: <Video size={36} strokeWidth={1.25} />, size: 700, duration: 100, delay: -20, reverse: false },
        { id: 'pluto', name: 'ElevenLabs', icon: <Mic size={28} strokeWidth={1.25} />, size: 780, duration: 150, delay: -40, reverse: true },
    ];

    return (
        <div className="relative w-full h-[600px] flex items-center justify-center overflow-visible scale-[0.42] sm:scale-[0.55] md:scale-[0.65] lg:scale-[0.85] xl:scale-100 transition-transform duration-500">
            <style>{`@keyframes orbit-cw { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } } @keyframes counter-rotate-cw { 0% { transform: rotate(0deg); } 100% { transform: rotate(-360deg); } } @keyframes orbit-ccw { 0% { transform: rotate(360deg); } 100% { transform: rotate(0deg); } } @keyframes counter-rotate-ccw { 0% { transform: rotate(-360deg); } 100% { transform: rotate(0deg); } }`}</style>
            <div className="absolute z-20 w-56 h-56 rounded-full flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-blue-600/30 blur-3xl transform scale-110" />
                <div className="relative w-full h-full rounded-full overflow-hidden ring-1 ring-blue-400/30 shadow-[0_0_100px_rgba(59,130,246,0.5)] bg-black">
                    {(!isVideoReady || videoError) && (
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-md transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-green-500/10" />
                            <div className="relative z-10"><svg className="w-12 h-12 animate-spin text-blue-500/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg></div>
                        </div>
                    )}
                    <div className="absolute inset-0 w-full h-full">
                        {VIDEO_URL && (
                            <video key={VIDEO_URL} className={`w-full h-full object-cover scale-[1.10] transform-gpu transition-opacity duration-700 ease-out ${isVideoReady && !videoError ? 'opacity-100' : 'opacity-0'}`} src={VIDEO_URL} autoPlay muted loop playsInline preload="metadata" onCanPlay={() => setIsVideoReady(true)} onPlaying={() => setIsVideoReady(true)} onError={() => setVideoError(true)} style={{ pointerEvents: 'none' }} />
                        )}
                    </div>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none mix-blend-overlay z-30"></div>
                </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                {orbits.map((planet) => {
                    return (
                        <div key={planet.id} className="absolute rounded-full border-[0.5px] border-blue-500/10 dark:border-blue-400/10 flex items-center justify-center" style={{ width: `${planet.size}px`, height: `${planet.size}px`, animation: `${planet.reverse ? 'orbit-ccw' : 'orbit-cw'} ${planet.duration}s linear infinite`, animationDelay: `${planet.delay}s` }}>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <div className="group relative flex flex-col items-center justify-center" style={{ animation: `${planet.reverse ? 'counter-rotate-ccw' : 'counter-rotate-cw'} ${planet.duration}s linear infinite`, animationDelay: `${planet.delay}s` }}>
                                    <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white dark:bg-slate-900 shadow-lg border border-blue-100 dark:border-blue-900 text-[var(--matte-blue)] dark:text-blue-300 hover:scale-110 hover:text-[var(--matte-gold)] hover:border-[var(--matte-gold)] transition-all duration-300 cursor-pointer">
                                        {planet.icon}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
