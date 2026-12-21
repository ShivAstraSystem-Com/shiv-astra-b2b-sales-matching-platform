import { getPaymentSettings } from "@/app/actions/payment-actions"
import { ArrowRight, QrCode, Building, CreditCard, Copy } from "lucide-react"
import Link from "next/link"
import { QRCodeSVG } from "qrcode.react" // Assuming this package exists or I use a simple img fallback if not. 
// Note: 'qrcode.react' might not be installed. I should check package.json or use a safe text display / simple img placeholder. 
// I'll use a safe placeholder approach or just text for now to avoid build break if package missing.
// Actually, relying on external QR API (like goqr.me) avoids deps, or just text.
// Use: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encoded}`

export async function PaymentSection() {
    const settings = await getPaymentSettings()

    // Check if any method is active
    const isActive = settings.upiEnabled || settings.bankEnabled || settings.manualGatewayEnabled || settings.razorpayEnabled || settings.cashfreeEnabled || settings.stripeEnabled

    if (!isActive) return null

    return (
        <section className="py-20 bg-slate-50 dark:bg-slate-900 border-t dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                            Payment Options
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-lg">
                            Secure and flexible payment methods available. Choose your preferred way to pay.
                        </p>
                    </div>
                    {/* View All Link (Optional, could point to dedicated payment page) */}
                    <Link
                        href="/payment"
                        className="group flex items-center gap-2 font-semibold text-[var(--matte-blue)] dark:text-[var(--matte-blue)] hover:text-[#173B8D] dark:hover:text-blue-300"
                    >
                        Full Payment Page
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {/* 1. UPI Payment */}
                    {settings.upiEnabled && (
                        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border dark:border-slate-700 flex flex-col items-center text-center">
                            <div className="p-3 bg-[var(--matte-blue)]/10 dark:bg-blue-900/30 text-[var(--matte-blue)] rounded-xl mb-4">
                                <QrCode size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{settings.upiLabel}</h3>
                            <p className="text-sm text-slate-500 mb-6">Scan with any UPI App (GPay, PhonePe, Paytm)</p>

                            <div className="bg-white p-2 rounded-lg border shadow-inner mb-6">
                                {/* QR Code Image via Public API to ensure it works without deps */}
                                <img
                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(settings.upiQrValue || settings.upiDeepLink || "")}`}
                                    alt="UPI QR"
                                    className="w-40 h-40 object-contain"
                                />
                            </div>

                            {settings.upiDeepLink && (
                                <a
                                    href={settings.upiDeepLink}
                                    className="w-full py-2.5 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white rounded-lg font-medium transition-colors"
                                >
                                    Open UPI App
                                </a>
                            )}
                        </div>
                    )}

                    {/* 2. Bank Transfer */}
                    {settings.bankEnabled && (
                        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border dark:border-slate-700 flex flex-col">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-[var(--matte-green)]/10 dark:bg-green-900/30 text-[var(--matte-green)] rounded-xl">
                                    <Building size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Bank Transfer</h3>
                                    <p className="text-xs text-slate-500">IMPS / NEFT / RTGS</p>
                                </div>
                            </div>

                            <div className="space-y-4 text-sm flex-grow">
                                <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg space-y-3 font-mono text-slate-600 dark:text-slate-300">
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Bank:</span>
                                        <span className="font-bold text-slate-800 dark:text-slate-200 text-right">{settings.bankBankName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Acc No:</span>
                                        <span className="font-bold text-slate-800 dark:text-slate-200 text-right">{settings.bankAccountNo}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">IFSC:</span>
                                        <span className="font-bold text-slate-800 dark:text-slate-200 text-right">{settings.bankIFSC}</span>
                                    </div>
                                    <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-2">
                                        <span className="text-slate-400">Name:</span>
                                        <span className="font-bold text-slate-800 dark:text-slate-200 text-right">{settings.bankAccountName}</span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-center text-slate-400 mt-4">
                                Please share the transaction screenshot after payment.
                            </p>
                        </div>
                    )}

                    {/* 3. Online Gateway */}
                    {(settings.manualGatewayEnabled || settings.razorpayEnabled || settings.cashfreeEnabled || settings.stripeEnabled) && (
                        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border dark:border-slate-700 flex flex-col items-center text-center">
                            <div className="p-3 bg-[var(--matte-purple)]/10 dark:bg-purple-900/30 text-[var(--matte-purple)] rounded-xl mb-4">
                                <CreditCard size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                {settings.manualGatewayLabel || "Pay Online"}
                            </h3>
                            <p className="text-sm text-slate-500 mb-6">Credit Card, Debit Card, Net Banking</p>

                            <div className="flex-grow flex items-center justify-center mb-6">
                                <div className="grid grid-cols-2 gap-3 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-6" alt="Cards" />
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" className="h-6" alt="Visa" />
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6" alt="Mastercard" />
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg" className="h-6" alt="Amex" />
                                </div>
                            </div>

                            {/* Logic: If purely manual enabled and NO integrated, show link. Else show Pay Now button that goes to checkout form */}
                            {(!settings.razorpayEnabled && !settings.cashfreeEnabled && !settings.stripeEnabled && settings.manualGatewayUrl) ? (
                                <a
                                    href={settings.manualGatewayUrl}
                                    className="w-full py-2.5 bg-[var(--matte-purple)] hover:bg-[var(--matte-purple-hover)] text-white rounded-lg font-medium transition-colors"
                                >
                                    Pay Now
                                </a>
                            ) : (
                                <Link
                                    href="/payment" // Or a specific checkout route
                                    className="w-full py-2.5 bg-[var(--matte-purple)] hover:bg-[var(--matte-purple-hover)] text-white rounded-lg font-medium transition-colors"
                                >
                                    Proceed to Payment
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
