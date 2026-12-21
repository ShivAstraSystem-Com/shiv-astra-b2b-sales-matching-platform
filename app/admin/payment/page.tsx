

import { getPaymentSettings } from "@/app/actions/payment-actions"
import { PaymentSettingsForm } from "./payment-settings-form"
import { IndianRupee, Settings } from "lucide-react"
import { ConfigNav } from "../config-nav"

export const dynamic = 'force-dynamic'

export default async function PaymentAdminPage() {
    const settings = await getPaymentSettings()

    return (
        <div className="p-8 space-y-8 max-w-5xl mx-auto">
            <ConfigNav />
            <div className="flex items-center gap-3 border-b pb-6">
                <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                    <IndianRupee size={32} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Payment System</h1>
                    <p className="text-slate-500">Configure UPI, Bank Details, and Payment Gateways.</p>
                </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 gap-8">

                {/* Main Config Column */}
                <div className="w-full space-y-8">
                    <section className="bg-white rounded-xl border shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b bg-slate-50 flex items-center gap-2">
                            <Settings size={18} className="text-slate-500" />
                            <h2 className="font-semibold text-slate-800">Processing Configuration</h2>
                        </div>
                        <div className="p-6">
                            <PaymentSettingsForm initialSettings={settings} />
                        </div>
                    </section>
                </div>

                {/* Sidebar: Page Visibility REMOVED per user request */}

            </div>
        </div>
    )
}
