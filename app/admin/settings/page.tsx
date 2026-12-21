import { getAdminSession } from '@/lib/admin-auth'
import { isDemoMode } from '@/lib/demo-mode'
import { Metadata } from 'next'
import Link from 'next/link'
import {
    CheckCircle2,
    Building2,
    Link as LinkIcon,
    ArrowRight
} from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
    title: 'Command Center',
}

export default async function SettingsOverviewPage() {
    const session = await getAdminSession()
    const demoMode = isDemoMode()

    if (!session || session.role !== 'SUPER_ADMIN') {
        return (
            <div className="p-8 max-w-4xl mx-auto space-y-12 bg-white fixed inset-0 z-50 overflow-y-auto">
                <h1 className="text-3xl font-bold mb-8 text-red-600">403 - Forbidden</h1>
                <p className="text-gray-700">You do not have permission to access the settings page. Master Admin (SUPER_ADMIN) role required.</p>
            </div>
        )
    }

    return (
        <div className="min-h-full bg-gray-50/50 p-8 md:p-12 lg:p-16 space-y-16">

            {/* 1. HERO HEADER SECTION */}
            <div className="space-y-4 max-w-4xl">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
                    ShivAstra Command Center
                </h1>
                <p className="text-xl text-slate-500 font-medium tracking-wide">
                    Secure. Structured. Systemized.
                </p>
                <div className="w-16 h-1 bg-blue-600 rounded-full mt-6 mb-2"></div>
                <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
                    Centralized operational governance and structured system configuration across the ShivAstra environment.
                </p>
                <div className="pt-2 flex items-center gap-3 text-sm text-slate-400 font-medium uppercase tracking-wider">
                    <span>Role: Master Admin</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span>Env: {demoMode ? 'Local Demo' : 'Production'}</span>
                </div>
            </div>

            {/* 2. SYSTEM INTEGRITY PANEL */}
            <div className="max-w-4xl">
                <h2 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-4">System Integrity Status</h2>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-6 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                        <div className="flex items-center gap-3 text-slate-700">
                            <CheckCircle2 className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">
                                {demoMode ? 'Auth Mode: Local Demo Session' : 'Zero Trust Access: Active'}
                            </span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-700">
                            <CheckCircle2 className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">Environment: {demoMode ? 'Local Demo (Synthetic)' : 'Production'}</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-700">
                            <CheckCircle2 className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">Role-Based Access: Enforced</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-700">
                            <CheckCircle2 className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">Access Level: Super Admin</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. QUICK ACCESS CARDS */}
            <div className="max-w-4xl space-y-6">
                <h2 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-4">Core Governance Modules</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <Link href="/admin/business" className="group flex flex-col justify-between bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                        <div>
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-4">
                                <Building2 className="w-5 h-5 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">Business Information</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                Manage core corporate identity, foundational operating parameters, and universal contact routing.
                            </p>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
                        </div>
                    </Link>

                    <Link href="/admin/integrations" className="group flex flex-col justify-between bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                        <div>
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-4">
                                <LinkIcon className="w-5 h-5 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">System Integrations</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                Configure external third-party hooks, mapping APIs, and secure operational endpoints.
                            </p>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
                        </div>
                    </Link>

                </div>
            </div>

            {/* 4. SYSTEM SNAPSHOT GRID */}
            <div className="max-w-4xl">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-100 flex flex-col gap-1">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Environment</span>
                        <span className="text-sm font-semibold text-slate-800">Production</span>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-100 flex flex-col gap-1">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Domain</span>
                        <span className="text-sm font-semibold text-slate-800 truncate" title="shivastrasystem.com">shivastrasystem.com</span>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-100 flex flex-col gap-1">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Access Status</span>
                        <span className="text-sm font-semibold text-blue-600">Verified</span>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-100 flex flex-col gap-1">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Build Mode</span>
                        <span className="text-sm font-semibold text-slate-800">Static Optimized</span>
                    </div>
                </div>
            </div>

            {/* 5. BRAND PHILOSOPHY SECTION */}
            <div className="max-w-4xl pt-12 pb-8 flex flex-col items-center justify-center text-center space-y-6">
                <p className="text-sm text-slate-500 font-medium max-w-lg leading-relaxed">
                    "ShivAstra is engineered for precision, disciplined architecture, and controlled operational integrity."
                </p>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                    <span className="text-xs font-semibold text-slate-500 tracking-wide">ShivAstra CMS &bull; Production Stable</span>
                </div>
            </div>

        </div>
    )
}
