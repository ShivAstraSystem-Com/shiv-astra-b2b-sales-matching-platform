'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    MessageSquare,
    Music,
    IndianRupee,
    Building2,
    Search,
    Menu,
    X,
    Layout,
    Image,
    PenTool,
    History,
    User,
    ShieldCheck,
    Users,
    Database,
    Bell,
    Server,
    FileText,
    LogOut,
} from 'lucide-react';
import { useState } from 'react';
import { adminLogout } from '@/app/actions/admin-auth';

interface AdminSidebarProps {
    role: 'ADMIN' | 'SUPER_ADMIN';
    userName: string;
    userEmail: string;
    demoMode?: boolean;
}

export function AdminSidebar({ role, userName, userEmail, demoMode }: AdminSidebarProps) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const toggle = () => setIsOpen(!isOpen);
    const close = () => setIsOpen(false);

    const isActive = (path: string) => pathname?.startsWith(path);
    const isSuperAdmin = role === 'SUPER_ADMIN';

    const handleLogout = async () => {
        await adminLogout();
        window.location.href = '/admin/login';
    };

    return (
        <>
            <button
                onClick={toggle}
                aria-label="Toggle admin menu"
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 text-white rounded-md shadow-lg"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={close}
                />
            )}

            <aside
                className={`
                fixed top-0 left-0 z-40 h-screen w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out
                lg:translate-x-0 lg:static flex flex-col
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}
            >
                <div className="p-6 border-b border-slate-800">
                    <h1 className="text-2xl font-bold text-white">ShivAstra CMS</h1>
                    <div className="mt-2 text-xs px-2 py-1 bg-slate-800 rounded border border-slate-700 flex items-center justify-between">
                        <span className={isSuperAdmin ? 'text-blue-300 font-semibold' : 'text-emerald-300 font-semibold'}>
                            {isSuperAdmin ? 'Master Admin' : 'Admin'}
                        </span>
                        {demoMode && (
                            <span className="text-[10px] uppercase tracking-wider bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded font-bold">
                                Demo
                            </span>
                        )}
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    {/* --- SALES & LEADS --- */}
                    <div className="mb-6">
                        <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            Sales &amp; Leads
                        </div>
                        <NavLink href="/admin/sales-forms" active={isActive('/admin/sales-forms')} onClick={close} icon={<Users size={20} />} label="Sales Matches" accent="green" />
                        <NavLink href="/admin/forms" active={isActive('/admin/forms')} onClick={close} icon={<FileText size={20} />} label="Forms Manager" accent="green" />
                        <NavLink href="/admin/leads" active={isActive('/admin/leads')} onClick={close} icon={<User size={20} />} label="Leads" accent="green" />
                        <NavLink href="/admin/whatsapp" active={isActive('/admin/whatsapp')} onClick={close} icon={<MessageSquare size={20} />} label="WhatsApp" accent="green" />
                    </div>

                    {/* --- CONTENT (CMS) --- */}
                    <div className="mb-6">
                        <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            Content
                        </div>
                        <NavLink href="/admin/pages" active={isActive('/admin/pages')} onClick={close} icon={<Layout size={20} />} label="Pages" />
                        <NavLink href="/admin/builder" active={isActive('/admin/builder')} onClick={close} icon={<PenTool size={20} />} label="Page Builder" />
                        <NavLink href="/admin/media" active={isActive('/admin/media')} onClick={close} icon={<Image size={20} />} label="Media Library" />
                        <NavLink href="/admin/layout" active={isActive('/admin/layout')} onClick={close} icon={<Server size={20} />} label="Layout" />
                        <NavLink href="/admin/sounds" active={isActive('/admin/sounds')} onClick={close} icon={<Music size={20} />} label="Page Sounds" />
                        <div className="my-2 border-t border-slate-800/50 mx-2" />
                        <NavLink href="/admin/authors" active={isActive('/admin/authors')} onClick={close} icon={<User size={20} />} label="Authors" />
                        <NavLink href="/admin/blog" active={isActive('/admin/blog')} onClick={close} icon={<PenTool size={20} />} label="Blog Posts" />
                    </div>

                    {/* --- MASTER ADMIN ONLY --- */}
                    {isSuperAdmin && (
                        <>
                            <div className="mb-6">
                                <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Configuration
                                </div>
                                <NavLink href="/admin/business" active={isActive('/admin/business')} onClick={close} icon={<Building2 size={20} />} label="Business Info" />
                                <NavLink href="/admin/team-access" active={isActive('/admin/team-access')} onClick={close} icon={<ShieldCheck size={20} />} label="Team Access" />
                                <NavLink href="/admin/integrations" active={isActive('/admin/integrations')} onClick={close} icon={<ShieldCheck size={20} />} label="Integrations" />
                                <NavLink href="/admin/payment" active={isActive('/admin/payment')} onClick={close} icon={<IndianRupee size={20} />} label="Payments" />
                                <NavLink href="/admin/seo" active={isActive('/admin/seo')} onClick={close} icon={<Search size={20} />} label="SEO" />
                                <NavLink href="/admin/backups" active={isActive('/admin/backups')} onClick={close} icon={<Database size={20} />} label="Backups" />
                            </div>

                            <div>
                                <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    System &amp; Monitoring
                                </div>
                                <NavLink href="/admin/agents" active={isActive('/admin/agents')} onClick={close} icon={<MessageSquare size={18} />} label="AI Agents" />
                                <NavLink href="/admin/system-logs" active={isActive('/admin/system-logs')} onClick={close} icon={<History size={18} />} label="System Logs" />
                                <NavLink href="/admin/notifications" active={isActive('/admin/notifications')} onClick={close} icon={<Bell size={18} />} label="Alerts" />
                            </div>
                        </>
                    )}
                </nav>

                <div className="p-4 border-t border-slate-800 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                        <div className="text-xs font-medium text-white truncate">{userName}</div>
                        <div className="text-[11px] text-slate-400 truncate" title={userEmail}>{userEmail}</div>
                    </div>
                    <button
                        onClick={handleLogout}
                        title="Sign out"
                        aria-label="Sign out"
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors shrink-0"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </aside>
        </>
    );
}

function NavLink({
    href,
    active,
    onClick,
    icon,
    label,
    accent = 'blue',
}: {
    href: string;
    active?: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    label: string;
    accent?: 'blue' | 'green';
}) {
    const activeClass =
        accent === 'green' ? 'bg-[var(--matte-green)] text-white' : 'bg-[var(--matte-blue)] text-white';
    return (
        <Link
            href={href}
            onClick={onClick}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                active ? activeClass : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
        >
            {icon}
            <span>{label}</span>
        </Link>
    );
}
