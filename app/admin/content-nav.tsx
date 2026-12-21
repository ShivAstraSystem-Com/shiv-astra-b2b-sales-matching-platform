"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layout, Image, PenTool, Music, Server } from "lucide-react";

const NAV_ITEMS = [
    { label: "Pages", href: "/admin/pages", icon: Layout },
    { label: "Page Builder", href: "/admin/builder", icon: PenTool },
    { label: "Media Library", href: "/admin/media", icon: Image },
    { label: "Layout", href: "/admin/layout", icon: Server },
    { label: "Page Sounds", href: "/admin/sounds", icon: Music },
];

export function ContentNav() {
    const pathname = usePathname();
    if (!pathname?.startsWith("/admin/sales-forms")) return null;

    return (
        <div className="mb-8 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1">
                {NAV_ITEMS.map((item) => {
                    // Builder is often a sub-path, but here it's a sibling for navigation
                    const isActive = pathname === item.href || (item.href === '/admin/pages' && pathname?.includes('/builder') && !pathname?.startsWith('/admin/builder'));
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
