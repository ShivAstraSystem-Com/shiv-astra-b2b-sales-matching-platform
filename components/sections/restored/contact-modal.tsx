'use client';

import React, { useState, useEffect } from 'react';
import { X, Send, Lock, CheckCircle, ChevronDown } from 'lucide-react';
import Turnstile from 'react-turnstile';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    turnstileEnabled?: boolean;
    turnstileSiteKey?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, turnstileEnabled, turnstileSiteKey }) => {
    const [step, setStep] = useState<'form' | 'success'>('form');
    const [isLoading, setIsLoading] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        serviceInterest: 'Twin Content System',
        message: ''
    });

    // Reset on open
    useEffect(() => {
        if (isOpen) {
            setStep('form');
            setIsLoading(false);
            setTurnstileToken(null);
            setErrorMessage(null);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (turnstileEnabled && !turnstileToken) {
            setErrorMessage("Please complete the security check.");
            return;
        }

        setIsLoading(true);
        setErrorMessage(null);

        try {
            // Dynamic import to avoid server action issues if any
            const { submitContactForm } = await import('@/app/actions/contact');
            const res = await submitContactForm({ ...formData, turnstileToken });

            if (res.success) {
                setStep('success');
            } else {
                setErrorMessage(res.error || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error(error);
            setErrorMessage('An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose} />

            <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-200">

                <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {step === 'form' ? 'Start Your Automation' : 'Request Received'}
                    </h3>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {step === 'form' ? (
                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        <div className="grid grid-cols-1 gap-5">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                                <input required name="name" value={formData.name} onChange={handleChange} type="text" placeholder="John Doe" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-[var(--matte-blue)] outline-none transition-all" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">WhatsApp Number</label>
                                    <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+91 98765..." className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-[var(--matte-blue)] outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                                    <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="john@company.com" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-[var(--matte-blue)] outline-none transition-all" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">What do you need?</label>
                                <div className="relative">
                                    <select name="serviceInterest" value={formData.serviceInterest} onChange={handleChange} className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-[var(--matte-blue)] outline-none appearance-none cursor-pointer">
                                        <option>Twin Content Engine</option>
                                        <option>Leads & Appointments System</option>
                                        <option>Custom Automation Development</option>
                                        <option>General Inquiry</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Message (Optional)</label>
                                <textarea name="message" value={formData.message} onChange={handleChange} rows={3} placeholder="Tell us a bit about your current workflow..." className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-[var(--matte-blue)] outline-none transition-all"></textarea>
                            </div>
                        </div>

                        {turnstileEnabled && turnstileSiteKey && (
                            <div className="mb-2 flex justify-center">
                                <Turnstile
                                    sitekey={turnstileSiteKey}
                                    onVerify={(token) => setTurnstileToken(token)}
                                    onExpire={() => setTurnstileToken(null)}
                                    onError={() => setTurnstileToken(null)}
                                    theme="light"
                                />
                            </div>
                        )}

                        {errorMessage && <p className="text-red-500 text-sm text-center font-medium">{errorMessage}</p>}

                        <div className="pt-2 flex gap-4">
                            <button disabled={isLoading || (turnstileEnabled && !turnstileToken)} type="submit" className="flex-1 py-4 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white font-bold rounded-xl shadow-lg shadow-[var(--matte-blue)]/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                                {isLoading ? 'Sending...' : 'Submit Request'} {!isLoading && <Send size={18} />}
                            </button>
                        </div>

                        <p className="text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
                            <Lock size={12} /> Data is secure & used only for communication.
                        </p>
                    </form>
                ) : (
                    <div className="p-12 text-center flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-[var(--matte-green)]/10 dark:bg-green-900/20 text-[var(--matte-green)] dark:text-green-500 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Request Sent!</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xs mx-auto">
                            Our team will analyze your request and WhatsApp you within 2 business hours.
                        </p>
                        <button onClick={onClose} className="px-8 py-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
