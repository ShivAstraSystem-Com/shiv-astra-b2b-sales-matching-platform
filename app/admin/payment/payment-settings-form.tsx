'use client'

import { useState, useActionState } from "react"
import { useFormStatus } from "react-dom"
import { updatePaymentSettings } from "@/app/actions/payment-actions"
import { Loader2, Save, ScanLine, Building, CreditCard, ExternalLink, Activity } from "lucide-react"

// Types matching the simplified helper in actions, but assuming full prisma type eventually
interface PaymentSettings {
    upiEnabled: boolean
    upiDeepLink: string | null
    upiQrValue: string | null
    upiLabel: string | null

    bankEnabled: boolean
    bankAccountName: string | null
    bankAccountNo: string | null
    bankIFSC: string | null
    bankBankName: string | null
    bankBranch: string | null
    bankAccountType: string | null
    bankDetailsText: string | null
    bankQrValue: string | null

    manualGatewayEnabled: boolean
    manualGatewayLabel: string | null
    manualGatewayUrl: string | null
    manualGatewayQrValue: string | null

    razorpayEnabled: boolean
    cashfreeEnabled: boolean
    stripeEnabled: boolean
    phonepeEnabled: boolean
    defaultCurrency: string
}

export function PaymentSettingsForm({ initialSettings }: { initialSettings: any }) {
    const [state, dispatch] = useActionState(updatePaymentSettings, { success: false })
    const [activeTab, setActiveTab] = useState<'upi' | 'bank' | 'gateway'>('upi')
    const [activeGatewayState, setActiveGatewayState] = useState<string>((initialSettings.activeGateway || 'NONE').toUpperCase())

    return (
        <form action={dispatch} className="space-y-6 text-slate-900">
            {state?.error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                    {state.error}
                </div>
            )}
            {state?.success && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-lg text-sm flex items-center gap-2">
                    <Activity size={16} /> Settings saved successfully!
                </div>
            )}
            <div className="flex items-center gap-2 mb-6 border-b border-slate-200">
                <button
                    type="button"
                    onClick={() => setActiveTab('upi')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'upi' ? 'border-[var(--matte-blue)] text-[var(--matte-blue)]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    <ScanLine size={16} /> UPI
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('bank')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'bank' ? 'border-[var(--matte-blue)] text-[var(--matte-blue)]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    <Building size={16} /> Bank Transfer
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('gateway')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'gateway' ? 'border-[var(--matte-blue)] text-[var(--matte-blue)]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    <CreditCard size={16} /> Gateways
                </button>
            </div>

            {/* UPI Section */}
            <div className={activeTab === 'upi' ? 'block space-y-6' : 'hidden'}>
                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <div>
                        <h3 className="font-medium text-slate-900">Enable UPI Payments</h3>
                        <p className="text-sm text-slate-500">Show UPI QR code and deep link option to customers.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" name="upiEnabled" className="sr-only peer" defaultChecked={initialSettings.upiEnabled} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none ring-4 ring-transparent peer-focus:ring-[var(--matte-blue)]/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--matte-blue)]"></div>
                    </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700">UPI Label</label>
                        <input type="text" name="upiLabel" defaultValue={initialSettings.upiLabel || "Scan & Pay via UPI"} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-[var(--matte-blue)] focus:border-transparent outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700">UPI ID / Deep Link</label>
                        <input type="text" name="upiDeepLink" defaultValue={initialSettings.upiDeepLink || ""} placeholder="upi://pay?pa=..." className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-[var(--matte-blue)] focus:border-transparent outline-none" />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-sm font-medium mb-1 text-slate-700">QR Value (Optional override)</label>
                        <input type="text" name="upiQrValue" defaultValue={initialSettings.upiQrValue || ""} placeholder="defaults to Deep Link if empty" className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-[var(--matte-blue)] focus:border-transparent outline-none" />
                    </div>
                </div>
            </div>

            {/* Bank Section */}
            <div className={activeTab === 'bank' ? 'block space-y-6' : 'hidden'}>
                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <div>
                        <h3 className="font-medium text-slate-900">Enable Bank Transfer</h3>
                        <p className="text-sm text-slate-500">Display Bank Account details for manual transfer.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" name="bankEnabled" className="sr-only peer" defaultChecked={initialSettings.bankEnabled} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none ring-4 ring-transparent peer-focus:ring-[var(--matte-blue)]/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--matte-blue)]"></div>
                    </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-1 text-slate-700">Account Holder Name</label>
                        <input type="text" name="bankAccountName" defaultValue={initialSettings.bankAccountName || ""} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-[var(--matte-blue)] focus:border-transparent outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700">Account No.</label>
                        <input type="text" name="bankAccountNo" defaultValue={initialSettings.bankAccountNo || ""} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-[var(--matte-blue)] focus:border-transparent outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700">IFSC Code</label>
                        <input type="text" name="bankIFSC" defaultValue={initialSettings.bankIFSC || ""} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-[var(--matte-blue)] focus:border-transparent outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700">Bank Name</label>
                        <input type="text" name="bankBankName" defaultValue={initialSettings.bankBankName || ""} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-[var(--matte-blue)] focus:border-transparent outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700">Branch</label>
                        <input type="text" name="bankBranch" defaultValue={initialSettings.bankBranch || ""} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-[var(--matte-blue)] focus:border-transparent outline-none" />
                    </div>
                </div>
            </div>

            {/* Gateway Section */}
            <div className={activeTab === 'gateway' ? 'block space-y-6 text-sm' : 'hidden'}>

                {/* 2. Integrated Gateways */}
                <h4 className="font-semibold text-base mt-8 mb-4 border-b border-slate-200 pb-2 text-slate-900">Integrated Gateways (Select One Active)</h4>

                {/* Read-only Label for Verification */}
                <div className="mb-4 p-3 bg-slate-100 rounded border border-slate-200 text-sm font-medium text-slate-700">
                    Current Active Gateway: <span className="text-[var(--matte-blue)] font-bold">{activeGatewayState}</span>
                </div>

                <div className="space-y-6 text-slate-900">
                    <input type="hidden" name="activeGateway" value={activeGatewayState} />

                    {/* Razorpay */}
                    <div className={`border rounded-lg p-4 transition-colors ${activeGatewayState === 'RAZORPAY' ? 'border-[var(--matte-blue)] bg-[var(--matte-blue)]/10' : 'border-slate-200 bg-white'}`}>
                        <div className="flex items-start gap-3">
                            <input
                                type="radio"
                                name="gateway_selection"
                                value="RAZORPAY"
                                id="gw_razorpay"
                                checked={activeGatewayState === 'RAZORPAY'}
                                onChange={() => setActiveGatewayState('RAZORPAY')}
                                className="mt-1 w-4 h-4 text-[var(--matte-blue)] border-gray-300 focus:ring-[var(--matte-blue)]"
                            />
                            <div className="w-full">
                                <label htmlFor="gw_razorpay" className="font-bold block cursor-pointer">Razorpay</label>
                                <p className="text-xs text-slate-500 mb-3">Supports INR only.</p>

                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold mb-1 uppercase text-slate-500">Key ID</label>
                                        <input type="text" name="razorpayKey" defaultValue={initialSettings.razorpayKey || ""} placeholder="rzp_live_..." className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold mb-1 uppercase text-slate-500">Key Secret</label>
                                        <input type="password" name="razorpaySecret" defaultValue={initialSettings.razorpaySecret || ""} placeholder="••••••••" className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-sm" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cashfree */}
                    <div className={`border rounded-lg p-4 transition-colors ${activeGatewayState === 'CASHFREE' ? 'border-[var(--matte-blue)] bg-[var(--matte-blue)]/10' : 'border-slate-200 bg-white'}`}>
                        <div className="flex items-start gap-3">
                            <input
                                type="radio"
                                name="gateway_selection"
                                value="CASHFREE"
                                id="gw_cashfree"
                                checked={activeGatewayState === 'CASHFREE'}
                                onChange={() => setActiveGatewayState('CASHFREE')}
                                className="mt-1 w-4 h-4 text-[var(--matte-blue)] border-gray-300 focus:ring-[var(--matte-blue)]"
                            />
                            <div className="w-full">
                                <label htmlFor="gw_cashfree" className="font-bold block cursor-pointer">Cashfree</label>
                                <p className="text-xs text-slate-500 mb-3">Supports INR only.</p>

                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold mb-1 uppercase text-slate-500">App ID</label>
                                        <input type="text" name="cashfreeAppId" defaultValue={initialSettings.cashfreeAppId || ""} placeholder="App ID" className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold mb-1 uppercase text-slate-500">Secret Key</label>
                                        <input type="password" name="cashfreeSecret" defaultValue={initialSettings.cashfreeSecret || ""} placeholder="••••••••" className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-sm" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stripe */}
                    <div className={`border rounded-lg p-4 transition-colors ${activeGatewayState === 'STRIPE' ? 'border-[var(--matte-blue)] bg-[var(--matte-blue)]/10' : 'border-slate-200 bg-white'}`}>
                        <div className="flex items-start gap-3">
                            <input
                                type="radio"
                                name="gateway_selection"
                                value="STRIPE"
                                id="gw_stripe"
                                checked={activeGatewayState === 'STRIPE'}
                                onChange={() => setActiveGatewayState('STRIPE')}
                                className="mt-1 w-4 h-4 text-[var(--matte-blue)] border-gray-300 focus:ring-[var(--matte-blue)]"
                            />
                            <div className="w-full">
                                <label htmlFor="gw_stripe" className="font-bold block cursor-pointer">Stripe</label>
                                <p className="text-xs text-slate-500 mb-3">Supports USD & multi-currency.</p>

                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold mb-1 uppercase text-slate-500">Secret Key</label>
                                        <input type="password" name="stripeSecretKey" defaultValue={initialSettings.stripeSecretKey || ""} placeholder="sk_live_..." className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-sm" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PhonePe */}
                    <div className={`border rounded-lg p-4 transition-colors ${activeGatewayState === 'PHONEPE' ? 'border-[var(--matte-blue)] bg-[var(--matte-blue)]/10' : 'border-slate-200 bg-white'}`}>
                        <div className="flex items-start gap-3">
                            <input
                                type="radio"
                                name="gateway_selection"
                                value="PHONEPE"
                                id="gw_phonepe"
                                checked={activeGatewayState === 'PHONEPE'}
                                onChange={() => setActiveGatewayState('PHONEPE')}
                                className="mt-1 w-4 h-4 text-[var(--matte-blue)] border-gray-300 focus:ring-[var(--matte-blue)]"
                            />
                            <div className="w-full">
                                <label htmlFor="gw_phonepe" className="font-bold block cursor-pointer">PhonePe</label>
                                <p className="text-xs text-slate-500 mb-3">Supports INR only.</p>

                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold mb-1 uppercase text-slate-500">Merchant ID</label>
                                        <input type="text" name="phonepeMerchantId" defaultValue={initialSettings.phonepeMerchantId || ""} placeholder="Merchant ID" className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold mb-1 uppercase text-slate-500">Salt Key</label>
                                        <input type="password" name="phonepeSaltKey" defaultValue={initialSettings.phonepeSaltKey || ""} placeholder="••••••••" className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold mb-1 uppercase text-slate-500">Salt Index</label>
                                        <input type="text" name="phonepeSaltIndex" defaultValue={initialSettings.phonepeSaltIndex || "1"} placeholder="1" className="w-full md:w-1/4 px-3 py-2 border border-slate-300 rounded bg-white text-sm" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* None Option */}
                    <div className="flex items-center gap-3 p-4 border border-slate-200 rounded-lg bg-gray-50">
                        <input
                            type="radio"
                            name="gateway_selection"
                            id="gw_none"
                            checked={activeGatewayState === 'NONE'}
                            onChange={() => setActiveGatewayState('NONE')}
                            className="w-4 h-4 text-gray-600 border-gray-300 focus:ring-gray-500"
                        />
                        <label htmlFor="gw_none" className="text-sm font-medium text-slate-700 cursor-pointer">Disable Integrated Gateways</label>
                    </div>

                    {/* Default Currency */}
                    <div className="mt-4 pt-4 border-t border-slate-200">
                        <label className="block text-sm font-medium mb-1 text-slate-700">Default Currency</label>
                        <select name="defaultCurrency" defaultValue={initialSettings.defaultCurrency || "INR"} className="w-full md:w-1/3 px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-[var(--matte-blue)] outline-none">
                            <option value="INR">INR (Indian Rupee)</option>
                            <option value="USD">USD (US Dollar)</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end">
                <SubmitButton />
            </div>
        </form>
    )
}

function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <button
            type="submit"
            disabled={pending}
            className="px-6 py-2 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white font-medium rounded-lg flex items-center gap-2 disabled:opacity-50 transition-colors"
        >
            {pending ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
            Save Configuration
        </button>
    )
}
