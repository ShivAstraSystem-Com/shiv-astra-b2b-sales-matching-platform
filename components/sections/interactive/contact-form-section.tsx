'use client'

import React from 'react'

import { Send } from 'lucide-react'
import { SectionWrapper } from '../section-wrapper'

import Turnstile from 'react-turnstile'

interface ContactFormSectionProps {
    content: {
        props: {
            headline?: string
            email?: string
            phone?: string
            address?: string
            successMessage?: string
        }
        style?: any
    }
    // Global Settings Props (injected via componentProps)
    contactEmail?: string
    contactPhone?: string
    address?: string

    // Turnstile Props
    turnstileEnabled?: boolean
    turnstileSiteKey?: string

    isEditing?: boolean
    onUpdate?: (data: any) => void
}

export function ContactFormSection({
    content = { props: {}, style: {} },
    turnstileEnabled,
    turnstileSiteKey
}: ContactFormSectionProps) {
    const [formData, setFormData] = React.useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        serviceInterest: 'lead_gen',
        message: ''
    });
    const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
    const [turnstileToken, setTurnstileToken] = React.useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (turnstileEnabled && !turnstileToken) {
            setErrorMessage("Please complete the security check.");
            setStatus('error');
            return;
        }

        setStatus('submitting');

        try {
            const res = await fetch('/api/leads/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: `${formData.firstName} ${formData.lastName}`.trim(),
                    email: formData.email,
                    phone: formData.phone,
                    serviceInterest: formData.serviceInterest,
                    description: formData.message,
                    source: 'contact_form',
                    turnstileToken: turnstileToken
                })
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ firstName: '', lastName: '', email: '', phone: '', serviceInterest: 'lead_gen', message: '' });
            } else {
                const data = await res.json();
                setErrorMessage(data.error || "Submission failed. Please check your details.");
                setStatus('error');
            }
        } catch (error) {
            setErrorMessage("Network error. Please try again.");
            setStatus('error');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    return (
        <SectionWrapper style={content.style || {}} fluid={false}>
            <div className="py-12">
                <div className="max-w-2xl mx-auto w-full">

                    {/* Form */}
                    <div className="bg-gray-50 dark:bg-slate-900 p-8 rounded-2xl shadow-sm border dark:border-slate-800">
                        {status === 'success' ? (
                            <div className="text-center py-12">
                                <div className="inline-block p-4 bg-green-100 text-green-600 rounded-full mb-4">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                                <p className="text-gray-600 dark:text-gray-400">We&apos;ll get back to you shortly.</p>
                                <button onClick={() => setStatus('idle')} className="mt-6 text-blue-600 hover:underline">Send another</button>
                            </div>
                        ) : (
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 dark:text-gray-300">First Name</label>
                                        <input
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            type="text"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                            placeholder="John"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 dark:text-gray-300">Last Name</label>
                                        <input
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            type="text"
                                            className="w-full px-4 py-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                            placeholder="Doe"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 dark:text-gray-300">Email Address</label>
                                    <input
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        type="email"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="john@company.com"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 dark:text-gray-300">Phone</label>
                                        <input
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            type="tel"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                            placeholder="+1 (555)..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 dark:text-gray-300">I&apos;m interested in...</label>
                                        <select
                                            name="serviceInterest"
                                            value={formData.serviceInterest}
                                            onChange={handleChange}
                                            aria-label="Service Interest"
                                            className="w-full px-4 py-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                        >
                                            <option value="lead_gen">Lead Generation</option>
                                            <option value="content fa-caret-down">Content Strategy</option>
                                            <option value="automation">Automation</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 dark:text-gray-300">Requirements / Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="Tell us about your project..."
                                    />
                                </div>

                                {turnstileEnabled && turnstileSiteKey && (
                                    <div className="mb-4">
                                        <Turnstile
                                            sitekey={turnstileSiteKey}
                                            onVerify={(token) => setTurnstileToken(token)}
                                            onExpire={() => setTurnstileToken(null)}
                                            onError={() => setTurnstileToken(null)}
                                            theme="auto"
                                        />
                                    </div>
                                )}

                                <button disabled={status === 'submitting' || (turnstileEnabled && !turnstileToken)} type="submit" className="w-full py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
                                    {status === 'submitting' ? 'Sending...' : 'Send Message'} <Send size={18} />
                                </button>
                                {status === 'error' && <p className="text-red-500 text-center text-sm font-medium mt-2">{errorMessage}</p>}
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}
