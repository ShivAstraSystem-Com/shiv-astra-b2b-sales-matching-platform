"use client";

import React, { useState, useEffect } from 'react';
import {
    AlertCircle,
    X,
    Smartphone,
    QrCode,
    CreditCard,
    Copy,
    Landmark,
    ExternalLink
} from 'lucide-react';
import { StandardDotGrid } from './WorkflowOverlay';

// Interface 
interface SectionProps {
    onContactClick?: () => void;
}

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";

export const PaymentOptionsSection: React.FC<SectionProps> = () => {
    const [activeModal, setActiveModal] = useState<'UPI' | 'BANK' | 'GATEWAY' | null>(null);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    // Mock Backend Config
    const config = {
        upi: {
            enabled: true,
            label: "Unified Payments Interface",
            deepLink: "upi://pay?pa=shivastra@upi&pn=ShivAstra&cu=INR",
            qrValue: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=shivastra@upi",
            id: "shivastra@upi"
        },
        bank: {
            enabled: true,
            details: {
                accountName: "ShivAstra Systems Pvt Ltd",
                accountNo: "987654321012",
                ifsc: "HDFC0001234",
                bankName: "HDFC Bank",
                branch: "Tech Park Branch, Bangalore",
                type: "Current Account"
            },
            qrValue: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=BankTransferDetails"
        },
        gateway: {
            enabled: true,
            label: "Credit Card / NetBanking",
            url: "https://stripe.com/checkout/demo",
            qrValue: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://stripe.com"
        }
    };

    useEffect(() => {
        if (toastMessage) {
            const timer = setTimeout(() => setToastMessage(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [toastMessage]);

    const handleAction = (type: 'UPI' | 'BANK' | 'GATEWAY', action: 'QR' | 'BUTTON' | 'COPY') => {
        let isEnabled = false;
        let payload = '';

        if (type === 'UPI') {
            isEnabled = config.upi.enabled;
            payload = action === 'COPY' ? config.upi.id : config.upi.deepLink;
        } else if (type === 'BANK') {
            isEnabled = config.bank.enabled;
            payload = `Account: ${config.bank.details.accountNo}\nIFSC: ${config.bank.details.ifsc}`;
        } else if (type === 'GATEWAY') {
            isEnabled = config.gateway.enabled;
            payload = config.gateway.url;
        }

        if (!isEnabled) {
            setToastMessage("Not available, please contact us");
            return;
        }

        if (action === 'QR') {
            setActiveModal(type);
        } else if (action === 'BUTTON') {
            if (type === 'UPI') window.open(config.upi.deepLink, '_blank');
            else if (type === 'BANK') setActiveModal('BANK');
            else if (type === 'GATEWAY') window.open(config.gateway.url, '_blank');
        } else if (action === 'COPY') {
            navigator.clipboard.writeText(payload);
            setToastMessage("Copied to clipboard!");
        }
    };

    return (
        <section className="py-24 relative z-10 px-4 overflow-hidden">
            <StandardDotGrid /> {/* Use standard dot grid for background */}

            {/* Toast */}
            {toastMessage && (
                <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl z-[100] flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 border border-slate-700">
                    <AlertCircle size={18} className="text-yellow-500" />
                    <span className="text-sm font-medium">{toastMessage}</span>
                </div>
            )}

            {/* Modal */}
            {activeModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm animate-in fade-in" onClick={() => setActiveModal(null)} />
                    <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-8 animate-in zoom-in-95">
                        <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" aria-label="Close Modal">
                            <X size={24} />
                        </button>

                        <div className="flex flex-col items-center text-center">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                {activeModal === 'UPI' ? 'Scan UPI QR' : activeModal === 'BANK' ? 'Bank Details' : 'Payment Gateway'}
                            </h3>
                            <p className="text-sm text-slate-500 mb-6">Use your preferred app to complete payment</p>

                            {/* QR Display */}
                            <div className="p-4 bg-white rounded-xl shadow-inner border border-slate-200 mb-6 relative group overflow-hidden">
                                {/* Simulate QR Code */}
                                <div className="w-48 h-48 bg-slate-900 flex items-center justify-center relative">
                                    <QrCode size={120} className="text-slate-200 opacity-20" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        {/* Placeholder for actual QR image */}
                                        <QrCode size={120} className="text-slate-800" />
                                    </div>
                                    {/* Scan Line Animation */}
                                    <div className="absolute inset-x-0 h-0.5 bg-[var(--matte-green)]/80 shadow-[0_0_10px_rgba(22,101,52,0.5)] animate-[float_2.5s_ease-in-out_infinite] top-1/2"></div>
                                </div>
                            </div>

                            {/* Modal Actions/Content */}
                            {activeModal === 'UPI' && (
                                <div className="w-full space-y-3">
                                    <div className="flex items-center justify-center gap-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                                        <span className="text-sm font-mono text-slate-600 dark:text-slate-300 truncate">{config.upi.id}</span>
                                        <button onClick={() => handleAction('UPI', 'COPY')} className="text-blue-600 hover:text-blue-700" aria-label="Copy UPI ID"><Copy size={16} /></button>
                                    </div>
                                    <button onClick={() => handleAction('UPI', 'BUTTON')} className="w-full py-3 bg-[var(--matte-blue)] text-white font-bold rounded-lg hover:bg-[var(--matte-blue-hover)] transition-colors">
                                        Open UPI App
                                    </button>
                                </div>
                            )}

                            {activeModal === 'BANK' && (
                                <div className="w-full text-left space-y-4">
                                    <div className="space-y-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Account Name</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white flex justify-between">
                                                {config.bank.details.accountName}
                                                <button onClick={() => { navigator.clipboard.writeText(config.bank.details.accountName); setToastMessage("Copied!"); }} className="text-slate-400 hover:text-blue-500" aria-label="Copy Account Name"><Copy size={14} /></button>
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Account Number</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white flex justify-between">
                                                {config.bank.details.accountNo}
                                                <button onClick={() => { navigator.clipboard.writeText(config.bank.details.accountNo); setToastMessage("Copied!"); }} className="text-slate-400 hover:text-blue-500" aria-label="Copy Account Number"><Copy size={14} /></button>
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">IFSC Code</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white flex justify-between">
                                                {config.bank.details.ifsc}
                                                <button onClick={() => { navigator.clipboard.writeText(config.bank.details.ifsc); setToastMessage("Copied!"); }} className="text-slate-400 hover:text-blue-500" aria-label="Copy IFSC Code"><Copy size={14} /></button>
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-xs text-center text-slate-500">Please share payment proof after transfer.</p>
                                </div>
                            )}

                            {activeModal === 'GATEWAY' && (
                                <div className="w-full">
                                    <button onClick={() => handleAction('GATEWAY', 'BUTTON')} className="w-full py-3 bg-[var(--matte-blue)] text-white font-bold rounded-lg hover:bg-[var(--matte-blue-hover)] transition-colors flex items-center justify-center gap-2">
                                        Proceed to Payment <ExternalLink size={16} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className={H2_STYLE + " mb-4"}>Payment Options</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-lg">Choose your preferred method to complete the transaction.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">

                    {/* Card 1: UPI */}
                    <div className={`group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all relative ${!config.upi.enabled ? 'opacity-60 cursor-not-allowed' : ''}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-[var(--matte-green)]/10 dark:bg-green-900/20 text-[var(--matte-green)] rounded-lg flex items-center justify-center">
                                <Smartphone size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white">UPI Payment</h3>
                                <p className="text-xs text-slate-500">GooglePay, PhonePe, Paytm</p>
                            </div>
                        </div>

                        {/* QR Preview Area */}
                        <div
                            onClick={() => handleAction('UPI', 'QR')}
                            className={`aspect-square bg-slate-50 dark:bg-slate-950 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden cursor-pointer border border-slate-100 dark:border-slate-800 group-hover:border-[var(--matte-green)]/30 transition-colors`}
                        >
                            <QrCode size={80} className="text-slate-300 dark:text-slate-700" />
                            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/60 flex items-center justify-center transition-colors duration-300">
                                <span className="text-white font-bold text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 px-4 py-2 bg-slate-900 rounded-full">Scan to Pay</span>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button onClick={() => handleAction('UPI', 'BUTTON')} className="flex-1 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-lg text-sm hover:opacity-90 transition-opacity">
                                Open UPI App
                            </button>
                            <button onClick={() => handleAction('UPI', 'COPY')} className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" aria-label="Copy UPI ID">
                                <Copy size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Card 2: Bank Transfer */}
                    <div className={`group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all relative ${!config.bank.enabled ? 'opacity-60 cursor-not-allowed' : ''}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-[var(--matte-blue)]/10 dark:bg-blue-900/20 text-[var(--matte-blue)] rounded-lg flex items-center justify-center">
                                <Landmark size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white">Bank Transfer</h3>
                                <p className="text-xs text-slate-500">NEFT, IMPS, RTGS</p>
                            </div>
                        </div>

                        {/* QR Preview Area */}
                        <div
                            onClick={() => handleAction('BANK', 'QR')}
                            className={`aspect-square bg-slate-50 dark:bg-slate-950 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden cursor-pointer border border-slate-100 dark:border-slate-800 group-hover:border-[var(--matte-blue)]/30 transition-colors`}
                        >
                            <QrCode size={80} className="text-slate-300 dark:text-slate-700" />
                            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/60 flex items-center justify-center transition-colors duration-300">
                                <span className="text-white font-bold text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 px-4 py-2 bg-slate-900 rounded-full">View Details</span>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button onClick={() => handleAction('BANK', 'BUTTON')} className="flex-1 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-lg text-sm hover:opacity-90 transition-opacity">
                                Show Details
                            </button>
                            <button onClick={() => handleAction('BANK', 'COPY')} className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" aria-label="Copy Bank Details">
                                <Copy size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Card 3: Gateway */}
                    <div className={`group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all relative ${!config.gateway.enabled ? 'opacity-60 cursor-not-allowed' : ''}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-[var(--matte-purple)]/10 dark:bg-purple-900/20 text-[var(--matte-purple)] rounded-lg flex items-center justify-center">
                                <CreditCard size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white">Card Payment</h3>
                                <p className="text-xs text-slate-500">Credit/Debit Card, NetBanking</p>
                            </div>
                        </div>

                        {/* QR Preview Area */}
                        <div
                            onClick={() => handleAction('GATEWAY', 'QR')}
                            className={`aspect-square bg-slate-50 dark:bg-slate-950 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden cursor-pointer border border-slate-100 dark:border-slate-800 group-hover:border-[var(--matte-purple)]/30 transition-colors`}
                        >
                            <QrCode size={80} className="text-slate-300 dark:text-slate-700" />
                            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/60 flex items-center justify-center transition-colors duration-300">
                                <span className="text-white font-bold text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 px-4 py-2 bg-slate-900 rounded-full">Scan to Pay</span>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button onClick={() => handleAction('GATEWAY', 'BUTTON')} className="flex-1 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-lg text-sm hover:opacity-90 transition-opacity">
                                Pay Online
                            </button>
                            <button onClick={() => handleAction('GATEWAY', 'COPY')} className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" aria-label="Copy Gateway Link">
                                <Copy size={18} />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
