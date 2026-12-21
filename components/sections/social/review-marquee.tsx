
import React from 'react';
import { Star } from 'lucide-react';

const SECTION_SPACING = "py-12";
const CARD_STYLE = "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm min-w-[300px] mx-4";

interface ReviewItem {
    itemTitle: string;
    itemSubtitle?: string;
    itemItems?: string[];
    itemValue?: string;
    itemDate?: string;
}

export interface ReviewMarqueeProps {
    title?: string;
    subtitle?: string;
    items?: ReviewItem[];
    ratingValue?: string;
}

export default function ReviewMarqueeSection({ title = "Trusted by Clients", subtitle, items, ratingValue = "4.9" }: ReviewMarqueeProps) {
    // Default items if none provided
    const displayItems = items && items.length > 0 ? items : [
        { itemTitle: "Sarah J.", itemSubtitle: "Founder", itemItems: ["Incredible system. Booked 5 meetings in the first week."], itemValue: "5" },
        { itemTitle: "Mike T.", itemSubtitle: "Coach", itemItems: ["The content engine is a game changer. I just record and they handle the rest."], itemValue: "5" },
        { itemTitle: "Anjali P.", itemSubtitle: "Consultant", itemItems: ["Finally a system that doesn't feel chaotic. Highly recommend ShivAstra."], itemValue: "5" },
        { itemTitle: "David R.", itemSubtitle: "Agency Owner", itemItems: ["Scaled my outreach without hiring a generic VA. Quality is top notch."], itemValue: "5" },
    ];

    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800 overflow-hidden`}>
            <div className="max-w-7xl mx-auto px-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded-full shadow-sm border border-slate-100">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.21.81-.63z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg flex items-center gap-2">
                            Google Reviews
                            <span className="text-sm font-normal text-slate-500">({ratingValue}/5.0)</span>
                        </h3>
                        <div className="flex text-yellow-500">
                            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                        </div>
                    </div>
                </div>

                <div className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {title}
                </div>
            </div>

            <div className="relative w-full overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none"></div>

                <div className="flex animate-marquee hover:[animation-play-state:paused]">
                    {/* Double the items for seamless loop */}
                    {[...displayItems, ...displayItems, ...displayItems].map((item, idx) => (
                        <div key={idx} className={CARD_STYLE}>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-500 text-xs">
                                        {item.itemTitle.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{item.itemTitle}</p>
                                        <p className="text-xs text-slate-500">{item.itemSubtitle || 'Client'}</p>
                                    </div>
                                </div>
                                <div className="flex text-yellow-500">
                                    {[...Array(5)].map((_, r) => <Star key={r} size={12} fill="currentColor" />)}
                                </div>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                &quot;{item.itemItems?.[0] || 'Great experience.'}&quot;
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 40s linear infinite;
                    width: max-content;
                }
            `}</style>
        </section>
    );
}
