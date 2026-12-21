"use client";

import React, { useState } from 'react';
import { Send, Lock, CheckCircle, ChevronDown } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useRouter } from 'next/navigation';

import { EditableText } from '@/components/section-kit/editable-text';
import { SectionProps } from '@/components/section-kit/types';

export const ContactPageContent: React.FC<SectionProps> = ({ title, isEditing, onUpdate }) => {
    const [step, setStep] = useState<'form' | 'success'>('form');
    const router = useRouter();

    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '', phone: '', email: '', serviceInterest: 'Twin Content Engine', message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const { submitContactForm } = await import('@/app/actions/contact');
            const res = await submitContactForm(formData);
            if (res.success) {
                setStep('success');
            } else {
                alert(res.error || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="py-24 relative z-10 px-4 min-h-screen flex items-center justify-center">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        <EditableText
                            value={title || (step === 'form' ? 'Start Your Automation' : 'Request Received')}
                            onChange={(val) => onUpdate?.('title', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </h3>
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
                                    <select name="serviceInterest" value={formData.serviceInterest} onChange={handleChange} aria-label="Service Type" className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-[var(--matte-blue)] outline-none appearance-none cursor-pointer">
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

                        <div className="pt-2 flex gap-4">
                            <button type="submit" className="flex-1 py-4 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                                Submit Request <Send size={18} />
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
                        <button onClick={() => router.push(ROUTES.HOME)} className="px-8 py-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            Return Home
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};
