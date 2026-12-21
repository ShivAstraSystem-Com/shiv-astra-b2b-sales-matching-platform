"use client";

import React from 'react';
import Link from 'next/link';
import {
    CheckCircle, Clock, MessageCircle, Copy, Mail, Upload
} from 'lucide-react';
import { QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
    SectionProps, H1_STYLE, BODY_STYLE
} from './shared-types';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';

// 1. Payment Hero
export const PaymentHeroSection: React.FC<SectionProps & { planContext?: { plan: string | null } }> = ({ title, subtitle, footerNote, planContext }) => {
    // Context Logic
    const planName = planContext?.plan ? planContext.plan.charAt(0).toUpperCase() + planContext.plan.slice(1) : null;

    return (
        <section className="pt-24 pb-12 relative z-10 text-center px-4">
            {/* Context Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 ${planName ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'}`}>
                {planName ? (
                    <>
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        <span>You’re setting up payment for: <strong>{planName}</strong></span>
                    </>
                ) : (
                    <span>Select a plan to continue</span>
                )}
            </div>

            <h1 className={H1_STYLE + " mb-6"}>{title}</h1>
            <p className={BODY_STYLE + " max-w-xl mx-auto mb-8"}>{subtitle}</p>

            {/* Timer/Note polished */}
            {footerNote && (
                <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-widest rounded-lg">
                    <Clock size={14} /> {footerNote}
                </div>
            )}
        </section>
    )
}

// 2. Order Summary Card
export const OrderSummarySection: React.FC<SectionProps> = ({
    cardTitle, cardSubtitle, items, changePlanLabel, whatsappLabel, whatsappLink
}) => {
    const item = items?.[0]; // Assuming one item passed for summary
    if (!item) return null;

    return (
        <section className="py-8 relative z-10 px-4">
            <div className="max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-[var(--matte-blue)]"></div>
                <div className="flex justify-between items-start mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{cardTitle || "Order Summary"}</h3>
                        <p className="text-sm text-slate-500">{cardSubtitle || "Review your plan details"}</p>
                    </div>
                    <div className="bg-[var(--matte-blue)]/10 dark:bg-blue-900/20 text-[var(--matte-blue)] dark:text-blue-300 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        {item.itemTitle}
                    </div>
                </div>

                <div className="space-y-3 mb-6">
                    {item.itemItems?.map((line, i) => {
                        const [label, val] = line.split(':');
                        const isTotal = label.trim().includes('Payable');
                        return (
                            <div key={i} className={`flex justify-between items-center text-sm ${isTotal ? 'pt-3 border-t border-slate-100 dark:border-slate-800 font-bold text-slate-900 dark:text-white text-base' : 'text-slate-600 dark:text-slate-400'}`}>
                                <span>{label}</span>
                                <span>{val}</span>
                            </div>
                        )
                    })}
                </div>

                <div className="flex gap-2">
                    <Link href="/pricing/content-system" className="flex-1 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors flex items-center justify-center text-center">
                        {changePlanLabel || "Change Plan"}
                    </Link>
                    <a href={whatsappLink || getWhatsAppLink(WHATSAPP_MESSAGES.PAYMENT_HELP)} target="_blank" rel="noreferrer" className="flex-1 py-2 text-sm font-bold text-white bg-[var(--matte-green)] hover:bg-[var(--matte-green-hover)] rounded-lg transition-colors flex items-center justify-center gap-2">
                        <MessageCircle size={16} /> {whatsappLabel || "WhatsApp"}
                    </a>
                </div>
            </div>
        </section>
    )
}

// 3. Payment QR Block
export const PaymentQRSection: React.FC<SectionProps> = ({ subtitle, items, scanLabel, upiLabel, fallbackUpiId }) => {
    const item = items?.[0];
    return (
        <section className="py-12 relative z-10 px-4 boundary-lines">
            <div data-debug="qr-section" className="hidden">QR SECTION MOUNTED</div>
            <div className="max-w-md mx-auto text-center">
                <div className="bg-white p-8 rounded-3xl shadow-2xl border-4 border-slate-900 dark:border-slate-700 relative inline-block mb-8">
                    <div className="absolute inset-0 border-2 border-white/20 rounded-[20px] pointer-events-none"></div>
                    {/* QR Placeholder */}
                    {/* QR Placeholder -> Real QR */}
                    <div className="w-64 h-64 bg-white flex flex-col items-center justify-center text-slate-500 rounded-xl relative overflow-hidden">
                        <QRCodeSVG
                            value={`upi://pay?pa=${item?.itemTitle || fallbackUpiId || 'shivastra@upi'}&pn=ShivAstra&cu=INR`}
                            size={200}
                            level="M"
                        />
                        <p className="mt-4 text-xs text-slate-400 uppercase tracking-widest">{scanLabel || "Scan to Pay"}</p>
                    </div>
                </div>

                <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 max-w-sm mx-auto">
                    <div className="text-left overflow-hidden">
                        <p className="text-xs text-slate-500 uppercase font-bold">{upiLabel || "UPI ID"}</p>
                        <p className="text-sm font-mono text-slate-900 dark:text-white truncate">{item?.itemTitle || fallbackUpiId || 'shivastra@upi'}</p>
                    </div>
                    <button className="p-2 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 hover:text-[var(--matte-blue)] transition-colors">
                        <Copy size={18} />
                    </button>
                </div>

                <p className="mt-6 text-slate-500 dark:text-slate-400 text-sm">{subtitle}</p>
            </div>
        </section>
    )
}

