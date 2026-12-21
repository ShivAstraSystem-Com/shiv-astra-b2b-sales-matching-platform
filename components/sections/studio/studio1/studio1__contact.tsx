import React, { useRef } from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { StandardDotGrid } from '@/components/sections/studio/shared/workflow-overlay';
import { MessageCircle, ArrowRight, Mail, MapPin, Globe } from 'lucide-react';

import Turnstile from 'react-turnstile';

const ContactSection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, isEditing, onUpdate,
    turnstileEnabled, turnstileSiteKey
}) => {
    const formRef = useRef<HTMLFormElement>(null);
    const defaultTitle = "Let’s discuss your goal.";
    const defaultSubtitle = "Tell us what you need—consistent content output or meeting-ready leads. We’ll recommend the right system and next steps.";
    const defaultBadge = "CONTACT • WHATSAPP-FIRST";

    // --- Form State ---
    const [formData, setFormData] = React.useState({
        fullName: '',
        whatsapp: '',
        email: '',
        serviceInterest: 'Twin Content System',
        budget: '',
        message: ''
    });
    const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
    const [turnstileToken, setTurnstileToken] = React.useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (turnstileEnabled && !turnstileToken) {
            alert("Please complete the verification check.");
            return;
        }

        setStatus('submitting');

        try {
            const res = await fetch('/api/leads/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.fullName,
                    email: formData.email,
                    phone: formData.whatsapp,
                    serviceInterest: formData.serviceInterest,
                    description: `${formData.message}\n\nBudget: ${formData.budget}`,
                    source: 'contact_form',
                    turnstileToken: turnstileToken
                })
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ fullName: '', whatsapp: '', email: '', serviceInterest: 'Twin Content System', budget: '', message: '' });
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

    const scrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleQuickAction = (action: string) => {
        if (action === 'form') {
            scrollToForm();
        } else {
            // WhatsApp Action
            window.open(`${ROUTES.WHATSAPP}?text=I'm interested in ShivAstra services.`, "_blank");
        }
    };

    return (
        <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10">
            <StandardDotGrid />
            <div className="max-w-6xl mx-auto px-4 relative z-10">

                {/* 01 Hero */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 dark:bg-slate-900 text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-widest border border-green-100 dark:border-slate-800 mb-6">
                        <EditableText value={badgeText || defaultBadge} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                        <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
                        <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                    </p>
                    <div className="flex justify-center gap-4">
                        <a href={ROUTES.WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-[var(--matte-green)] hover:bg-[var(--matte-green-hover)] text-white rounded-xl font-bold shadow-sm transition-all hover:-translate-y-0.5">
                            <MessageCircle size={18} /> WhatsApp
                        </a>
                        <button onClick={scrollToForm} className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-white rounded-xl font-bold transition-all">
                            Fill Contact Form
                        </button>
                    </div>
                </div>

                {/* 02 Quick Options Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    <button onClick={() => handleQuickAction('whatsapp')} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-left hover:border-blue-400 dark:hover:border-blue-600 transition-all group shadow-sm hover:shadow-md">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">I need consistent content output</h3>
                        <p className="text-sm text-slate-500 mb-4">Build a repeatable content pipeline with approvals.</p>
                        <span className="text-sm font-bold text-green-600 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                            Start on WhatsApp <ArrowRight size={16} />
                        </span>
                    </button>
                    <button onClick={() => handleQuickAction('whatsapp')} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-left hover:border-blue-400 dark:hover:border-blue-600 transition-all group shadow-sm hover:shadow-md">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">Content & Ads — but no meetings</h3>
                        <p className="text-sm text-slate-500 mb-4">Fix outreach + follow-up + qualification for meeting handover.</p>
                        <span className="text-sm font-bold text-green-600 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                            Start on WhatsApp <ArrowRight size={16} />
                        </span>
                    </button>
                    <button onClick={() => handleQuickAction('form')} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-left hover:border-blue-400 dark:hover:border-blue-600 transition-all group shadow-sm hover:shadow-md">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">I need something custom</h3>
                        <p className="text-sm text-slate-500 mb-4">Systems, development, or a mixed requirement.</p>
                        <span className="text-sm font-bold text-blue-600 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                            Contact us <ArrowRight size={16} />
                        </span>
                    </button>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* 03 Contact Form (Left) */}
                    <div className="lg:col-span-7">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Contact Form</h3>
                                <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                                    Faster support? Use WhatsApp.
                                </span>
                            </div>

                            {status === 'success' ? (
                                <div className="text-center py-12">
                                    <div className="inline-block p-4 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full mb-4">
                                        <MessageCircle size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Request Sent!</h3>
                                    <p className="text-slate-600 dark:text-slate-400">We&apos;ll get back to you shortly.</p>
                                    <button onClick={() => setStatus('idle')} className="mt-6 text-blue-600 hover:underline">Send another</button>
                                </div>
                            ) : (
                                <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                                        <input
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            type="text"
                                            required
                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">WhatsApp Number</label>
                                            <input
                                                name="whatsapp"
                                                value={formData.whatsapp}
                                                onChange={handleChange}
                                                type="tel"
                                                required
                                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                placeholder="+91..."
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                                            <input
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                type="email"
                                                required
                                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                placeholder="name@company.com"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">What do you need?</label>
                                        <select
                                            name="serviceInterest"
                                            value={formData.serviceInterest}
                                            onChange={handleChange}
                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer"
                                        >
                                            <option value="Twin Content System">Twin Content System</option>
                                            <option value="Lead-to-Meet System">Lead-to-Meet System</option>
                                            <option value="Development">Development</option>
                                            <option value="General enquiry">General enquiry</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Monthly Budget Range (Optional)</label>
                                        <input
                                            name="budget"
                                            value={formData.budget}
                                            onChange={handleChange}
                                            type="text"
                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                            placeholder="e.g. ₹50k - ₹1L"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={4}
                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                            placeholder="Tell us about your project..."
                                        />
                                    </div>

                                    <div className="pt-2">
                                        {turnstileEnabled && turnstileSiteKey && (
                                            <div className="mb-4">
                                                <Turnstile
                                                    sitekey={turnstileSiteKey}
                                                    onVerify={(token) => setTurnstileToken(token)}
                                                    onExpire={() => setTurnstileToken(null)}
                                                    onError={() => setTurnstileToken(null)}
                                                    theme={typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'}
                                                />
                                            </div>
                                        )}

                                        <div className="flex gap-4">
                                            <button
                                                disabled={status === 'submitting' || (turnstileEnabled && !turnstileToken)}
                                                type="submit"
                                                className="flex-1 py-3.5 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white font-bold rounded-xl shadow-sm transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
                                            >
                                                {status === 'submitting' ? 'Sending...' : 'Submit Request'}
                                            </button>
                                            <a href={ROUTES.WHATSAPP} target="_blank" rel="noreferrer" className="px-4 py-3.5 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-bold rounded-xl hover:bg-green-200 dark:hover:bg-green-900/30 transition-colors flex items-center justify-center">
                                                <MessageCircle size={20} />
                                            </a>
                                        </div>
                                    </div>
                                    {status === 'error' && <p className="text-red-500 text-center mt-2 text-sm font-medium">{errorMessage}</p>}
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Info & Process */}
                    <div className="lg:col-span-5 space-y-8">

                        {/* 04 Direct Contact Block */}
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-6">Direct Contact</h3>
                            <div className="space-y-5">
                                <a href={ROUTES.WHATSAPP} className="flex items-center gap-4 text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400 transition-colors group">
                                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <MessageCircle size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">WhatsApp / Phone</p>
                                        <p className="font-mono font-medium text-lg">+91 0000000000</p>
                                    </div>
                                </a>
                                <a href="mailto:contact@example.test" className="flex items-center gap-4 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Email</p>
                                        <p className="font-mono font-medium text-lg">contact@example.test</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        {/* 05 Address Block */}
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-6">Location</h3>
                            <div className="flex items-start gap-4 mb-4">
                                <MapPin size={24} className="text-slate-400 mt-1 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">Registered Address</p>
                                    <p className="text-slate-500 text-sm leading-relaxed">123 Business Park, Demo District, Demo City - 000000, India</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Globe size={24} className="text-slate-400 mt-1 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">Service Delivery</p>
                                    <p className="text-slate-500 text-sm leading-relaxed">Remote / Online (India + Global)</p>
                                </div>
                            </div>
                        </div>

                        {/* 06 What Happens Next */}
                        <div className="bg-blue-50 dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-3xl p-8">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-6">What happens next?</h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-200 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold text-xs flex-shrink-0">1</div>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">We review your request.</p>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-200 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold text-xs flex-shrink-0">2</div>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">We confirm scope and expected outcomes.</p>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-200 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold text-xs flex-shrink-0">3</div>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">We share the next steps (and schedule a call if needed).</p>
                                </li>
                            </ul>
                            <p className="mt-6 text-xs text-slate-500 border-t border-blue-200 dark:border-slate-800 pt-4">
                                For urgent queries, message us on WhatsApp.
                            </p>
                        </div>

                    </div>
                </div>

                {/* 07 Final CTA Strip */}
                <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h4 className="font-bold text-xl text-slate-900 dark:text-white">Ready to start?</h4>
                        <p className="text-slate-500">Get your automation systems running.</p>
                    </div>
                    <div className="flex gap-4">
                        <a href={ROUTES.WHATSAPP} className="px-6 py-3 bg-[var(--matte-green)] hover:bg-[var(--matte-green-hover)] text-white font-bold rounded-xl transition-all flex items-center gap-2 shadow-sm">
                            <MessageCircle size={18} /> WhatsApp
                        </a>
                        <button onClick={scrollToForm} className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            Contact
                        </button>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default ContactSection;
