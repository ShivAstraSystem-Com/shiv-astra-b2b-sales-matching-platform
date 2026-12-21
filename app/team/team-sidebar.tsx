'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { IndianRupee, Layout, User, ShieldCheck, Mail, LogOut, LayoutDashboard, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { TEAM_MODULES } from '@/lib/team-registry'
import { teamLogout } from '@/app/actions/team-auth'
import { LucideIcon } from 'lucide-react'

interface TeamSidebarProps {
    allowedModules: string[];
    userName: string;
}

export function TeamSidebar({ allowedModules, userName }: TeamSidebarProps) {
    const pathname = usePathname()
    const [isOpen, setIsOpen] = useState(false)

    const toggle = () => setIsOpen(!isOpen)
    const close = () => setIsOpen(false)

    const isActive = (path: string) => pathname === path || pathname?.startsWith(path + '/')

    const moduleIcons: Record<string, LucideIcon> = {
        sales_match: IndianRupee,
        forms_manager: ShieldCheck,
        leads: User,
        email_logs: Mail,
    }

    const filteredModules = TEAM_MODULES.filter(m => allowedModules.includes(m.key));

    const handleLogout = async () => {
        await teamLogout();
        window.location.href = '/team/login';
    };

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                onClick={toggle}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 text-white rounded-md shadow-lg"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar Overlay (Mobile) */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={close}
                />
            )}

            {/* Sidebar Container */}
            <aside className={`
                fixed top-0 left-0 z-40 h-screen w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out
                lg:translate-x-0 lg:static flex flex-col
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-6 border-b border-slate-800">
                    <h1 className="text-2xl font-bold text-white">
                        ShivAstra Team
                    </h1>
                    <div className="mt-2 text-xs px-2 py-1 bg-slate-800 rounded border border-slate-700 text-slate-400">
                        Team Member Portal
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    <Link
                        href="/team"
                        onClick={close}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/team') && pathname === '/team'
                            ? 'bg-[var(--matte-blue)] text-white'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </Link>

                    <div className="mt-6 mb-2 px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Modules
                    </div>

                    {filteredModules.map((module) => {
                        const Icon = moduleIcons[module.key] || Layout;
                        return (
                            <Link
                                key={module.key}
                                href={module.route}
                                onClick={close}
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive(module.route)
                                    ? 'bg-[var(--matte-blue)] text-white'
                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                    }`}
                            >
                                <Icon size={20} />
                                <span>{module.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="text-xs text-slate-500">Member</span>
                            <span className="text-sm text-white font-medium truncate max-w-[120px]">{userName}</span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                            title="Logout"
                        >
                            <LogOut size={18} />
                        </button>
                    </div>
                </div>
            </aside>
        </>
    )
}
