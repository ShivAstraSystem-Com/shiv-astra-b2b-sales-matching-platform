
import React from 'react'
import { getSoundSettings, getAvailableAudioFiles } from '@/app/actions'
import { GlobalSoundForm } from './global-sound-form'
import { PageSoundRow } from './page-sound-row'

export const dynamic = 'force-dynamic'

export default async function SoundsPage() {
    const { global, pages } = await getSoundSettings()
    const availableFiles = await getAvailableAudioFiles()

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-8">
            {/* ... header and global settings ... */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Page Sounds</h1>
                <p className="text-slate-500 mt-1">Manage background music for every page of your website.</p>
            </div>

            {/* Global Settings */}
            <GlobalSoundForm settings={global} />

            {/* Page List */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-4 bg-gray-50 border-b border-gray-200 grid grid-cols-12 gap-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    <div className="col-span-3">Page Name</div>
                    <div className="col-span-1 text-center">Enable</div>
                    <div className="col-span-5">Audio Source</div>
                    <div className="col-span-2">Volume/Loop</div>
                    <div className="col-span-1 text-right">Action</div>
                </div>

                <div className="divide-y divide-gray-100">
                    {pages.map((page: any) => (
                        <PageSoundRow key={page.id} page={page} availableFiles={availableFiles} />
                    ))}

                    {pages.length === 0 && (
                        <div className="p-8 text-center text-gray-400 italic">
                            No pages found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
