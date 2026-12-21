'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SalesFormsLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const tabs = [
        { label: 'Dashboard', href: '/admin/sales-forms', exact: true },
        { label: 'Spreadsheet View', href: '/admin/sales-forms/excel' },
        { label: 'Matches', href: '/admin/sales-forms/matches' },
        { label: 'Sales Email Logs', href: '/admin/sales-forms/email-logs' },
        { label: 'System Emails', href: '/admin/sales-forms/contact-logs' },
        { label: 'n8n Logs / Health', href: '/admin/sales-forms/n8n-logs' },
        { label: 'Workload', href: '/admin/sales-forms/workload' },
        { label: 'Templates', href: '/admin/sales-forms/templates' }
    ];

    return (
        <div className="p-6 bg-slate-50/50">
            <div className="mb-6 flex gap-4 border-b border-slate-200 pb-1">
                {tabs.map(tab => {
                    const isActive = tab.exact
                        ? pathname === tab.href
                        : pathname?.startsWith(tab.href);

                    return (
                        <Link
                            key={tab.href}
                            href={tab.href}
                            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${isActive
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                }`}
                        >
                            {tab.label}
                        </Link>
                    )
                })}
            </div>
            {children}
        </div>
    );
}
