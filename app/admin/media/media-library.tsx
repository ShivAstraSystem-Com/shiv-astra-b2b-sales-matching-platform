'use client'

import React, { useState, useEffect } from 'react'
import { getMediaAssets, syncMediaAssets, deleteMediaAsset, updateMediaDetails } from '@/app/actions/media-actions'
import { uploadFile } from '@/app/actions/upload-actions' // Reusing existing upload
import { Search, RefreshCw, Upload as UploadIcon, Trash2, File as FileIcon, Music, Video, Image as ImageIcon, Check, X, AlertTriangle, ExternalLink, Edit2, Info } from 'lucide-react'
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

export function MediaLibrary() {
    const [assets, setAssets] = useState<Asset[]>([])
    const [loading, setLoading] = useState(true)
    const [syncing, setSyncing] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [filterType, setFilterType] = useState('all')
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const limit = 20

    // Modals
    const [uploadModalOpen, setUploadModalOpen] = useState(false)
    const [deleteModalData, setDeleteModalData] = useState<{ open: boolean, asset: Asset | null, usage?: any[], error?: string } | null>(null)

    // Edit Modal State
    const [editAsset, setEditAsset] = useState<Asset | null>(null)
    const [savingDetails, setSavingDetails] = useState(false)

    // Upload State
    const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle')

    const fetchAssets = async () => {
        setLoading(true)
        try {
            const res = await getMediaAssets({ page, limit, search: searchTerm, type: filterType })
            const mappedAssets = res.data.map((a: any) => ({
                ...a,
                // Ensure optional fields are handled if missing in serialization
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
        fetchAssets()
    }, [page, searchTerm, filterType])

    const handleSync = async () => {
        setSyncing(true)
        try {
            const res = await syncMediaAssets()
            if (res.success) {
                fetchAssets()
                alert(`Sync complete! Added ${res.added} and removed ${res.removed || 0} assets.`)
            }
        } catch (e) {
            console.error(e)
            alert('Sync failed')
        } finally {
            setSyncing(false)
        }
    }

    const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setUploadStatus('uploading')
        const formData = new FormData(e.currentTarget)
        try {
            const res = await uploadFile(formData)
            if (res.success) {
                // Force sync to ensure DB is consistent even if upsert failed silently or cache is stale
                await syncMediaAssets()

                setUploadStatus('success')
                setTimeout(() => {
                    setUploadModalOpen(false)
                    setUploadStatus('idle')
                    fetchAssets()
                }, 1500)
            } else {
                setUploadStatus('error')
            }
        } catch (error) {
            console.error(error)
            setUploadStatus('error')
        }
    }

    const handleUpdateDetails = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!editAsset) return
        setSavingDetails(true)

        const formData = new FormData(e.currentTarget)
        const title = formData.get('title') as string
        const altText = formData.get('altText') as string

        try {
            await updateMediaDetails(editAsset.id, { title, altText })
            // Update local state
            setAssets(assets.map(a => a.id === editAsset.id ? { ...a, title, altText } : a))
            setEditAsset(null)
        } catch (error) {
            console.error(error)
            alert('Failed to save details')
        } finally {
            setSavingDetails(false)
        }
    }

    const [deletingId, setDeletingId] = useState<string | null>(null)

    const confirmDelete = async (asset: Asset) => {
        setDeletingId(asset.id)
        try {
            const res = await deleteMediaAsset(asset.id)
            if (res.success) {
                setAssets(assets.filter(a => a.id !== asset.id))
            } else {
                if (res.usage) {
                    setDeleteModalData({ open: true, asset, usage: res.usage, error: res.error })
                } else {
                    alert('Failed to delete: ' + res.error)
                }
            }
        } catch (e) {
            console.error(e)
            alert('Delete failed')
        } finally {
            setDeletingId(null)
        }
    }

    // Format bytes
    const formatSize = (bytes: number) => {
        if (bytes === 0) return '0 B'
        const k = 1024
        const sizes = ['B', 'KB', 'MB', 'GB']
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
    }

    return (
        <div>
            {/* Header Controls */}
            <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search filename..."
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                        value={searchTerm}
                        onChange={(e) => { setSearchTerm(e.target.value); setPage(1) }}
                    />
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleSync}
                        disabled={syncing}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                    >
                        <RefreshCw size={18} className={syncing ? 'animate-spin' : ''} />
                        {syncing ? 'Scanning...' : 'Scan & Sync'}
                    </button>
                    <button
                        onClick={() => setUploadModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-[var(--matte-blue)] text-white rounded-lg hover:bg-[var(--matte-blue-hover)] transition-colors"
                    >
                        <UploadIcon size={18} />
                        Upload Media
                    </button>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {[
                    { id: 'all', label: 'All Media', icon: null },
                    { id: 'image', label: 'Images', icon: <ImageIcon size={16} /> },
                    { id: 'video', label: 'Videos', icon: <Video size={16} /> },
                    { id: 'audio', label: 'Audio', icon: <Music size={16} /> },
                    { id: 'document', label: 'Docs', icon: <FileIcon size={16} /> },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => { setFilterType(tab.id); setPage(1); }}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap
                            ${filterType === tab.id
                                ? 'bg-slate-900 text-white'
                                : 'bg-white border border-gray-200 text-slate-600 hover:bg-gray-50'}
                        `}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Grid */}
            {loading ? (
                <div className="flex justify-center py-20 text-gray-400">Loading library...</div>
            ) : assets.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 text-gray-400">
                    <ImageIcon size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No media found. Try "Scan & Sync" or Upload.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                    {assets.map(asset => (
                        <div key={asset.id} className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                            {/* Preview Area */}
                            <div className="aspect-square bg-gray-50 flex items-center justify-center relative overflow-hidden cursor-pointer" onClick={() => setEditAsset(asset)}>
                                {asset.type === 'image' && (
                                    <Image
                                        src={asset.url}
                                        alt={asset.altText || asset.filename}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 50vw, 20vw"
                                    />
                                )}
                                {asset.type === 'video' && <Video size={48} className="text-gray-300" />}
                                {asset.type === 'audio' && (
                                    <div className="flex flex-col items-center gap-2">
                                        <Music size={48} className="text-pink-400" />
                                        <audio controls src={asset.url} className="w-[90%] max-w-[150px] h-6" onClick={(e) => e.stopPropagation()} />
                                    </div>
                                )}
                                {asset.type === 'document' && <FileIcon size={48} className="text-blue-300" />}
                                {asset.type === 'other' && <FileIcon size={48} className="text-gray-300" />}

                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button onClick={(e) => { e.stopPropagation(); setEditAsset(asset); }} className="p-2 bg-white rounded-full text-slate-800 hover:text-[var(--matte-blue)]" title="Edit Details">
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setDeleteModalData({ open: true, asset, usage: undefined }); }}
                                        disabled={deletingId === asset.id}
                                        className="p-2 bg-white rounded-full text-red-500 hover:bg-red-50 disabled:opacity-50"
                                        title="Delete"
                                    >
                                        {deletingId === asset.id ? <RefreshCw size={16} className="animate-spin" /> : <Trash2 size={16} />}
                                    </button>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="p-2 text-xs">
                                <div className="font-medium text-gray-800 truncate" title={asset.title || asset.filename}>{asset.title || asset.filename}</div>
                                <div className="flex justify-between text-gray-400 mt-1">
                                    <span>{formatSize(asset.size)}</span>
                                    <span className="uppercase">{asset.type}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination */}
            {total > limit && (
                <div className="mt-8 flex justify-center gap-2">
                    <button
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="px-3 py-1 rounded border hover:bg-gray-50 disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <span className="px-3 py-1 text-gray-500">Page {page} of {Math.ceil(total / limit)}</span>
                    <button
                        onClick={() => setPage(p => p + 1)}
                        disabled={page >= Math.ceil(total / limit)}
                        className="px-3 py-1 rounded border hover:bg-gray-50 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}

            {/* Quick Edit Modal */}
            {editAsset && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl max-w-2xl w-full p-0 shadow-2xl overflow-hidden flex flex-col md:flex-row h-[500px] md:h-auto">

                        {/* Preview Side */}
                        <div className="w-full md:w-1/2 bg-gray-100 flex items-center justify-center p-4 relative min-h-[200px]">
                            {editAsset.type === 'image' && (
                                <Image src={editAsset.url} alt={editAsset.filename} fill className="object-contain p-4" />
                            )}
                            {editAsset.type === 'video' && <Video size={64} className="text-gray-400" />}
                            {editAsset.type === 'audio' && <Music size={64} className="text-pink-400" />}
                            {editAsset.type !== 'image' && editAsset.type !== 'video' && editAsset.type !== 'audio' && (
                                <FileIcon size={64} className="text-gray-400" />
                            )}
                        </div>

                        {/* Form Side */}
                        <div className="w-full md:w-1/2 p-6 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-lg font-bold text-gray-900">Media Details</h2>
                                    <p className="text-xs text-gray-500 truncate max-w-[200px] mt-1" title={editAsset.filename}>{editAsset.filename}</p>
                                </div>
                                <button onClick={() => setEditAsset(null)} className="text-gray-400 hover:text-black"><X size={20} /></button>
                            </div>

                            <form onSubmit={handleUpdateDetails} className="space-y-4 flex-1 overflow-y-auto">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Display Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        defaultValue={editAsset.title || ''}
                                        placeholder="Friendly name (optional)"
                                        className="w-full text-sm border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-[var(--matte-blue)]"
                                    />
                                    <p className="text-[10px] text-gray-400 mt-1">Used internally for searching</p>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Alt Text (SEO)</label>
                                    <textarea
                                        name="altText"
                                        defaultValue={editAsset.altText || ''}
                                        placeholder="Describe image for screen readers & SEO"
                                        className="w-full text-sm border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-[var(--matte-blue)] min-h-[80px]"
                                    />
                                    <p className="text-[10px] text-gray-400 mt-1">Important for Google Image Search</p>
                                </div>

                                <div className="pt-2">
                                    <div className="text-xs text-gray-500 bg-slate-50 p-2 rounded border border-slate-200">
                                        <div className="flex gap-2 mb-1">
                                            <span className="font-semibold">URL:</span>
                                            <a href={editAsset.url} target="_blank" className="text-[var(--matte-blue)] underline truncate block max-w-[180px]">{editAsset.url}</a>
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="font-semibold">Type:</span> {editAsset.mimeType}
                                        </div>
                                    </div>
                                </div>
                            </form>

                            <div className="mt-6 flex justify-end gap-2 pt-4 border-t border-gray-100">
                                <button type="button" onClick={() => setEditAsset(null)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                                <button
                                    onClick={(e) => { e.preventDefault(); (document.querySelector('form') as HTMLFormElement)?.requestSubmit(); }}
                                    disabled={savingDetails}
                                    className="px-4 py-2 text-sm bg-[var(--matte-blue)] text-white rounded-lg hover:bg-[var(--matte-blue-hover)] flex items-center gap-2"
                                >
                                    {savingDetails ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Upload Modal */}
            {uploadModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold">Upload Media</h2>
                            <button onClick={() => setUploadModalOpen(false)}><X size={20} className="text-gray-400" /></button>
                        </div>
                        <form onSubmit={handleUpload} className="space-y-4">
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors">
                                <input required type="file" name="file" className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--matte-blue)]/5 file:text-[var(--matte-blue)] hover:file:bg-[var(--matte-blue)]/10" />
                                <p className="text-xs text-gray-400 mt-2">Images, Video, Audio, Docs</p>
                            </div>

                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setUploadModalOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                                <button type="submit" disabled={uploadStatus === 'uploading'} className="px-4 py-2 text-sm bg-[var(--matte-blue)] text-white rounded-lg hover:bg-[var(--matte-blue-hover)] flex items-center gap-2">
                                    {uploadStatus === 'uploading' && <RefreshCw size={14} className="animate-spin" />}
                                    Upload
                                </button>
                            </div>

                            {uploadStatus === 'success' && <div className="text-green-600 text-sm text-center flex items-center justify-center gap-1"><Check size={14} /> Upload Successful</div>}
                            {uploadStatus === 'error' && <div className="text-red-600 text-sm text-center">Upload Failed</div>}
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Modal (Dual Purpose: Confirm OR Usage Blocked) */}
            {deleteModalData && deleteModalData.open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className={`bg-white rounded-xl max-w-lg w-full p-6 shadow-2xl border-l-4 ${deleteModalData.usage ? 'border-amber-500' : 'border-red-500'}`}>
                        <div className="flex items-start gap-4 mb-4">
                            <div className={`p-2 rounded-full ${deleteModalData.usage ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'}`}>
                                {deleteModalData.usage ? <AlertTriangle size={24} /> : <Trash2 size={24} />}
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">
                                    {deleteModalData.usage ? 'Cannot Delete File' : 'Confirm Deletion'}
                                </h2>
                                <p className="text-sm text-gray-600 mt-1">
                                    {deleteModalData.usage
                                        ? `This asset is currently used in ${deleteModalData.usage.length} place(s). You must remove these references before deleting the file.`
                                        : 'Are you sure you want to delete this file? This action cannot be undone.'}
                                </p>
                            </div>
                        </div>

                        {deleteModalData.usage && (
                            <div className="bg-gray-50 rounded-lg p-4 max-h-60 overflow-y-auto mb-6 text-sm">
                                <ul className="space-y-2">
                                    {deleteModalData.usage.map((u: any, i: number) => (
                                        <li key={i} className="flex justify-between items-center group">
                                            <span className="font-medium text-gray-700">
                                                [{u.type}] {u.name}
                                            </span>
                                            <a href={u.link} className="text-[var(--matte-blue)] hover:underline text-xs flex items-center gap-1 opacity-100 transition-opacity">
                                                View <ExternalLink size={10} />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setDeleteModalData(null)}
                                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                            >
                                {deleteModalData.usage ? 'Understood' : 'Cancel'}
                            </button>
                            {!deleteModalData.usage && (
                                <button
                                    onClick={() => {
                                        const asset = deleteModalData.asset;
                                        setDeleteModalData(null);
                                        if (asset) confirmDelete(asset);
                                    }}
                                    disabled={deletingId === deleteModalData.asset?.id}
                                    className="px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                                >
                                    {deletingId === deleteModalData.asset?.id ? <RefreshCw size={14} className="animate-spin" /> : <Trash2 size={14} />}
                                    Delete Permanently
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
