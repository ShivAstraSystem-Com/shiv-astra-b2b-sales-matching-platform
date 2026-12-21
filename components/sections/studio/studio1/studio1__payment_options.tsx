'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
// import { StandardDotGrid } from '@/components/sections/studio/shared/workflow-overlay'; // Check path validity or remove if unused, keeping safe
import { Smartphone, Landmark, CreditCard, QrCode as QrIcon, Copy, ExternalLink, X, AlertCircle, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const StandardDotGrid = () => (
    <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
);

const PaymentOptionsSection: React.FC<SectionProps & { paymentSettings?: any; planContext?: { plan: string | null } }> = ({
    title, subtitle, isEditing, onUpdate, paymentSettings, planContext, ...props
}) => {
    const [activeModal, setActiveModal] = useState<'UPI' | 'BANK' | 'GATEWAY' | 'PHONEPE' | null>(null);
    const [selectedMethod, setSelectedMethod] = useState<'UPI' | 'BANK' | 'GATEWAY' | 'PHONEPE' | null>(null);
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const defaultTitle = "Payment Options";
    const defaultSubtitle = "Select a secure payment method below.";

    // --- CONFIG & PAYLOADS ---
    const blueprintUpiId = (props as any).items?.[0]?.itemTitle;
    const rawUpiDeepLink = paymentSettings?.upiDeepLink || (blueprintUpiId ? `upi://pay?pa=${blueprintUpiId}` : '');
    let upiDeepLink = rawUpiDeepLink;

    if (!upiDeepLink.startsWith('upi://')) {
        const id = upiDeepLink || 'shivastra@upi';
        upiDeepLink = `upi://pay?pa=${id}&pn=${encodeURIComponent(paymentSettings?.upiLabel || "ShivAstra")}&cu=INR`;
    }
    if (upiDeepLink.includes('am=')) {
        upiDeepLink = upiDeepLink.replace(/&am=[^&]*/, '');
    }

    const bankPayload = `BANK TRANSFER DETAILS
Account Name: ${paymentSettings?.bankAccountName || ''}
Account No: ${paymentSettings?.bankAccountNo || ''}
IFSC: ${paymentSettings?.bankIFSC || ''}
Bank: ${paymentSettings?.bankBankName || ''}
Branch: ${paymentSettings?.bankBranch || ''}`;

    const gatewayUrl = paymentSettings?.manualGatewayUrl || '#';

    const activeGatewayRaw = paymentSettings?.activeGateway?.toUpperCase() || 'NONE';
    const isStandardGateway = ['RAZORPAY', 'CASHFREE', 'STRIPE', 'MANUAL'].includes(activeGatewayRaw);
    const isPhonePe = activeGatewayRaw === 'PHONEPE';

    // Dynamic Label for "Default Card" rendering
    const getGatewayLabel = () => {
        if (paymentSettings?.manualGatewayLabel) return paymentSettings.manualGatewayLabel;
        if (activeGatewayRaw === 'RAZORPAY') return 'Razorpay Secure';
        if (activeGatewayRaw === 'CASHFREE') return 'Cashfree Payments';
        if (activeGatewayRaw === 'STRIPE') return 'Stripe Checkout';
        return "Credit/Debit Card";
    };

    const config = {
        upi: {
            enabled: paymentSettings?.upiEnabled ?? (!!(props as any).items?.[0]?.itemTitle),
            label: "UPI / QR",
            subLabel: "GPay, PhonePe, Paytm",
            icon: <Smartphone size={24} />,
            deepLink: upiDeepLink,
            id: paymentSettings?.upiDeepLink?.includes('pa=')
                ? paymentSettings.upiDeepLink.split('pa=')[1].split('&')[0]
                : (paymentSettings?.upiDeepLink || 'shivastra@upi')
        },
        bank: {
            enabled: paymentSettings?.bankEnabled ?? false,
            label: "Bank Transfer",
            subLabel: "IMPS, NEFT, RTGS",
            icon: <Landmark size={24} />,
            payload: bankPayload,
            details: {
                accountName: paymentSettings?.bankAccountName || "Not Configured",
                accountNo: paymentSettings?.bankAccountNo || "---",
                ifsc: paymentSettings?.bankIFSC || "---",
                bankName: paymentSettings?.bankBankName || "---",
                branch: paymentSettings?.bankBranch || "---",
            }
        },
        gateway: {
            // STRICT EXCLUSIVITY: Only show if it's one of the standard gateways.
            // Explicitly EXCLUDE PhonePe (which has its own block) and NONE.
            enabled: isStandardGateway && activeGatewayRaw !== 'NONE',
            label: getGatewayLabel(),
            subLabel: "Secure Payment Gateway",
            icon: <CreditCard size={24} />,
            url: gatewayUrl,
        },
        phonepe: {
            // STRICT EXCLUSIVITY: Only show if activeGateway IS PhonePe
            enabled: isPhonePe,
            label: "PhonePe",
            subLabel: "Direct Payment",
            icon: <Smartphone size={24} />,
        }
    };

    // --- ACTIONS ---
    const handleProceed = async () => {
        if (!selectedMethod) {
            setToastMessage("Please select a payment method");
            return;
        }

        const type = selectedMethod;

        if (type === 'UPI') {
            setActiveModal('UPI'); // Show Modal for QR/App choice
        } else if (type === 'BANK') {
            setActiveModal('BANK'); // Show Details
        } else if (type === 'GATEWAY') {
            const activeGw = paymentSettings?.activeGateway?.toLowerCase() || 'manual';
            if (activeGw === 'manual' || activeGw === 'none') {
                window.open(config.gateway.url, '_blank');
            } else {
                setToastMessage("Redirecting to Secure Gateway...");
                window.location.href = `/api/payments/init?gateway=${activeGw}`;
            }
        }
        else if (type === 'PHONEPE') {
            setToastMessage("Initiating Payment...");
            try {
                const { initiatePhonePePayment } = await import('@/app/actions/phonepe-actions');
                const res = await initiatePhonePePayment(1, "9999999999"); // TODO: Context Aware?
                if (res.success && res.url) {
                    window.location.href = res.url;
                } else {
                    setToastMessage(res.error || "Payment failed");
                }
            } catch (e) {
                console.error(e);
                setToastMessage("Error initializing payment");
            }
        }
    };

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setToastMessage("Copied to clipboard!");
    };

    // Auto-close toast
    useEffect(() => {
        if (toastMessage) {
            const timer = setTimeout(() => setToastMessage(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [toastMessage]);

    return (
        <section className="py-12 sm:py-24 relative z-10 px-4 overflow-hidden min-h-[50vh] flex flex-col justify-start">
            <StandardDotGrid />

            {/* Toast */}
            {toastMessage && (
                <div className="fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl z-[100] flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 border border-slate-700">
                    <AlertCircle size={18} className="text-yellow-500" />
                    <span className="text-sm font-medium">{toastMessage}</span>
                </div>
            )}

            {/* Main Content */}
            <div className="max-w-4xl mx-auto w-full relative z-10">
                <div className="text-center mb-10">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 leading-tight mb-3">
                        <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                        <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                    </p>
                </div>

                {/* Grid - Equal Height Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">

                    {/* UPI Card */}
                    {config.upi.enabled && (
                        <div
                            onClick={() => setSelectedMethod('UPI')}
                            className={`group relative p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 hover:shadow-md ${selectedMethod === 'UPI' ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-900/10' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-200 dark:hover:border-slate-700'}`}
                        >
                            <div className={`p-3 rounded-xl ${selectedMethod === 'UPI' ? 'bg-blue-600 text-white' : 'bg-green-50 dark:bg-white/5 text-green-600 dark:text-green-400'}`}>
                                {config.upi.icon}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-slate-900 dark:text-white text-lg">{config.upi.label}</h3>
                                <p className="text-sm text-slate-500">{config.upi.subLabel}</p>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'UPI' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                                {selectedMethod === 'UPI' && <CheckCircle2 size={14} />}
                            </div>
                        </div>
                    )}

                    {/* Gateway Card */}
                    {config.gateway.enabled && (
                        <div
                            onClick={() => setSelectedMethod('GATEWAY')}
                            className={`group relative p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 hover:shadow-md ${selectedMethod === 'GATEWAY' ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-900/10' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-200 dark:hover:border-slate-700'}`}
                        >
                            <div className={`p-3 rounded-xl ${selectedMethod === 'GATEWAY' ? 'bg-blue-600 text-white' : 'bg-purple-50 dark:bg-white/5 text-purple-600 dark:text-purple-400'}`}>
                                {config.gateway.icon}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-slate-900 dark:text-white text-lg">{config.gateway.label}</h3>
                                <p className="text-sm text-slate-500">{config.gateway.subLabel}</p>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'GATEWAY' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                                {selectedMethod === 'GATEWAY' && <CheckCircle2 size={14} />}
                            </div>
                        </div>
                    )}

                    {/* Bank Card */}
                    {config.bank.enabled && (
                        <div
                            onClick={() => setSelectedMethod('BANK')}
                            className={`group relative p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 hover:shadow-md ${selectedMethod === 'BANK' ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-900/10' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-200 dark:hover:border-slate-700'}`}
                        >
                            <div className={`p-3 rounded-xl ${selectedMethod === 'BANK' ? 'bg-blue-600 text-white' : 'bg-blue-50 dark:bg-white/5 text-blue-600 dark:text-blue-400'}`}>
                                {config.bank.icon}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-slate-900 dark:text-white text-lg">{config.bank.label}</h3>
                                <p className="text-sm text-slate-500">{config.bank.subLabel}</p>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'BANK' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                                {selectedMethod === 'BANK' && <CheckCircle2 size={14} />}
                            </div>
                        </div>
                    )}

                    {/* PhonePe Card */}
                    {config.phonepe.enabled && (
                        <div
                            onClick={() => setSelectedMethod('PHONEPE')}
                            className={`group relative p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 hover:shadow-md ${selectedMethod === 'PHONEPE' ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-900/10' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-200 dark:hover:border-slate-700'}`}
                        >
                            <div className={`p-3 rounded-xl ${selectedMethod === 'PHONEPE' ? 'bg-blue-600 text-white' : 'bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-indigo-400'}`}>
                                {config.phonepe.icon}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-slate-900 dark:text-white text-lg">{config.phonepe.label}</h3>
                                <p className="text-sm text-slate-500">{config.phonepe.subLabel}</p>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'PHONEPE' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                                {selectedMethod === 'PHONEPE' && <CheckCircle2 size={14} />}
                            </div>
                        </div>
                    )}
                </div>

                {/* Final Action Area */}
                <div className="text-center max-w-sm mx-auto">
                    {/* Confirmation Microcopy */}
                    <p className="text-sm text-slate-500 mb-4 animate-in fade-in">
                        {selectedMethod
                            ? "You’ll be redirected to complete payment securely."
                            : "Select a payment method to proceed."}
                    </p>

                    {/* Main Button */}
                    <button
                        onClick={handleProceed}
                        disabled={!selectedMethod}
                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform flex items-center justify-center gap-2 ${selectedMethod
                            ? 'bg-blue-600 hover:bg-blue-700 text-white hover:-translate-y-1 shadow-blue-900/20'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'}`}
                    >
                        Proceed to Payment
                    </button>

                    {/* Trust Strip */}
                    <div className="mt-6 flex items-center justify-center gap-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">
                        <span className="flex items-center gap-1"><ShieldCheck size={14} /> Secure</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span>No Auto-Renew</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <a href="https://wa.me/910000000000" target="_blank" className="hover:text-blue-500 transition-colors flex items-center gap-1"><HelpCircle size={14} /> Help</a>
                    </div>
                </div>
            </div>

            {/* --- MOBILE STICKY BAR --- */}
            <div className={`fixed bottom-0 inset-x-0 p-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 z-[9999] md:hidden transition-transform duration-300 ${selectedMethod ? 'translate-y-0' : 'translate-y-full'}`}>
                <div className="flex items-center gap-4">
                    <div className="flex-1">
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{planContext?.plan || 'Selected Plan'}</p>
                        <p className="font-bold text-slate-900 dark:text-white truncate">{selectedMethod ? (selectedMethod === 'GATEWAY' ? 'Card / NetBanking' : selectedMethod) : 'Select Method'}</p>
                    </div>
                    <button
                        onClick={handleProceed}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20"
                    >
                        Proceed
                    </button>
                </div>
            </div>

            {/* --- MODALS (Reused Logic) --- */}
            {mounted && activeModal && createPortal(
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setActiveModal(null)} />
                    <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-300 flex flex-col items-center">
                        <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><X size={20} /></button>

                        {/* Dynamic Modal Content based on Active Modal */}
                        {activeModal === 'UPI' && (
                            <>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Scan to Pay</h3>
                                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 mb-6">
                                    <QRCodeSVG value={config.upi.deepLink || 'upi://'} size={200} level="M" />
                                </div>
                                <div className="w-full space-y-3">
                                    <div className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                                        <span className="flex-1 text-sm font-mono text-slate-600 dark:text-slate-300 truncate text-center">{config.upi.id}</span>
                                        <button onClick={() => handleCopy(config.upi.id)} className="p-2 text-blue-600"><Copy size={16} /></button>
                                    </div>
                                    <button onClick={() => window.open(config.upi.deepLink, '_blank')} className="w-full py-3 bg-[var(--matte-blue)] text-white font-bold rounded-xl">Open UPI App</button>
                                </div>
                            </>
                        )}

                        {activeModal === 'BANK' && (
                            <>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Bank Transfer Details</h3>
                                <div className="w-full text-left space-y-4">
                                    <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 mb-6 flex justify-center">
                                        <QRCodeSVG value={config.bank.payload} size={180} level="M" />
                                    </div>
                                    <div className="space-y-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 text-sm">
                                        {Object.entries(config.bank.details).map(([key, val]) => (
                                            <div key={key} className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-700 last:border-0 last:pb-0">
                                                <span className="text-slate-500 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                                <button onClick={() => handleCopy(val)} className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white hover:text-blue-600">
                                                    <span className="truncate max-w-[150px]">{val}</span> <Copy size={12} className="text-slate-400" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
};

export default PaymentOptionsSection;
