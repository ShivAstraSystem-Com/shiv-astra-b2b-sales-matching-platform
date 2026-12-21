'use client'

import { togglePagePaymentInternal } from "@/app/actions/payment-actions"
import { useState } from "react"
import { Check, X, Loader2 } from "lucide-react"

interface Page {
    id: string
    title: string
    slug: string
    showPaymentSection: boolean
}

interface PageVisibilityTableProps {
    pages: Page[]
}

export function PageVisibilityTable({ pages }: PageVisibilityTableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800/50 dark:text-slate-400">
                    <tr>
                        <th scope="col" className="px-6 py-3">Page</th>
                        <th scope="col" className="px-6 py-3 text-center">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {pages.map((page) => (
                        <VisibilityRow key={page.id} page={page} />
                    ))}
                    {pages.length === 0 && (
                        <tr>
                            <td colSpan={2} className="px-6 py-4 text-center text-slate-500">
                                No pages found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}

function VisibilityRow({ page }: { page: Page }) {
    const [isEnabled, setIsEnabled] = useState(page.showPaymentSection)
    const [isPending, setIsPending] = useState(false)

    async function handleToggle() {
        if (isPending) return

        setIsPending(true)
        const newState = !isEnabled
        setIsEnabled(newState) // Optimistic update

        const result = await togglePagePaymentInternal(page.id, newState)

        if (!result.success) {
            setIsEnabled(!newState) // Revert on failure
            // Optional: Show toast error
        }
        setIsPending(false)
    }

    return (
        <tr className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                <div>{page.title}</div>
                <div className="text-xs text-slate-500 font-normal">/{page.slug}</div>
            </td>
            <td className="px-6 py-4 text-center">
                <button
                    onClick={handleToggle}
                    disabled={isPending}
                    className={`
                        relative inline-flex items-center justify-center w-10 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                        ${isEnabled ? 'bg-green-500' : 'bg-slate-200 dark:bg-slate-700'}
                    `}
                >
                    <span className="sr-only">Toggle visibility</span>
                    <span
                        className={`
                            absolute left-1 transform transition-transform bg-white rounded-full w-4 h-4 shadow-sm flex items-center justify-center
                            ${isEnabled ? 'translate-x-4' : 'translate-x-0'}
                        `}
                    >
                        {isPending ? (
                            <Loader2 size={10} className="animate-spin text-slate-400" />
                        ) : isEnabled ? (
                            <Check size={10} className="text-green-600" />
                        ) : (
                            <X size={10} className="text-slate-400" />
                        )}
                    </span>
                </button>
            </td>
        </tr>
    )
}
