'use client'

import { useState } from 'react'
import { SortableTree } from './sortable-tree'
import { createPage } from '@/app/actions/page-actions'
import { Plus, LayoutList, ArrowLeft, Zap } from 'lucide-react'

export function PageManager({ initialPages }: { initialPages: any[] }) {
    const [activeTab, setActiveTab] = useState<'list' | 'create'>('list')
    const [isSubPage, setIsSubPage] = useState(false)

    return (
        <div className="space-y-6">
            {/* Tabs / Header Controls */}
            <div className="flex justify-between items-center">
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveTab('list')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'list'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <LayoutList size={16} /> All Pages
                    </button>
                    <button
                        onClick={() => setActiveTab('create')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'create'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <Plus size={16} /> Create New
                    </button>
                </div>

                <button
                    onClick={() => {
                        if (confirm('Sync Pages from Blueprints? This will fix missing sections and order.')) {
                            // Using standard promise since useTransition is inside component
                            // but this is a quick action.
                            import('@/app/actions/admin-sync-actions').then(m => {
                                m.syncBlueprints('SAFE').then(res => {
                                    alert(res.message || (res.success ? 'Synced!' : 'Failed'))
                                })
                            })
                        }
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-md text-sm font-medium hover:bg-slate-700 shadow-sm"
                >
                    <Zap size={16} /> Sync Blueprint (SAFE)
                </button>
            </div>

            {/* Content Area */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden min-h-[400px]">
                {activeTab === 'list' ? (
                    <div className="p-6">
                        <SortableTree initialPages={initialPages} />
                    </div>
                ) : (
                    <div className="p-8 max-w-2xl mx-auto">
                        <div className="mb-8 text-center">
                            <h2 className="text-2xl font-bold text-gray-900">Create New Page</h2>
                            <p className="text-gray-500 mt-2">Configure basic settings and visibility.</p>
                        </div>

                        <form action={async (formData) => {
                            const res = await createPage(formData)
                            if (res?.success) {
                                setActiveTab('list')
                            }
                        }} className="space-y-6">

                            {/* 1. Hierarchy Selection */}
                            <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                                <label className="block text-sm font-medium text-gray-900 mb-4">Page Hierarchy</label>
                                <div className="flex gap-4">
                                    <label className={`flex-1 flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${!isSubPage ? 'border-[var(--matte-blue)] bg-[var(--matte-blue)]/5' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                                        <input type="radio" name="pageType" className="sr-only" checked={!isSubPage} onChange={() => setIsSubPage(false)} />
                                        <span className="font-semibold text-gray-900">Top Level Page</span>
                                        <span className="text-xs text-gray-500 mt-1">Main menu item</span>
                                    </label>
                                    <label className={`flex-1 flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${isSubPage ? 'border-[var(--matte-blue)] bg-[var(--matte-blue)]/5' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                                        <input type="radio" name="pageType" className="sr-only" checked={isSubPage} onChange={() => setIsSubPage(true)} />
                                        <span className="font-semibold text-gray-900">Sub Page</span>
                                        <span className="text-xs text-gray-500 mt-1">Child of existing page</span>
                                    </label>
                                </div>

                                {isSubPage && (
                                    <div className="mt-4 animate-in slide-in-from-top-2 fade-in">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Parent Page</label>
                                        <select name="parentId" className="block w-full rounded-md border-gray-300 shadow-sm border p-2.5 bg-white">
                                            {initialPages.map(page => (
                                                <option key={page.id} value={page.id}>{page.title}</option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                            </div>

                            {/* 2. Basic Info */}
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Page Title</label>
                                    <input name="title" required placeholder="e.g. Services" className="block w-full rounded-md border-gray-300 shadow-sm border p-2.5" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">URL Slug</label>
                                    <input name="slug" required placeholder="e.g. services" className="block w-full rounded-md border-gray-300 shadow-sm border p-2.5" />
                                </div>
                            </div>

                            {/* 3. Visibility - REMOVED per user request */}
                            {/* Hidden defaults to ensure backend still receives expected values if needed */}
                            <input type="hidden" name="showInHeader" value="on" />
                            <input type="hidden" name="showInFooter" value="on" />

                            <div className="pt-4 flex justify-end gap-3">
                                <button type="button" onClick={() => setActiveTab('list')} className="px-5 py-2.5 text-gray-600 hover:text-gray-800 font-medium">Cancel</button>
                                <button type="submit" className="px-6 py-2.5 bg-[var(--matte-blue)] text-white rounded-md hover:bg-[var(--matte-blue-hover)] font-medium shadow-sm">
                                    Create Page
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    )
}
