'use client';

import React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { MessageCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

import { EditableText } from '@/components/section-kit/editable-text';

// @ts-nocheck
import { createPaymentOrder, processPaymentSuccess } from '@/app/actions/payment-actions';
import { useState, useEffect } from 'react';

declare global {
    interface Window {
        Razorpay: any;
    }
}

export const OrderSummary: React.FC<SectionProps & { paymentSettings?: any }> = ({ items, onContactClick, isEditing, onUpdate, paymentSettings }) => {
    const searchParams = useSearchParams();
    const planName = searchParams.get('plan');

    // Razorpay Script Loader
    const [isScriptLoaded, setIsScriptLoaded] = useState(false);
    useEffect(() => {
        if (!paymentSettings?.razorpayEnabled) return;
        if (window.Razorpay) {
            setIsScriptLoaded(true);
            return;
        }

        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        script.onload = () => setIsScriptLoaded(true);
        document.body.appendChild(script);
    }, [paymentSettings?.razorpayEnabled]);

    const [isProcessing, setIsProcessing] = useState(false);

    // Find matching item by title, or default to first
    const itemIndex = items?.findIndex((i: any) => i.itemTitle === planName);
    const useIndex = itemIndex !== -1 ? itemIndex : 0;
    const item = items?.[useIndex];

    if (!item) return null;

    const handlePayment = async (gateway: 'razorpay' | 'stripe' | 'phonepe' | 'cashfree' = 'razorpay') => {
        if (gateway === 'razorpay' && !paymentSettings?.razorpayEnabled) return;
        setIsProcessing(true);

        try {
            // 1. Parsing Amount
            let amount = 0;
            item.itemItems?.forEach((line: string) => {
                if (line.includes('Payable') || line.includes('Total')) {
                    const val = line.split(':')[1] || '';
                    amount = parseFloat(val.replace(/[^\d.]/g, '')) || 0;
                }
            });

            if (amount === 0) amount = 100; // Default fallback

            // 2. Create Order
            const result = await createPaymentOrder({
                amount: amount,
                currency: paymentSettings?.defaultCurrency || 'INR',
                gatewayType: gateway,
                description: `Payment for ${item.itemTitle}`,
                customerName: 'Guest User'
            });

            if (!result || !result.success) {
                alert(`Order creation failed: ${result.error || 'Unknown error'}`);
                setIsProcessing(false);
                return;
            }

            // 3. Handle Gateway Specific Flows
            if (gateway === 'razorpay') {
                if (!result.providerOrderId || !result.key) {
                    alert("Razorpay Validation Failed: Missing Key or Order ID");
                    setIsProcessing(false);
                    return;
                }
                const options = {
                    key: result.key,
                    amount: result.amount * 100,
                    currency: result.currency,
                    name: "ShivAstra Payment",
                    description: `Payment for ${item.itemTitle}`,
                    order_id: result.providerOrderId,
                    handler: async function (response: any) {
                        await processPaymentSuccess(result.orderId, response.razorpay_payment_id, 'razorpay');
                        alert('Payment Successful! We will contact you shortly.');
                        if (onContactClick) onContactClick();
                    },
                    prefill: {
                        name: "",
                        email: "",
                        contact: ""
                    },
                    theme: {
                        color: "#2563EB"
                    }
                };
                const rzp1 = new window.Razorpay(options);
                rzp1.open();
            } else {
                // Initial Stub for redirect flows (Stripe, etc. if implemented in future)
                alert("Redirecting to Payment Gateway...");
                // window.location.href = result.checkoutUrl; 
            }

        } catch (error) {
            console.error(error);
            alert('Payment initialization failed');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <section className="py-8 relative z-10 px-4">
            <div className="max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-blue-500"></div>
                <div className="flex justify-between items-start mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Order Summary</h3>
                        <p className="text-sm text-slate-500">Review your plan details</p>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        <EditableText
                            value={item.itemTitle}
                            onChange={(val) => {
                                const newItems = [...(items || [])];
                                if (newItems[useIndex]) {
                                    newItems[useIndex] = { ...newItems[useIndex], itemTitle: val };
                                    onUpdate?.('items', newItems);
                                }
                            }}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </div>
                </div>

                <div className="space-y-3 mb-6">
                    {item.itemItems?.map((line: string, i: number) => {
                        const [label, val] = line.split(':');
                        const isTotal = label?.trim().includes('Payable') || label?.trim().includes('Total'); // Robust check
                        return (
                            <div key={i} className={`flex justify-between items-center text-sm ${isTotal ? 'pt-3 border-t border-slate-100 dark:border-slate-800 font-bold text-slate-900 dark:text-white text-base' : 'text-slate-600 dark:text-slate-400'}`}>
                                <span>
                                    <EditableText
                                        value={label}
                                        onChange={(newLabel) => {
                                            const newItems = [...(items || [])];
                                            const newLines = [...(newItems[useIndex].itemItems || [])];
                                            newLines[i] = val !== undefined ? `${newLabel}:${val}` : newLabel;
                                            newItems[useIndex] = { ...newItems[useIndex], itemItems: newLines };
                                            onUpdate?.('items', newItems);
                                        }}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </span>
                                <span>
                                    {val !== undefined && (
                                        <EditableText
                                            value={val}
                                            onChange={(newVal) => {
                                                const newItems = [...(items || [])];
                                                const newLines = [...(newItems[useIndex].itemItems || [])];
                                                newLines[i] = `${label}:${newVal}`;
                                                newItems[useIndex] = { ...newItems[useIndex], itemItems: newLines };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    )}
                                </span>
                            </div>
                        )
                    })}
                </div>

                <div className="flex gap-2 flex-col md:flex-row">
                    {/* Dynamic Payment Button */}
                    {(paymentSettings?.activeGateway === 'RAZORPAY' || (!paymentSettings?.activeGateway && paymentSettings?.razorpayEnabled)) && (
                        <button
                            onClick={() => handlePayment('razorpay')}
                            disabled={!isScriptLoaded || isProcessing}
                            className="w-full py-3 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                        >
                            {isProcessing ? 'Processing...' : 'Pay with Razorpay'}
                        </button>
                    )}

                    {paymentSettings?.activeGateway === 'STRIPE' && (
                        <button
                            onClick={() => alert("Stripe integration is currently in Maintenance Mode. Please try Manual/UPI.")}
                            className="w-full py-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
                        >
                            Pay with Stripe
                        </button>
                    )}

                    {paymentSettings?.activeGateway === 'PHONEPE' && (
                        <button
                            onClick={() => alert("PhonePe integration is currently in Maintenance Mode. Please try Manual/UPI.")}
                            className="w-full py-3 text-sm font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
                        >
                            Pay with PhonePe
                        </button>
                    )}

                    {/* Fallback / Manual Options */}
                    {(!paymentSettings?.activeGateway || paymentSettings?.activeGateway === 'NONE' || paymentSettings?.activeGateway === 'MANUAL') && (
                        <>
                            <Link href={ROUTES.PRICING} className="flex-1 py-3 text-sm font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors text-center flex items-center justify-center">
                                Change Plan
                            </Link>
                            <a href={ROUTES.WHATSAPP} target="_blank" rel="noreferrer" className="flex-1 py-3 text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors flex items-center justify-center gap-2">
                                <MessageCircle size={16} /> WhatsApp
                            </a>
                        </>
                    )}
                </div>
            </div>
        </section>
    )
}