// 4. Steps 1-2-3
export const PaymentStepsSection: React.FC<SectionProps> = ({ items, waButtonLabel, waLink, emailButtonLabel, emailLink, footerNote }) => {
    return (
        <section className="py-12 relative z-10 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8 text-center relative">
                    {/* Connecting Line */}
                    <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-0.5 bg-slate-200 dark:bg-slate-800 -z-10"></div>

                    {items?.map((step, i) => (
                        <div key={i} className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-full flex items-center justify-center text-xl font-bold text-slate-900 dark:text-white shadow-sm mb-4 relative z-10">
                                {i + 1}
                            </div>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">{step.itemTitle}</h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{step.itemSubtitle}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                    <a href={waLink || getWhatsAppLink(WHATSAPP_MESSAGES.PAYMENT_PROOF)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-8 py-4 bg-[var(--matte-green)] hover:bg-[var(--matte-green-hover)] text-white rounded-xl font-bold shadow-lg shadow-green-900/10 hover:shadow-green-900/20 transition-all transform hover:-translate-y-0.5 cursor-pointer">
                        <MessageCircle size={20} /> {waButtonLabel || "Send Screenshot on WhatsApp"}
                    </a>
                    <a href={emailLink || "mailto:payments@example.test"} className="flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                        <Mail size={20} /> {emailButtonLabel || "Send via Email"}
                    </a>
                </div>
                <p className="text-center text-xs text-slate-500 mt-4">{footerNote || "Please mention your plan name in the message."}</p>
            </div>
        </section>
    )
}

// 5. Proof Upload Form
export const ProofUploadSection: React.FC<SectionProps> = ({ title, nameLabel, numberLabel, uploadLabel, clickToUploadLabel, submitButtonLabel }) => {
    return (
        <section className="py-12 relative z-10 px-4">
            <div className="max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 text-center">{title}</h3>
                <form className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{nameLabel || "Your Name"}</label>
                        <input type="text" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{numberLabel || "WhatsApp Number"}</label>
                        <input type="tel" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--matte-blue)]" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{uploadLabel || "Upload Screenshot"}</label>
                        <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-lg p-6 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                            <Upload size={24} className="mb-2" />
                            <span className="text-xs">{clickToUploadLabel || "Click to upload"}</span>
                        </div>
                    </div>
                    <button type="button" className="w-full py-3 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white font-bold rounded-lg shadow-md transition-colors">
                        {submitButtonLabel || "Submit Proof"}
                    </button>
                </form>
            </div>
        </section>
    )
}

// 6. Confirmation Strip
export const ConfirmationStripSection: React.FC<SectionProps> = ({ title, subtitle }) => {
    return (
        <section className="py-8 bg-[var(--matte-blue)]/10 dark:bg-blue-900/10 border-y border-[var(--matte-blue)]/20 dark:border-blue-900/20 relative z-10 px-4 text-center">
            <div className="max-w-2xl mx-auto">
                <h4 className="text-[var(--matte-blue)] dark:text-blue-300 font-bold mb-2 flex items-center justify-center gap-2">
                    <Clock size={18} /> {title}
                </h4>
                <p className="text-[var(--matte-blue)]/80 dark:text-blue-400/80 text-sm">{subtitle}</p>
            </div>
        </section>
    )
}

// 7. Refund Policy
export const RefundPolicySection: React.FC<SectionProps> = ({ title, subtitle }) => {
    return (
        <section className="py-12 relative z-10 px-4 text-center">
            <div className="max-w-2xl mx-auto">
                <h4 className="text-slate-900 dark:text-white font-bold mb-3 text-sm">{title}</h4>
                <p className="text-slate-500 dark:text-slate-500 text-xs leading-relaxed max-w-lg mx-auto">{subtitle}</p>
            </div>
        </section>
    )
}
