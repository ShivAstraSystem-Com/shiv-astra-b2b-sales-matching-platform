'use client'

import { useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { QrCode, ArrowRight, Smartphone, Copy } from "lucide-react"

interface PaymentCardProps {
    method: {
        id: string
        name: string
        type: string
        shortLabel: string | null
        qrData: string | null
        qrStyle: string
        themeColor: string | null
        instructions: string | null
    }
}

export function PaymentCard({ method }: PaymentCardProps) {
    const [isFlipped, setIsFlipped] = useState(false)
    const [copied, setCopied] = useState(false)

    const handleCopy = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (method.qrData) {
            navigator.clipboard.writeText(method.qrData)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    // Determine card style classes based on method.qrStyle
    const styleClasses = getStyleClasses(method.qrStyle, method.themeColor)

    return (
        <div
            className="group relative w-full h-[460px] cursor-pointer perspective-1000"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <div className={`relative w-full h-full duration-500 preserve-3d transition-transform ${isFlipped ? 'rotate-y-180' : ''}`}>

                {/* --- FRONT SIDE --- */}
                <div className={`absolute w-full h-full backface-hidden rounded-2xl p-8 flex flex-col items-center justify-between shadow-xl ${styleClasses.container}`}>
                    {/* Header */}
                    <div className="w-full flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${styleClasses.iconBg}`}>
                                <Smartphone size={20} className={styleClasses.icon} />
                            </div>
                            <h3 className={`font-bold text-xl ${styleClasses.text}`}>{method.name}</h3>
                        </div>
                        {method.type.includes('upi') && <span className="text-xs font-bold px-2 py-1 rounded bg-[var(--matte-gold)]/10 text-[var(--matte-gold)] border border-[var(--matte-gold)]/20">UPI</span>}
                    </div>

                    {/* QR Code Area */}
                    <div className="relative group/qr">
                        <div className="bg-white p-4 rounded-xl shadow-lg">
                            {method.qrData ? (
                                <QRCodeSVG value={method.qrData} size={200} level="H" includeMargin={false} />
                            ) : (
                                <div className="w-[200px] h-[200px] bg-slate-100 flex items-center justify-center text-slate-400">
                                    <QrCode size={48} />
                                </div>
                            )}
                        </div>
                        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 opacity-0 group-hover/qr:opacity-100 transition-opacity text-slate-500 text-sm whitespace-nowrap font-medium">
                            Scan to pay
                        </div>
                    </div>

                    {/* Footer / CTA */}
                    <div className="w-full text-center space-y-4">
                        <p className={`text-sm opacity-80 ${styleClasses.subtext}`}>{method.shortLabel || "Scan using any allowed app"}</p>

                        {method.type !== 'link' && method.qrData && (
                            <button
                                onClick={handleCopy}
                                className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium transition-all ${styleClasses.button}`}
                            >
                                <Copy size={16} />
                                {copied ? "Copied!" : "Copy Details"}
                            </button>
                        )}

                        <p className="text-xs opacity-50 flex items-center justify-center gap-1">
                            Tap card for instructions <ArrowRight size={12} />
                        </p>
                    </div>
                </div>

                {/* --- BACK SIDE --- */}
                <div className={`absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl p-8 flex flex-col shadow-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border dark:border-slate-800`}>
                    <div className="border-b dark:border-slate-800 pb-4 mb-4">
                        <h3 className="font-bold text-lg">Instructions</h3>
                        <p className="text-sm text-slate-500">How to complete payment</p>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
                        {method.instructions ? (
                            <div className="prose prose-sm dark:prose-invert whitespace-pre-wrap">
                                {method.instructions}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-2">
                                <QrCode size={48} className="opacity-20" />
                                <p>No specific instructions provided.</p>
                            </div>
                        )}
                    </div>

                    <div className="pt-6 mt-auto border-t dark:border-slate-800 text-center">
                        <button className="text-[var(--matte-blue)] dark:text-blue-400 text-sm font-medium hover:underline">
                            Flip back to QR Code
                        </button>
                    </div>
                </div>
            </div>

            <style jsx global>{`
                .perspective-1000 { perspective: 1000px; }
                .preserve-3d { transform-style: preserve-3d; }
                .backface-hidden { backface-visibility: hidden; }
                .rotate-y-180 { transform: rotateY(180deg); }
            `}</style>
        </div>
    )
}

function getStyleClasses(style: string, themeColor: string | null) {
    const baseColor = themeColor || '#3b82f6'

    switch (style) {
        case 'style2': // Dark Glass
            return {
                container: 'bg-slate-900 text-white border border-slate-700/50 backdrop-blur-xl',
                text: 'text-white',
                subtext: 'text-slate-300',
                iconBg: 'bg-white/10',
                icon: 'text-white',
                button: 'bg-white/10 hover:bg-white/20 text-white'
            }
        case 'style3': // Matte Blue
            return {
                container: 'bg-[var(--matte-blue)] text-white shadow-[var(--matte-blue)]/30',
                text: 'text-white',
                subtext: 'text-blue-100',
                iconBg: 'bg-white/20',
                icon: 'text-white',
                button: 'bg-white text-[var(--matte-blue)] hover:bg-blue-50 shadow-md'
            }
        case 'style4': // Minimal
            return {
                container: 'bg-white border-2 border-slate-900 text-slate-900',
                text: 'text-slate-900',
                subtext: 'text-slate-600',
                iconBg: 'bg-slate-100',
                icon: 'text-slate-900',
                button: 'bg-slate-900 text-white hover:bg-slate-800'
            }
        case 'style1': // Clean White (Default)
        default:
            return {
                container: 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700',
                text: 'text-slate-900 dark:text-white',
                subtext: 'text-slate-500 dark:text-slate-400',
                iconBg: 'bg-[var(--matte-blue)]/10 dark:bg-blue-900/20',
                icon: 'text-[var(--matte-blue)] dark:text-blue-400',
                button: 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-900 dark:text-white'
            }
    }
}
