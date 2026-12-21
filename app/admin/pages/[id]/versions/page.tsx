'use client'

import React, { useEffect, useState, useTransition, use } from 'react'
import { getVersions, restoreVersion } from '@/app/actions/version-actions'
import { getPageById } from '@/app/actions/page-actions'
import { ArrowLeft, Clock, RotateCcw, User, ShieldAlert } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default function PageVersions({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter()
    const { id } = use(params)
    const [versions, setVersions] = useState<any[]>([])
    const [pageTitle, setPageTitle] = useState('')
    const [loading, setLoading] = useState(true)
    const [isRestoring, startRestoring] = useTransition()

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        setLoading(true)
        const [pRes, vRes] = await Promise.all([
            getPageById(id),
            getVersions(id)
        ])

        if (pRes) setPageTitle(pRes.title)
        if (vRes.success && vRes.versions) setVersions(vRes.versions)
        setLoading(false)
    }

    const handleRestore = (versionId: string, date: string) => {
        if (!confirm(`CAUTION: This will replace the current page content with the version from ${date}. \n\nAre you sure you want to proceed?`)) return

        startRestoring(async () => {
            const res = await restoreVersion(versionId)
            if (res.success) {
                alert('Page restored successfully!')
                router.push(`/admin/pages/${id}/builder`)
            } else {
                alert('Failed to restore page.')
            }
        })
    }

    return (
        <div className="max-w-4xl mx-auto p-8">
            <div className="mb-8 flex items-center gap-4">
                <Link href={`/admin/pages/${id}/builder`} className="p-2 hover:bg-slate-100 rounded-lg">
                    <ArrowLeft size={20} className="text-slate-600" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Version History</h1>
                    <p className="text-slate-500">Restoring versions for: <span className="font-semibold">{pageTitle}</span></p>
                </div>
            </div>

            <div className="bg-white rounded-xl border shadow-sm divide-y">
                {loading ? (
                    <div className="p-12 text-center text-slate-400">Loading history...</div>
                ) : versions.length === 0 ? (
                    <div className="p-12 text-center text-slate-400">No version history found. Save the page to create snapshots.</div>
                ) : (
                    versions.map((version) => (
                        <div key={version.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <div className="font-medium text-slate-900">
                                        {version.note || 'Auto-save'}
                                    </div>
                                    <div className="text-xs text-slate-500 flex items-center gap-2">
                                        <span>{new Date(version.createdAt).toLocaleString()}</span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1"><User size={10} /> {version.editor || 'System'}</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => handleRestore(version.id, new Date(version.createdAt).toLocaleString())}
                                disabled={isRestoring}
                                className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg shadow-sm opacity-0 group-hover:opacity-100 transition-all hover:bg-slate-800 hover:text-white hover:border-slate-800 flex items-center gap-2"
                            >
                                <RotateCcw size={14} />
                                {isRestoring ? 'Restoring...' : 'Restore'}
                            </button>
                        </div>
                    ))
                )}
            </div>

            <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-xl flex gap-3 text-amber-800 text-sm">
                <ShieldAlert size={20} className="shrink-0" />
                <div>
                    <p className="font-bold">About Restoring Versions</p>
                    <p className="opacity-90">Restoring a version will completely overwrite the current page content and structure. This action calls a server revalidation, so changes will be live immediately. Previous versions are kept safe.</p>
                </div>
            </div>
        </div>
    )
}
