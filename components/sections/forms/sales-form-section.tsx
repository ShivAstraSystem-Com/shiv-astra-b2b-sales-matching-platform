'use client'

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { submitSalesForm } from '@/app/actions/submit-sales-form';
import { Check, ChevronRight, Lock, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import Turnstile from 'react-turnstile';
import { EditableText } from '@/components/section-kit/editable-text';

// --- Types ---
type FormData = {
    // Step 1
    businessName: string;
    city: string;
    industryCategory: string;
    yourName: string;
    role: string;
    ownerName?: string;
    ownerWhatsApp?: string;
    whatsappNumber: string;
    email: string;
    preferredContact: string;
    bestTime: string;
    authorized: boolean;
    websites: string;
    gstin: string;

    // Step 2
    offerings: string[];
    targetCustomer: string;
    serviceArea: string;
    ticketSize?: string;
    capacity?: string;

    // Step 3
    requirementType: string;
    requirements: string[];
    oneTimeNeed?: string[];
    recurringNeed?: string[];
    summary: string;
    timeline?: string;
    budgetRange?: string;
    quantity?: string;
    frequency?: string;

    matchConsent: boolean;

    // Step 4
    vendorLocationPref: string;
    doNotContactNote?: string;
    connectMethod?: string;
    whoHandles: string;
    teamDetails?: string;

    // Step 5
    contentSupport: string;
    contentPlatforms?: string[];
    contentStatus?: string;
    contentBlocker?: string;
    contentDeliveryInterest?: string;

    // Step 6
    consentShare: boolean;
    consentVerify: boolean;
    consentProfessional: boolean;
    confirmCorrect: boolean;
    turnstileToken?: string;
};

const INITIAL_DATA: FormData = {
    businessName: '', city: '', industryCategory: '', yourName: '', role: 'Owner', whatsappNumber: '', email: '', preferredContact: 'WhatsApp', bestTime: 'Morning', authorized: false, websites: '', gstin: '',
    ownerName: '', ownerWhatsApp: '',
    offerings: [], targetCustomer: 'B2B', serviceArea: 'Local',
    requirementType: 'One-time', requirements: [], oneTimeNeed: [], recurringNeed: [], summary: '', timeline: 'Immediate', quantity: '', frequency: '', budgetRange: '', matchConsent: false,
    vendorLocationPref: 'Same city', whoHandles: 'I will handle it',
    contentSupport: 'No',
    consentShare: false, consentVerify: false, consentProfessional: false, confirmCorrect: false
};

const INDUSTRIES = ['Manufacturing', 'Services', 'Retail', 'Technology', 'Healthcare', 'Construction', 'Logistics', 'Education', 'Other'];
const ROLES = ['Owner', 'Partner', 'Team', 'Sales'];
const TIME_PRESETS = ['Morning', 'Afternoon', 'Evening'];

// --- Main Component ---

export function SalesFormMultiStep({
    turnstileSiteKey,
    turnstileEnabled,
    sidebarTitle,
    sidebarSubtitle,
    footerText,
    isEditing,
    onUpdate
}: {
    turnstileSiteKey?: string;
    turnstileEnabled?: boolean;
    sidebarTitle?: string;
    sidebarSubtitle?: string;
    footerText?: string;
    isEditing?: boolean;
    onUpdate?: (field: string, value: any) => void;
}) {
    const [step, setStep] = useState(1);
    const [data, setData] = useState<FormData>(INITIAL_DATA);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Load from local storage on mount
    useEffect(() => {
        setMounted(true);
        const saved = localStorage.getItem('sales_form_draft');
        if (saved) {
            try {
                setData({ ...INITIAL_DATA, ...JSON.parse(saved) });
            } catch { console.error("Failed to load draft"); }
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('sales_form_draft', JSON.stringify(data));
    }, [data]);


    const updateData = (field: keyof FormData, value: any) => {
        setData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const toggleArrayItem = (field: 'offerings' | 'requirements' | 'oneTimeNeed' | 'recurringNeed' | 'contentPlatforms', item: string) => {
        setData(prev => {
            const current = prev[field] || [];
            if (current.includes(item)) {
                return { ...prev, [field]: current.filter(i => i !== item) };
            } else {
                return { ...prev, [field]: [...current, item] };
            }
        });
    };

    const validateStep = (currentStep: number): boolean => {
        const newErrors: Record<string, string> = {};
        let isValid = true;

        if (currentStep === 1) {
            const req = ['businessName', 'city', 'industryCategory', 'yourName', 'role', 'whatsappNumber'];
            req.forEach(field => {
                const val = data[field as keyof FormData];
                if (!val || (typeof val === 'string' && val.trim() === '')) {
                    newErrors[field] = 'Required';
                }
            });

            if (data.role === 'Team' || data.role === 'Sales') {
                if (!data.ownerName || data.ownerName.trim() === '') newErrors.ownerName = 'Required';
                if (!data.ownerWhatsApp || data.ownerWhatsApp.trim() === '') newErrors.ownerWhatsApp = 'Required';
            }

            if (!data.bestTime || data.bestTime === 'Custom' || data.bestTime.trim() === '') {
                newErrors.bestTime = 'Please specify best time';
            }

            if (!data.authorized) newErrors.authorized = 'Are you authorized?';
        }

        if (currentStep === 2) {
            const req = ['targetCustomer', 'serviceArea'];
            req.forEach(field => {
                const val = data[field as keyof FormData];
                if (!val || (typeof val === 'string' && val.trim() === '')) {
                    newErrors[field] = 'Required';
                }
            });

            if (!data.offerings || data.offerings.length === 0) newErrors.offerings = 'Select at least one';

            if (data.serviceArea && data.serviceArea.startsWith('City-based')) {
                const cities = data.serviceArea.replace('City-based:', '').trim();
                if (!cities) {
                    newErrors.serviceArea = 'Please add at least one city';
                }
            }
        }

        if (currentStep === 3) {
            if (!data.requirementType) newErrors.requirementType = 'Required';

            if (data.requirementType === 'One-time') {
                const req = ['summary', 'timeline'];
                req.forEach(field => {
                    if (!data[field as keyof FormData]) newErrors[field] = 'Required';
                });
                if (!data.oneTimeNeed || data.oneTimeNeed.length === 0) newErrors.oneTimeNeed = 'Required';
            } else if (data.requirementType === 'Recurring') {
                const req = ['frequency', 'budgetRange', 'vendorLocationPref'];
                req.forEach(field => {
                    if (!data[field as keyof FormData]) newErrors[field] = 'Required';
                });
                if (!data.recurringNeed || data.recurringNeed.length === 0) newErrors.recurringNeed = 'Required';
            } else if (data.requirementType === 'Both') {
                if (!data.budgetRange || data.budgetRange.trim() === '') newErrors.budgetRange = 'Required';
                if (data.oneTimeNeed && data.oneTimeNeed.length > 0 && !data.timeline) newErrors.timeline = 'Required';
                if (data.recurringNeed && data.recurringNeed.length > 0 && !data.frequency) newErrors.frequency = 'Required';
            }
            if (!data.matchConsent) newErrors.matchConsent = 'Required';
        }

        if (currentStep === 4) {
            if (!data.whoHandles || data.whoHandles.trim() === '') newErrors.whoHandles = 'Required';

            if (data.requirementType !== 'Recurring') {
                if (!data.vendorLocationPref || data.vendorLocationPref.trim() === '') newErrors.vendorLocationPref = 'Required';
            }

            if (data.whoHandles && data.whoHandles.startsWith('My team') && (!data.teamDetails || data.teamDetails.trim() === '')) {
                newErrors.teamDetails = "Please provide team details";
            }
        }

        if (currentStep === 6) {
            if (!data.consentShare) newErrors.consentShare = 'Required';
            if (!data.consentVerify) newErrors.consentVerify = 'Required';
            if (!data.consentProfessional) newErrors.consentProfessional = 'Required';
            if (!data.confirmCorrect) newErrors.confirmCorrect = 'Required';
        }

        if (currentStep === 7 && turnstileEnabled) {
            if (!data.turnstileToken) {
                // We don't necessarily show an error here as we disable the button, but good to have logic
                isValid = false;
            }
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            isValid = false;
            // Scroll to first error
            const firstErrorId = Object.keys(newErrors)[0];
            const el = document.getElementById(firstErrorId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return isValid;
    };

    const handleNext = () => {
        if (validateStep(step)) {
            setStep(prev => prev + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleBack = () => {
        setStep(prev => prev - 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmit = async () => {
        if (!validateStep(step)) return;

        setIsSubmitting(true);
        try {
            const res = await submitSalesForm(data);
            if (res.success) {
                setIsSubmitted(true);
                localStorage.removeItem('sales_form_draft');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                alert('Submission failed. Please try again.');
            }
        } catch (e) {
            console.error(e);
            alert('An error occurred.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!mounted) {
        return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">Loading form...</div>;
    }

    if (isSubmitted) {
        return <SuccessView />;
    }

    // Refactored StepContent usage
    return (
        <section className="bg-slate-950 min-h-screen text-white relative overflow-hidden font-sans selection:bg-[var(--matte-blue)]/30">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#1e293b_0%,transparent_40%)] opacity-40"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#1e3a8a_0%,transparent_30%)] opacity-20"></div>
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.07) 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            </div>

            <div className="relative z-10 flex flex-col md:flex-row max-w-7xl mx-auto min-h-screen">

                {/* Desktop Sidebar */}
                <aside className="hidden md:flex w-80 lg:w-96 flex-col sticky top-0 h-screen p-8 border-r border-slate-800/50 bg-slate-950/50 backdrop-blur-sm">
                    <div className="mb-12">
                        <div className="flex gap-1.5 mb-6">
                            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                        </div>
                        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                            <EditableText
                                value={sidebarTitle || "ShivAstra"}
                                onChange={(val) => onUpdate?.('sidebarTitle', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h1>
                        <p className="text-sm text-slate-500 mt-2">
                            <EditableText
                                value={sidebarSubtitle || "Sales Matching System"}
                                onChange={(val) => onUpdate?.('sidebarSubtitle', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </p>
                    </div>

                    <div className="space-y-1 flex-1 overflow-y-auto pr-2 no-scrollbar">
                        <StepperItem step={1} current={step} title="Business Basics" />
                        <StepperItem step={2} current={step} title="Offerings" />
                        <StepperItem step={3} current={step} title="Requirements" />
                        <StepperItem step={4} current={step} title="Preferences" />
                        <StepperItem step={5} current={step} title="Content Support" />
                        <StepperItem step={6} current={step} title="Verification" />
                        <StepperItem step={7} current={step} title="Review" />
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-600">
                        <EditableText
                            value={footerText || "© 2026–27 ShivAstra"}
                            onChange={(val) => onUpdate?.('footerText', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </div>
                </aside>

                {/* Mobile Header */}
                <div className="md:hidden sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800 p-4">
                    <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-sm">Step {step} of 7</span>
                        <span className="text-xs text-slate-500">{Math.round((step / 7) * 100)}%</span>
                    </div>
                    <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-[var(--matte-blue)] transition-all duration-300" style={{ width: `${(step / 7) * 100}%` }} />
                    </div>
                </div>

                {/* Main Content */}
                <main className="flex-1 w-full max-w-3xl mx-auto p-4 md:p-12 lg:p-16 flex flex-col justify-center relative">
                    <StepContent
                        step={step}
                        data={data}
                        errors={errors}
                        updateData={updateData}
                        toggleArrayItem={toggleArrayItem}
                        setStep={setStep}
                        turnstileEnabled={turnstileEnabled}
                        turnstileSiteKey={turnstileSiteKey}
                    />

                    {/* Desktop Side Action Buttons (Inside Main for context) */}
                    <div className="hidden md:flex sticky bottom-0 w-full p-4 border-t border-slate-800/50 bg-slate-950/80 backdrop-blur-md z-40 justify-end gap-4 rounded-b-2xl mt-8">
                        {step > 1 && (
                            <button
                                onClick={handleBack}
                                className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-all shadow-xl"
                            >
                                Back
                            </button>
                        )}
                        <button
                            onClick={step === 7 ? handleSubmit : handleNext}
                            disabled={isSubmitting || (step === 7 && turnstileEnabled && !data.turnstileToken)}
                            className={`px-8 py-3 rounded-xl font-bold text-white shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 ${step === 7 ? 'bg-[var(--matte-green)] hover:bg-[var(--matte-green-hover)]' : 'bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)]'
                                }`}
                        >
                            {isSubmitting ? 'Processing...' : (step === 7 ? 'Submit Application' : 'Continue')}
                            {!isSubmitting && step !== 7 && <ChevronRight className="w-4 h-4" />}
                        </button>
                    </div>
                </main>

                {/* Mobile Bottom Bar (Floating Pill) */}
                <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
                    <div className="bg-slate-950/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl p-2 flex gap-3">
                        {step > 1 && (
                            <button onClick={handleBack} className="p-3 rounded-xl border border-slate-800 text-slate-400 hover:text-white transition-colors bg-slate-900/50">
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                        )}
                        <button
                            onClick={step === 7 ? handleSubmit : handleNext}
                            disabled={isSubmitting || (step === 7 && turnstileEnabled && !data.turnstileToken)}
                            className={`flex-1 py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all ${step === 7
                                ? 'bg-[var(--matte-green)] text-white'
                                : 'bg-[var(--matte-blue)] text-white'
                                }`}
                        >
                            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (step === 7 ? 'Submit' : 'Next')}
                            {!isSubmitting && step !== 7 && <ArrowRight className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

// --- Extracted StepContent ---

interface StepContentProps {
    step: number;
    data: FormData;
    errors: Record<string, string>;
    updateData: (field: keyof FormData, value: any) => void;
    toggleArrayItem: (field: 'offerings' | 'requirements' | 'oneTimeNeed' | 'recurringNeed' | 'contentPlatforms', item: string) => void;
    setStep: (step: number) => void;
    turnstileEnabled?: boolean;
    turnstileSiteKey?: string;
}

function StepContent({ step, data, errors, updateData, toggleArrayItem, setStep, turnstileEnabled, turnstileSiteKey }: StepContentProps) {
    return (
        <div className="space-y-8 pb-32 md:pb-0">
            {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <StepHeader title="Business Basics" subtitle="Tell us who you are." />
                    <Field label="Business Name*" id="businessName" error={errors.businessName}>
                        <Input value={data.businessName} onChange={e => updateData('businessName', e.target.value)} placeholder="e.g. Acme Industries" />
                    </Field>
                    <Field label="City*" id="city" error={errors.city}>
                        <Input value={data.city} onChange={e => updateData('city', e.target.value)} placeholder="e.g. New Delhi" />
                    </Field>
                    <Field label="Industry Category*" id="industryCategory" error={errors.industryCategory}>
                        <Select value={data.industryCategory} onChange={e => updateData('industryCategory', e.target.value)}>
                            <option value="">Select Industry</option>
                            {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                        </Select>
                    </Field>
                    <Field label="Your Name*" id="yourName" error={errors.yourName}>
                        <Input value={data.yourName} onChange={e => updateData('yourName', e.target.value)} placeholder="Full Name" />
                    </Field>
                    <Field label="Who is filling this form?*" id="role">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                            {ROLES.map(r => (
                                <RadioCard key={r} label={r} selected={data.role === r} onClick={() => updateData('role', r)} />
                            ))}
                        </div>
                    </Field>
                    {(data.role === 'Team' || data.role === 'Sales') && (
                        <>
                            <Field label="Owner Name*" id="ownerName" error={errors.ownerName} help="Example: Mr. Amit Gupta">
                                <Input value={data.ownerName || ''} onChange={e => updateData('ownerName', e.target.value)} />
                            </Field>
                            <Field label="Owner WhatsApp*" id="ownerWhatsApp" error={errors.ownerWhatsApp} help="Owner’s direct number for match confirmation">
                                <Input type="tel" value={data.ownerWhatsApp || ''} onChange={e => updateData('ownerWhatsApp', e.target.value)} placeholder="+91..." />
                            </Field>
                        </>
                    )}
                    <Field label="WhatsApp Number*" id="whatsappNumber" error={errors.whatsappNumber}>
                        <Input type="tel" value={data.whatsappNumber} onChange={e => updateData('whatsappNumber', e.target.value)} placeholder="+91..." />
                    </Field>
                    <Field label="Email (Recommended)" id="email">
                        <Input type="email" value={data.email} onChange={e => updateData('email', e.target.value)} placeholder="name@company.com" />
                    </Field>
                    <Field label="Best Time to Contact*" id="bestTime">
                        <div className="grid grid-cols-2 gap-2">
                            {TIME_PRESETS.map(t => (
                                <RadioCard key={t} label={t} selected={data.bestTime === t} onClick={() => updateData('bestTime', t)} />
                            ))}
                            {/* Custom Time Option */}
                            <RadioCard
                                label="Custom"
                                selected={!TIME_PRESETS.includes(data.bestTime) && data.bestTime !== ''}
                                onClick={() => updateData('bestTime', 'Custom')}
                            />
                        </div>
                        {/* Show Input if Custom is selected */}
                        {(!TIME_PRESETS.includes(data.bestTime) && data.bestTime !== '') && (
                            <div className="mt-3 animate-in fade-in slide-in-from-top-2">
                                <Input
                                    type="text" // using text to allow flexibility or "time"
                                    value={data.bestTime === 'Custom' ? '' : data.bestTime}
                                    onChange={e => updateData('bestTime', e.target.value)}
                                    placeholder="e.g. 11:00 AM or After 6 PM"
                                    autoFocus
                                />
                            </div>
                        )}
                    </Field>
                    <div className="pt-2">
                        <Checkbox
                            label="I confirm I’m authorized to submit this form for this business.*"
                            checked={data.authorized}
                            onChange={c => updateData('authorized', c)}
                            error={errors.authorized}
                            id="authorized"
                        />
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <StepHeader title="What You Offer" subtitle="Help us match you correctly." />
                    <Field label="What do you provide? (Services/Products)*" id="offerings" error={errors.offerings} help="Type and press Enter to add">
                        <TagInput
                            tags={data.offerings}
                            onAdd={(tag: any) => updateData('offerings', [...data.offerings, tag])}
                            onRemove={(tag: any) => toggleArrayItem('offerings', tag)}
                            placeholder="Add offering..."
                        />
                    </Field>
                    <Field label="Target Customer Type*" id="targetCustomer">
                        <div className="grid grid-cols-3 gap-2">
                            {['B2B', 'B2C', 'Both'].map(t => (
                                <RadioCard key={t} label={t} selected={data.targetCustomer === t} onClick={() => updateData('targetCustomer', t)} />
                            ))}
                        </div>
                    </Field>
                    <Field label="Service Area*" id="serviceArea">
                        <div className="grid grid-cols-3 gap-2">
                            <RadioCard label="Local" selected={data.serviceArea === 'Local'} onClick={() => updateData('serviceArea', 'Local')} />
                            <RadioCard label="Pan India" selected={data.serviceArea === 'Pan India'} onClick={() => updateData('serviceArea', 'Pan India')} />
                            <RadioCard label="City-based" selected={data.serviceArea.startsWith('City-based')} onClick={() => updateData('serviceArea', 'City-based:')} />
                        </div>

                        {/* City Tags Input */}
                        {data.serviceArea.startsWith('City-based') && (
                            <div className="mt-3 animate-in fade-in slide-in-from-top-2">
                                <label className="text-xs text-slate-400 mb-1.5 block">Add Cities (Type & Enter)</label>
                                <TagInput
                                    tags={data.serviceArea.replace('City-based:', '').split(',').map(s => s.trim()).filter(Boolean)}
                                    onAdd={(tag: string) => {
                                        const currentCities = data.serviceArea.replace('City-based:', '').split(',').map(s => s.trim()).filter(Boolean);
                                        const newCities = [...currentCities, tag];
                                        updateData('serviceArea', `City-based: ${newCities.join(', ')}`);
                                    }}
                                    onRemove={(tag: string) => {
                                        const currentCities = data.serviceArea.replace('City-based:', '').split(',').map(s => s.trim()).filter(Boolean);
                                        const newCities = currentCities.filter(c => c !== tag);
                                        updateData('serviceArea', `City-based: ${newCities.join(', ')}`);
                                    }}
                                    placeholder="e.g. Delhi, Gurgaon, Mumbai"
                                    color="blue"
                                />
                            </div>
                        )}
                    </Field>
                </div>
            )}

            {step === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="bg-blue-900/20 border border-blue-800/50 p-4 rounded-xl mb-6">
                        <p className="text-blue-200 text-sm font-medium">✨ This section is about what YOU are looking to buy or source — not what you sell.</p>
                    </div>
                    <StepHeader title="Sourcing Requirements" subtitle="Tell us what you want to BUY." />
                    <Field label="Requirement Type*" id="requirementType">
                        <div className="grid grid-cols-3 gap-2">
                            {['One-time', 'Recurring', 'Both'].map(t => (
                                <RadioCard key={t} label={t} selected={data.requirementType === t} onClick={() => updateData('requirementType', t)} />
                            ))}
                        </div>
                    </Field>

                    {data.requirementType === 'One-time' && (
                        <>
                            <Field label="What do you need now?*" id="oneTimeNeed" error={errors.oneTimeNeed}>
                                <TagInput
                                    tags={data.oneTimeNeed || []}
                                    onAdd={(tag: any) => updateData('oneTimeNeed', [...(data.oneTimeNeed || []), tag])}
                                    onRemove={(tag: any) => toggleArrayItem('oneTimeNeed', tag)}
                                    placeholder="Type requirement..."
                                    color="purple"
                                />
                            </Field>
                            <Field label="Short requirement summary (1-2 lines)*" id="summary" error={errors.summary}>
                                <textarea
                                    value={data.summary || ''}
                                    onChange={e => updateData('summary', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 h-28 focus:border-[var(--matte-blue)] focus:ring-1 focus:ring-[var(--matte-blue)]/50 outline-none resize-none transition-all placeholder:text-slate-600 font-medium"
                                    placeholder="e.g. Need 500 units of corrugated boxes per month."
                                />
                            </Field>
                            <Field label="Timeline*" id="timeline" error={errors.timeline}>
                                <div className="grid grid-cols-3 gap-2">
                                    {['Immediate', 'This month', 'Later'].map(t => (
                                        <RadioCard key={t} label={t} selected={data.timeline === t} onClick={() => updateData('timeline', t)} />
                                    ))}
                                </div>
                            </Field>
                            <Field label="Budget Range (Optional)" id="budgetRange">
                                <Input value={data.budgetRange || ''} onChange={e => updateData('budgetRange', e.target.value)} placeholder="e.g. 50k - 1L" />
                            </Field>
                            <Field label="Quantity (Optional)" id="quantity">
                                <Input value={data.quantity || ''} onChange={e => updateData('quantity', e.target.value)} placeholder="e.g. 100 units" />
                            </Field>
                        </>
                    )}

                    {data.requirementType === 'Recurring' && (
                        <>
                            <Field label="What do you regularly purchase?*" id="recurringNeed" error={errors.recurringNeed}>
                                <TagInput
                                    tags={data.recurringNeed || []}
                                    onAdd={(tag: any) => updateData('recurringNeed', [...(data.recurringNeed || []), tag])}
                                    onRemove={(tag: any) => toggleArrayItem('recurringNeed', tag)}
                                    placeholder="Type requirement..."
                                    color="emerald"
                                />
                            </Field>
                            <Field label="Frequency*" id="frequency" error={errors.frequency}>
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                                    {['Monthly', 'Quarterly', 'Yearly', 'On-demand'].map(t => (
                                        <RadioCard key={t} label={t} selected={data.frequency === t} onClick={() => updateData('frequency', t)} />
                                    ))}
                                </div>
                            </Field>
                            <Field label="Budget Range*" id="budgetRange" error={errors.budgetRange}>
                                <div className="grid grid-cols-3 gap-2">
                                    {['Low', 'Medium', 'High'].map(t => (
                                        <RadioCard key={t} label={t} selected={data.budgetRange === t} onClick={() => updateData('budgetRange', t)} />
                                    ))}
                                </div>
                            </Field>
                            <Field label="Vendor location preference*" id="vendorLocationPref" error={errors.vendorLocationPref} help="Preferred location for recurring vendors">
                                <div className="grid grid-cols-3 gap-2">
                                    {['Same city', 'Any city', 'Pan India'].map(t => (
                                        <RadioCard key={t} label={t} selected={data.vendorLocationPref === t} onClick={() => updateData('vendorLocationPref', t)} />
                                    ))}
                                </div>
                            </Field>
                        </>
                    )}

                    {data.requirementType === 'Both' && (
                        <>
                            <Field label="One-time need (Optional)" id="oneTimeNeed">
                                <TagInput
                                    tags={data.oneTimeNeed || []}
                                    onAdd={(tag: any) => updateData('oneTimeNeed', [...(data.oneTimeNeed || []), tag])}
                                    onRemove={(tag: any) => toggleArrayItem('oneTimeNeed', tag)}
                                    placeholder="What do you need once?"
                                    color="purple"
                                />
                            </Field>
                            <Field label="Recurring need (Optional)" id="recurringNeed">
                                <TagInput
                                    tags={data.recurringNeed || []}
                                    onAdd={(tag: any) => updateData('recurringNeed', [...(data.recurringNeed || []), tag])}
                                    onRemove={(tag: any) => toggleArrayItem('recurringNeed', tag)}
                                    placeholder="What do you need regularly?"
                                    color="emerald"
                                />
                            </Field>
                            {(data.oneTimeNeed && data.oneTimeNeed.length > 0) && (
                                <Field label="Timeline (One-time)*" id="timeline" error={errors.timeline}>
                                    <div className="grid grid-cols-3 gap-2">
                                        {['Immediate', 'This month', 'Later'].map(t => (
                                            <RadioCard key={t} label={t} selected={data.timeline === t} onClick={() => updateData('timeline', t)} />
                                        ))}
                                    </div>
                                </Field>
                            )}
                            {(data.recurringNeed && data.recurringNeed.length > 0) && (
                                <Field label="Frequency (Recurring)*" id="frequency" error={errors.frequency}>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                                        {['Monthly', 'Quarterly', 'Yearly', 'On-demand'].map(t => (
                                            <RadioCard key={t} label={t} selected={data.frequency === t} onClick={() => updateData('frequency', t)} />
                                        ))}
                                    </div>
                                </Field>
                            )}
                            <Field label="Budget Range (Overall)*" id="budgetRange" error={errors.budgetRange}>
                                <div className="grid grid-cols-3 gap-2">
                                    {['Low', 'Medium', 'High'].map(t => (
                                        <RadioCard key={t} label={t} selected={data.budgetRange === t} onClick={() => updateData('budgetRange', t)} />
                                    ))}
                                </div>
                            </Field>
                        </>
                    )}

                    <div className="pt-2">
                        <Checkbox
                            label="I agree my details may be shared only for matching purposes.*"
                            checked={data.matchConsent}
                            onChange={c => updateData('matchConsent', c)}
                            error={errors.matchConsent}
                            id="matchConsent"
                        />
                    </div>
                </div>
            )}

            {step === 4 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <StepHeader title="Match Preferences" subtitle="How should we connect?" />

                    {/* Only show Vendor Location here if NOT Recurring */}
                    {data.requirementType !== 'Recurring' && (
                        <Field label="Vendor location preference*" id="vendorLocationPref">
                            <div className="grid grid-cols-3 gap-2">
                                {['Same city', 'Any city', 'Pan India'].map(t => (
                                    <RadioCard key={t} label={t} selected={data.vendorLocationPref === t} onClick={() => updateData('vendorLocationPref', t)} />
                                ))}
                            </div>
                        </Field>
                    )}

                    <Field label="Who should receive the match?*" id="whoHandles">
                        <div className="space-y-2">
                            {['I will handle it', 'My team will handle it'].map(t => (
                                <div key={t}
                                    onClick={() => updateData('whoHandles', t)}
                                    className={`p-4 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${data.whoHandles === t ? 'bg-[var(--matte-blue)]/20 border-[var(--matte-blue)] text-white shadow-lg shadow-[var(--matte-blue)]/10' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'}`}
                                >
                                    <span className="font-medium">{t}</span>
                                    {data.whoHandles === t && <Check className="w-5 h-5 text-[var(--matte-blue)]" />}
                                </div>
                            ))}
                        </div>
                    </Field>

                    {data.whoHandles === 'My team will handle it' && (
                        <Field label="Team Details (Name + Phone)*" id="teamDetails" error={errors.teamDetails}>
                            <Input value={data.teamDetails || ''} onChange={e => updateData('teamDetails', e.target.value)} placeholder="e.g. Rahul - 9876543210" />
                        </Field>
                    )}
                </div>
            )}

            {step === 5 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <StepHeader title="Bonus: Content Support" subtitle="Do you need help with digital content?" />
                    <Field label="Do you want content support?" id="contentSupport">
                        <div className="grid grid-cols-3 gap-2">
                            {['Yes', 'Maybe later', 'No'].map(t => (
                                <RadioCard key={t} label={t} selected={data.contentSupport === t} onClick={() => updateData('contentSupport', t)} />
                            ))}
                        </div>
                    </Field>

                    {(data.contentSupport === 'Yes' || data.contentSupport === 'Maybe later') && (
                        <div className="space-y-6 pt-6 border-t border-slate-800/50">
                            <p className="text-sm text-[var(--matte-blue)] font-semibold uppercase tracking-wide">Quick Content Check</p>
                            <Field label="Platforms you want to focus on:" id="contentPlatforms">
                                <TagInput
                                    tags={data.contentPlatforms || []}
                                    onAdd={(tag: any) => toggleArrayItem('contentPlatforms', tag)}
                                    onRemove={(tag: any) => toggleArrayItem('contentPlatforms', tag)}
                                    mode="select"
                                    options={['Instagram', 'YouTube', 'LinkedIn', 'Facebook', 'WhatsApp']}
                                />
                            </Field>
                            <Field label="Current Status" id="contentStatus">
                                <Select value={data.contentStatus || ''} onChange={e => updateData('contentStatus', e.target.value)}>
                                    <option value="">Select Status</option>
                                    {['Posting regularly', 'Inconsistent', 'Not started'].map(i => <option key={i} value={i}>{i}</option>)}
                                </Select>
                            </Field>
                            <Field label="Biggest Blocker" id="contentBlocker">
                                <Select value={data.contentBlocker || ''} onChange={e => updateData('contentBlocker', e.target.value)}>
                                    <option value="">Select Blocker</option>
                                    {['No time', 'No ideas', 'Editing', 'Consistency', 'Don’t know what works'].map(i => <option key={i} value={i}>{i}</option>)}
                                </Select>
                            </Field>
                        </div>
                    )}
                </div>
            )}

            {step === 6 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <StepHeader title="Consent & Verification" subtitle="Please confirm before submitting." />
                    <div className="space-y-4 bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
                        <Checkbox label="I allow ShivAstra to share my details only for matching." checked={data.consentShare} onChange={c => updateData('consentShare', c)} error={errors.consentShare} />
                        <Checkbox label="I understand this request will be manually verified and may take 3–7 business days." checked={data.consentVerify} onChange={c => updateData('consentVerify', c)} error={errors.consentVerify} />
                        <Checkbox label="I agree to keep communication professional and relevant. No spam outreach." checked={data.consentProfessional} onChange={c => updateData('consentProfessional', c)} error={errors.consentProfessional} />
                        <Checkbox label="I confirm the details provided are correct to my knowledge." checked={data.confirmCorrect} onChange={c => updateData('confirmCorrect', c)} error={errors.confirmCorrect} />
                    </div>
                </div>
            )}

            {step === 7 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <StepHeader title="Review & Submit" subtitle="Please confirm your details before sending." />

                    <div className="space-y-4">
                        <ReviewCard title="Basics" onEdit={() => setStep(1)}>
                            <ReviewRow label="Name" value={data.yourName} />
                            <ReviewRow label="Business" value={data.businessName} />
                            <ReviewRow label="Role" value={data.role} />
                            <ReviewRow label="Contact" value={data.whatsappNumber} />
                        </ReviewCard>

                        <ReviewCard title="Offerings" onEdit={() => setStep(2)}>
                            <ReviewRow label="Provides" value={data.offerings.join(', ')} />
                            <ReviewRow label="Target" value={data.targetCustomer} />
                            <ReviewRow label="Area" value={data.serviceArea} />
                        </ReviewCard>

                        <ReviewCard title="Requirements" onEdit={() => setStep(3)}>
                            <ReviewRow label="Type" value={data.requirementType} />
                            {(data.oneTimeNeed || []).length > 0 && <ReviewRow label="One-Time" value={data.oneTimeNeed!.join(', ')} />}
                            {(data.recurringNeed || []).length > 0 && <ReviewRow label="Recurring" value={data.recurringNeed!.join(', ')} />}
                            <ReviewRow label="Timeline" value={data.timeline || data.frequency || '-'} />
                        </ReviewCard>
                    </div>

                    {/* Turnstile Integration */}
                    {turnstileEnabled && turnstileSiteKey && (
                        <div className="flex justify-center py-4">
                            <Turnstile
                                sitekey={turnstileSiteKey}
                                onVerify={(token) => updateData('turnstileToken', token)}
                                theme="dark"
                            />
                        </div>
                    )}

                    <p className="text-center text-xs text-slate-500 pt-4">
                        By submitting, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            )}
        </div>
    );
};

// --- Success View ---

function SuccessView() {
    return (
        <section className="bg-slate-950 min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--matte-blue)]/10 rounded-full blur-3xl"></div>
            </div>
            <div className="max-w-md w-full bg-slate-900/80 backdrop-blur border border-slate-800 p-10 rounded-3xl shadow-2xl relative z-10 text-center animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-[var(--matte-green)]/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-[var(--matte-green)]/30">
                    <Check className="w-10 h-10 text-[var(--matte-green)]" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Received!</h2>
                <p className="text-lg text-[var(--matte-blue)] font-medium mb-8">Verification in progress</p>

                <div className="text-slate-400 space-y-3 text-sm mb-10 bg-slate-950/50 p-6 rounded-2xl border border-slate-800/50">
                    <p>Thanks! Your request is under manual review to ensure quality matching.</p>
                    <p>Expect an update within 3–7 business days.</p>
                </div>

                <div className="space-y-4">
                    <a
                        href="https://wa.me/910000000000"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full py-4 bg-[var(--matte-green)] hover:bg-[var(--matte-green-hover)] text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-[var(--matte-green)]/20"
                    >
                        WhatsApp Us
                    </a>
                    <Link
                        href="/services/lead-to-meet-system"
                        className="block text-slate-500 hover:text-white text-sm py-2 transition-colors"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </section>
    )
}


// --- New UI Components ---

function StepHeader({ title, subtitle }: { title: string, subtitle: string }) {
    return (
        <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">{title}</h2>
            <p className="text-slate-400 text-lg">{subtitle}</p>
        </div>
    )
}

function StepperItem({ step, current, title }: { step: number, current: number, title: string }) {
    const isActive = step === current;
    const isDone = step < current;
    const isLocked = step > current;

    return (
        <div className={`flex items-center gap-4 py-3 px-4 rounded-xl transition-all ${isActive ? 'bg-[var(--matte-blue)]/10 border border-[var(--matte-blue)]/30' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border transition-all ${isActive ? 'bg-[var(--matte-blue)] border-[var(--matte-blue)] text-white shadow-lg shadow-[var(--matte-blue)]/20' :
                isDone ? 'bg-[var(--matte-green)]/20 border-[var(--matte-green)]/50 text-[var(--matte-green)]' :
                    'bg-slate-900 border-slate-700 text-slate-500'
                }`}>
                {isDone ? <Check className="w-4 h-4" /> : step}
            </div>
            <div className="flex-1">
                <span className={`block font-medium ${isActive ? 'text-white' : isDone ? 'text-slate-300' : 'text-slate-600'}`}>
                    {title}
                </span>
            </div>
            {isLocked && <Lock className="w-3 h-3 text-slate-700" />}
        </div>
    )
}

function Field({ label, id, children, error, help }: { label: string, id: string, children: React.ReactNode, error?: string, help?: string }) {
    return (
        <div id={id} className="group">
            <div className="flex justify-between items-baseline mb-2">
                <label htmlFor={id} className="text-sm font-semibold text-slate-300 uppercase tracking-wide group-focus-within:text-[var(--matte-blue)] transition-colors">
                    {label}
                </label>
                {help && <span className="text-xs text-slate-500 font-medium hidden md:inline-block">{help}</span>}
            </div>
            {children}
            {help && <p className="text-xs text-slate-500 mt-1.5 md:hidden">{help}</p>}
            {error && <p className="text-red-400 text-sm mt-1.5 flex items-center gap-1"><span className="w-1 h-4 bg-red-500 rounded-full inline-block mr-1"></span>{error}</p>}
        </div>
    );
}

function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            className={`w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white placeholder:text-slate-600 focus:border-[var(--matte-blue)] focus:ring-1 focus:ring-[var(--matte-blue)]/50 outline-none transition-all font-medium ${className}`}
            {...props}
        />
    )
}

function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
    return (
        <div className="relative">
            <select
                className={`w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white appearance-none focus:border-[var(--matte-blue)] focus:ring-1 focus:ring-[var(--matte-blue)]/50 outline-none transition-all font-medium pr-10 ${className}`}
                {...props}
            >
                {children}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <ChevronRight className="w-5 h-5 rotate-90" />
            </div>
        </div>
    )
}

function RadioCard({ label, selected, onClick }: { label: string, selected: boolean, onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`p-4 rounded-xl border text-center cursor-pointer transition-all text-sm font-semibold relative overflow-hidden group ${selected
                ? 'bg-[var(--matte-blue)] border-[var(--matte-blue)] text-white shadow-lg shadow-[var(--matte-blue)]/20'
                : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-600 hover:bg-slate-900'
                }`}
        >
            <span className="relative z-10">{label}</span>
            {selected && <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />}
        </button>
    );
}

function Checkbox({ label, checked, onChange, error, id }: { label: string, checked: boolean, onChange: (c: boolean) => void, error?: string, id?: string }) {
    return (
        <div id={id}>
            <label className="flex items-start gap-4 cursor-pointer group p-3 rounded-xl hover:bg-slate-900/50 transition-colors -ml-3">
                <div className={`shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center mt-0.5 transition-all shadow-sm ${checked ? 'bg-[var(--matte-blue)] border-[var(--matte-blue)] shadow-[var(--matte-blue)]/20' : 'border-slate-700 bg-slate-900 group-hover:border-slate-500'
                    }`}>
                    {checked && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                </div>
                <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} className="hidden" />
                <span className={`text-sm leading-relaxed transition-colors ${checked ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>{label}</span>
            </label>
            {error && <p className="text-red-400 text-xs mt-1 ml-11">{error}</p>}
        </div>
    );
}

function TagInput({ tags, onAdd, onRemove, placeholder, color = 'blue', mode = 'input', options = [] }: any) {
    const [input, setInput] = useState('');
    const colors: any = {
        blue: 'bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] border-[var(--matte-blue)]/30 hover:border-[var(--matte-blue)]/50',
        purple: 'bg-[var(--matte-purple)]/10 text-[var(--matte-purple)] border-[var(--matte-purple)]/30 hover:border-[var(--matte-purple)]/50',
        emerald: 'bg-[var(--matte-green)]/10 text-[var(--matte-green)] border-[var(--matte-green)]/30 hover:border-[var(--matte-green)]/50'
    };

    const activeColor = colors[color] || colors.blue;

    return (
        <div className="space-y-3">
            {mode === 'input' ? (
                <div className="relative">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                const val = e.currentTarget.value.trim();
                                if (val) {
                                    if (!tags.includes(val)) onAdd(val);
                                    setInput('');
                                }
                            }
                        }}
                        placeholder={placeholder}
                        className="pr-12"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs text-slate-500 font-medium">ENTER</div>
                </div>
            ) : (
                <div className="flex flex-wrap gap-2">
                    {options.map((opt: string) => (
                        <button
                            key={opt}
                            type="button"
                            onClick={() => tags.includes(opt) ? onRemove(opt) : onAdd(opt)}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${tags.includes(opt)
                                ? 'bg-[var(--matte-blue)] text-white border-[var(--matte-blue)]'
                                : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                                }`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            )}

            {tags.length > 0 && mode === 'input' && (
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag: string) => (
                        <span key={tag} className={`px-3 py-1.5 rounded-lg text-sm border flex items-center gap-2 animate-in zoom-in-90 ${activeColor}`}>
                            {tag}
                            <button type="button" onClick={() => onRemove(tag)} className="hover:text-white transition-colors opacity-60 hover:opacity-100">
                                <span className="sr-only">Remove</span>
                                ×
                            </button>
                        </span>
                    ))}
                </div>
            )}
        </div>
    )
}

function ReviewCard({ title, children, onEdit }: { title: string, children: React.ReactNode, onEdit: () => void }) {
    return (
        <div className="bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-slate-800 bg-slate-900/80">
                <h3 className="font-bold text-slate-200">{title}</h3>
                <button onClick={onEdit} className="text-xs font-bold text-[var(--matte-blue)] hover:text-blue-300 uppercase tracking-wide">Edit</button>
            </div>
            <div className="p-4 space-y-3">
                {children}
            </div>
        </div>
    )
}

function ReviewRow({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex justify-between items-start gap-4">
            <span className="text-slate-500 text-sm shrink-0">{label}</span>
            <span className="text-slate-200 text-sm font-medium text-right break-words">{value || '-'}</span>
        </div>
    );
}

