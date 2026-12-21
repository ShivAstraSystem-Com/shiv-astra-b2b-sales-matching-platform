"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings, Building2, Puzzle, CreditCard, Search, ShieldCheck } from "lucide-react";

const NAV_ITEMS = [
    { label: "Business Info", href: "/admin/business", icon: Building2 },
    { label: "Integrations", href: "/admin/integrations", icon: Puzzle },
    { label: "Payments", href: "/admin/payment", icon: CreditCard },
    { label: "SEO", href: "/admin/seo", icon: Search },
    { label: "Backups", href: "/admin/backups", icon: ShieldCheck },
];

export function ConfigNav() {
    const pathname = usePathname();
    if (!pathname?.startsWith("/admin/sales-forms")) return null;

    return (
        <div className="mb-8 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`
                                flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-all border-b-2
                                ${isActive
                                    ? "bg-slate-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400"
                                    : "text-slate-500 dark:text-slate-400 border-transparent hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50/50 dark:hover:bg-slate-800/50"
                                }
                            `}
                        >
                            <Icon size={16} />
                            <span className="whitespace-nowrap">{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
