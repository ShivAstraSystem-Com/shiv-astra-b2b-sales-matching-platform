'use client'

import React, { useState, useEffect } from 'react'
import { getMediaAssets } from '@/app/actions/media-actions'
import { Search, Image as ImageIcon, Video, Music, File as FileIcon, X, Loader2 } from 'lucide-react'
import Image from 'next/image'

type Asset = {
    id: string
    url: string
    filename: string
    type: string
    mimeType: string
    size: number
    createdAt: Date
    title?: string
    altText?: string
}

interface MediaPickerModalProps {
    open: boolean
    onClose: () => void
    onSelect: (url: string, altText?: string) => void
    filterType?: string // 'image', 'video', etc.
}

export function MediaPickerModal({ open, onClose, onSelect, filterType = 'image' }: MediaPickerModalProps) {
    const [assets, setAssets] = useState<Asset[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const limit = 20

    const fetchAssets = async () => {
        setLoading(true)
        try {
            const res = await getMediaAssets({ page, limit, search: searchTerm, type: filterType })
            const mappedAssets = res.data.map((a: any) => ({
                ...a,
                title: a.title || '',
                altText: a.altText || ''
            }))
            setAssets(mappedAssets)
            setTotal(res.total)
        } catch (e) {
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (open) {
            fetchAssets()
        }
    }, [open, page, searchTerm, filterType])

    if (!open) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl max-w-5xl w-full h-[80vh] flex flex-col shadow-2xl relative">
                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-900">Select Media</h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-900">
                        <X size={20} />
                    </button>
                </div>

                {/* Search */}
                <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search by filename..."
                            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                            value={searchTerm}
                            onChange={(e) => { setSearchTerm(e.target.value); setPage(1) }}
                        />
                    </div>
                </div>

                {/* Grid */}
                <div className="flex-1 overflow-y-auto p-4">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2">
                            <Loader2 size={32} className="animate-spin text-[var(--matte-blue)]" />
                            <span className="text-sm">Loading assets...</span>
                        </div>
                    ) : assets.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <ImageIcon size={48} className="mb-2 opacity-50" />
                            <p>No media found</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {assets.map(asset => (
                                <div
                                    key={asset.id}
                                    onClick={() => onSelect(asset.url, asset.altText)}
                                    className="group relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-md hover:border-[var(--matte-blue)] transition-all cursor-pointer bg-white"
                                >
                                    <div className="aspect-square bg-gray-50 flex items-center justify-center relative overflow-hidden">
                                        {asset.type === 'image' ? (
                                            <Image
                                                src={asset.url}
                                                alt={asset.altText || asset.filename}
                                                fill
                                                className="object-cover transition-transform group-hover:scale-105"
                                                sizes="200px"
                                            />
                                        ) : (
                                            <div className="flex flex-col items-center">
                                                {asset.type === 'video' && <Video size={32} className="text-gray-400" />}
                                                {asset.type === 'audio' && <Music size={32} className="text-pink-400" />}
                                                {asset.type !== 'video' && asset.type !== 'audio' && <FileIcon size={32} className="text-gray-400" />}
                                            </div>
                                        )}

                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 bg-[var(--matte-blue)]/0 group-hover:bg-[var(--matte-blue)]/10 transition-colors flex items-center justify-center">
                                            <span className="opacity-0 group-hover:opacity-100 bg-white text-[var(--matte-blue)] text-xs font-bold px-3 py-1 rounded-full shadow-sm transform translate-y-2 group-hover:translate-y-0 transition-all">
                                                Select
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-2 text-xs truncate bg-white border-t border-gray-100">
                                        <div className="font-medium text-gray-700 truncate" title={asset.filename}>{asset.title || asset.filename}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer Pagination */}
                <div className="p-4 border-t border-gray-100 bg-white flex justify-between items-center">
                    <span className="text-xs text-gray-500">
                        Showing {assets.length} of {total} assets
                    </span>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={loading || page === 1}
                            className="px-3 py-1.5 text-xs font-medium rounded-md border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => setPage(p => p + 1)}
                            disabled={loading || page >= Math.ceil(total / limit)}
                            className="px-3 py-1.5 text-xs font-medium rounded-md border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
