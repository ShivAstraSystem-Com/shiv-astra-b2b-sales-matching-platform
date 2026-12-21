'use client'

import { QrCode, ArrowRight } from 'lucide-react'

interface QrCard {
    title: string
    description: string
    qrValue: string
    color: string
}

interface QrServiceCardsProps {
    content: {
        headline?: string
        cards?: QrCard[]
    }
}

export function QrServiceCards({ content }: QrServiceCardsProps) {
    const {
        headline = "Instant Access Services",
        cards = [
            { title: "Book Consultation", description: "Scan to schedule a meeting instantly.", qrValue: "https://example.com/book", color: "bg-blue-500" },
            { title: "Download App", description: "Get our mobile app for iOS/Android.", qrValue: "https://example.com/app", color: "bg-purple-500" },
            { title: "View Catalog", description: "Browse our full product catalog.", qrValue: "https://example.com/catalog", color: "bg-emerald-500" },
        ]
    } = content || {}

    return (
        <section className="py-20 bg-gray-50 dark:bg-slate-950">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-16 dark:text-white">{headline}</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cards.map((card, i) => (
                        <div key={i} className="group perspective">
                            <div className="relative h-96 w-full transition-all duration-700 preserve-3d group-hover:rotate-y-180">
                                {/* Front */}
                                <div className="absolute inset-0 backface-hidden bg-white dark:bg-slate-900 rounded-2xl p-8 flex flex-col justify-between shadow-xl border dark:border-slate-800">
                                    <div>
                                        <div className={`w-16 h-16 rounded-xl ${card.color} text-white flex items-center justify-center mb-6`}>
                                            <QrCode size={32} />
                                        </div>
                                        <h3 className="text-2xl font-bold mb-4 dark:text-white">{card.title}</h3>
                                        <p className="text-gray-500 dark:text-gray-400">{card.description}</p>
                                    </div>
                                    <div className="flex items-center text-blue-600 dark:text-blue-400 font-bold">
                                        Scan to Access <ArrowRight className="ml-2" />
                                    </div>
                                </div>

                                {/* Back (QR Code) */}
                                <div className={`absolute inset-0 backface-hidden rotate-y-180 ${card.color} rounded-2xl p-8 flex flex-col items-center justify-center text-white shadow-xl`}>
                                    <div className="w-48 h-48 bg-white rounded-lg p-2 mb-6">
                                        {/* Placeholder QR */}
                                        <div className="w-full h-full bg-black/10 flex items-center justify-center text-slate-900 font-mono text-xs text-center break-all p-2">
                                            [QR: {card.qrValue}]
                                        </div>
                                    </div>
                                    <p className="font-bold text-center">Scan with your camera</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
