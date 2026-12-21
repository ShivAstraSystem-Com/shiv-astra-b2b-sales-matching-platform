import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { CreditCard, Smartphone, CheckCircle2, RefreshCw, MessageCircle, Mail } from 'lucide-react';

const PaymentRefundPolicySection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, footerNote, onContactClick, isEditing, onUpdate
}) => {
    const defaultTitle = "Payment & Refund Policy";
    const defaultSubtitle = "Payment methods, verification, activation, and refund terms.";
    const defaultBadge = "PAYMENTS / POLICY";
    const defaultLastUpdated = "Last updated: 01 January 2026";

    return (
        <section id="payment-refund" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10">
            <div className="max-w-4xl mx-auto px-4">
                {/* Hero */}
                <div className="mb-12">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest border border-slate-200 dark:border-slate-700 mb-6">
                        <CreditCard size={14} className="text-slate-500" />
                        <EditableText value={badgeText || defaultBadge} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                        <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h1>
                    <p className="text-sm font-mono text-slate-500 mb-6">
                        <EditableText value={footerNote || defaultLastUpdated} onChange={v => onUpdate?.('footerNote', v)} isEditing={isEditing} />
                    </p>
                    <div className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} tag="p" />
                    </div>
                </div>

                {/* Content Blocks */}
                <div className="grid gap-8 mb-12">

                    {/* Block 1: Payment Methods */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                                <Smartphone size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">1) Payment methods</h2>
                                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                                    We may accept payments via QR/UPI or other methods as shared on the Payment page or confirmed via official communication.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Block 2: Verification & Activation */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
                                <CheckCircle2 size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">2) Payment verification (proof)</h2>
                                <p className="text-slate-500 text-sm">For QR/UPI payments, proof is required.</p>
                            </div>
                        </div>
                        <div className="pl-14 space-y-6">
                            <div>
                                <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">You may be asked to share:</p>
                                <ul className="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
                                    <li>A payment screenshot and/or transaction reference</li>
                                </ul>
                                <p className="text-xs text-slate-500 mt-2">We use this proof only to verify payment and activate the service.</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2">3) Service activation</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">Service activation begins after:</p>
                                <ul className="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
                                    <li>payment proof is received and verified, and</li>
                                    <li>required onboarding inputs are shared (where applicable)</li>
                                </ul>
                                <p className="text-sm text-blue-600 dark:text-blue-400 mt-3 font-medium">
                                    For the fastest activation, we recommend sharing the screenshot on WhatsApp.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Block 3: Refunds */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                                <RefreshCw size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">4) Refund policy</h2>
                                <p className="text-slate-500 text-sm">Short and clear terms.</p>
                            </div>
                        </div>
                        <div className="pl-14 grid md:grid-cols-2 gap-6">
                            <div className="bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-2">A) Before work starts</h4>
                                <p className="text-xs text-slate-600 dark:text-slate-400">If you request a refund before work begins, we may review the request on a case-by-case basis.</p>
                            </div>
                            <div className="bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-2">B) After work starts</h4>
                                <p className="text-xs text-slate-600 dark:text-slate-400">Once work has started or delivery has been initiated, payments are generally non-refundable, because service-based work involves time allocation, planning, and production.</p>
                            </div>
                            <div className="md:col-span-2">
                                <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">C) Billing issues / duplicate payments</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-300">If you face a billing issue or make a duplicate payment, contact us within 48 hours on WhatsApp/email with payment proof, and we will review and guide next steps.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trust Callout */}
                <div className="mb-12 flex justify-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-full border border-green-200 dark:border-green-800/50 text-sm font-medium">
                        <CheckCircle2 size={16} /> Activation happens after payment proof verification.
                    </div>
                </div>

                {/* Contact Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-slate-200/50 dark:shadow-none">
                    <div>
                        <h3 className="font-bold text-slate-900 dark:text-white mb-1">Billing or Activation Questions?</h3>
                        <p className="text-sm text-slate-500">Registered Address: 123 Business Park, Demo District, Demo City - 000000, India</p>
                    </div>
                    <div className="flex gap-3">
                        <a href={ROUTES.WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl transition-all">
                            <MessageCircle size={18} className="text-green-600" /> WhatsApp
                        </a>
                        <a href="mailto:contact@example.test" className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20">
                            <Mail size={18} /> Email Support
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default PaymentRefundPolicySection;
