'use client'

import { useState, useRef, useEffect } from 'react'
import { uploadFile, deleteFile } from '@/app/actions/upload-actions'
import Image from 'next/image'
import { Image as ImageIcon, Upload, X, Loader2, Link as LinkIcon, Grid } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { MediaPickerModal } from './media-picker-modal'

interface ImageUploadProps {
    name?: string
    defaultValue?: string | null
    label?: string
    helpText?: string
    onUrlChange?: (url: string) => void
    value?: string // Support controlled component pattern
}

export function ImageUpload({ name, defaultValue, value, label, helpText, onUrlChange }: ImageUploadProps) {
    const validatedValue = (typeof value === 'string' ? value : (typeof defaultValue === 'string' ? defaultValue : null));
    const [previewUrl, setPreviewUrl] = useState<string | null>(validatedValue)
    const [isUploading, setIsUploading] = useState(false)
    const [mediaPickerOpen, setMediaPickerOpen] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Sync external value changes
    useEffect(() => {
        if (value !== undefined && value !== previewUrl) {
            setPreviewUrl(value)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value])

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setIsUploading(true)
        const formData = new FormData()
        formData.append('file', file)

        const oldUrl = previewUrl
        const result = await uploadFile(formData)

        if (result.success) {
            setPreviewUrl(result.url)
            if (onUrlChange) onUrlChange(result.url)

            // Auto-delete old local file
            if (oldUrl && oldUrl.startsWith('/uploads/') && !oldUrl.startsWith('http')) {
                await deleteFile(oldUrl)
            }
        } else {
            alert('Upload failed: ' + (result as { error: string }).error)
        }
        setIsUploading(false)
    }

    const handleUrlInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const url = e.target.value
        setPreviewUrl(url)
        if (onUrlChange) onUrlChange(url)
    }

    const handleLibrarySelect = (url: string) => {
        setPreviewUrl(url)
        if (onUrlChange) onUrlChange(url)
        setMediaPickerOpen(false)
    }

    const clearImage = async () => {
        const oldUrl = previewUrl
        setPreviewUrl(null)
        if (onUrlChange) onUrlChange('')
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
        // We generally don't delete on clear for reusable assets, but keeping legacy behavior for uploads only if essential
        // Actually, for library assets we definitely shouldn't delete. 
        // Only delete if it looks like a temporary upload (starts with /uploads/). 
        // But since we are moving to a library model, maybe we should stop auto-deleting on clear? 
        // For now, I'll keep it but it's risky if the user selects a library image then clears it. 
        // Logic check: if oldUrl is in library, we shouldn't delete. 
        // Current logic: startsWith('/uploads/') && !startsWith('http'). Most library assets fit this.
        // SAFEGUARD: I will comment out auto-delete on clear to prevent accidental data loss of library assets.
        /*
        if (oldUrl && oldUrl.startsWith('/uploads/') && !oldUrl.startsWith('http')) {
            await deleteFile(oldUrl)
        }
        */
    }

    return (
        <div className="space-y-3">
            {label && <Label className="text-xs font-semibold text-gray-500 uppercase">{label}</Label>}

            <div className="flex gap-4 items-start">
                {/* Preview Box */}
                <div className="relative w-24 h-24 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden shrink-0 shadow-sm group">
                    {previewUrl ? (
                        <div className="relative w-full h-full group">
                            <Image
                                src={previewUrl && (previewUrl.startsWith('/') || previewUrl.startsWith('http') || previewUrl.startsWith('blob:')) ? previewUrl : '/placeholders/hero-placeholder.svg'}
                                alt="Preview"
                                fill
                                className="object-cover"
                                onError={() => setPreviewUrl(null)}
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button
                                    type="button"
                                    onClick={clearImage}
                                    className="p-1.5 bg-white text-red-500 rounded-full hover:bg-red-50 transition-colors"
                                    title="Remove Image"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <ImageIcon className="text-gray-300" size={32} />
                    )}
                </div>

                {/* Controls */}
                <div className="flex-1 min-w-0">
                    <Tabs defaultValue="upload" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 h-8 mb-2">
                            <TabsTrigger value="upload" className="text-xs">Upload</TabsTrigger>
                            <TabsTrigger value="url" className="text-xs">URL</TabsTrigger>
                            <TabsTrigger value="library" className="text-xs flex items-center gap-1"><Grid size={10} /> Library</TabsTrigger>
                        </TabsList>

                        <TabsContent value="upload" className="mt-0">
                            <div className="space-y-2">
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={isUploading}
                                    className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-md transition-colors disabled:opacity-50"
                                >
                                    {isUploading ? (
                                        <>
                                            <Loader2 size={16} className="animate-spin" />
                                            Uploading...
                                        </>
                                    ) : (
                                        <>
                                            <Upload size={16} />
                                            Choose File
                                        </>
                                    )}
                                </button>
                                <p className="text-[10px] text-gray-400 text-center">
                                    JPG, PNG, WEBP. Max 5MB.
                                </p>
                            </div>
                        </TabsContent>

                        <TabsContent value="url" className="mt-0">
                            <div className="relative">
                                <LinkIcon size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
                                <Input
                                    type="text"
                                    value={previewUrl || ''}
                                    onChange={handleUrlInput}
                                    placeholder="https://example.com/image.jpg"
                                    className="pl-8 text-xs bg-white h-9"
                                />
                            </div>
                        </TabsContent>

                        <TabsContent value="library" className="mt-0">
                            <button
                                type="button"
                                onClick={() => setMediaPickerOpen(true)}
                                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 text-sm font-medium rounded-md transition-all"
                            >
                                <Grid size={16} />
                                Browse Library
                            </button>
                        </TabsContent>
                    </Tabs>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                    />
                </div>
            </div>

            {name && <input type="hidden" name={name} value={previewUrl || ''} />}
            {helpText && <p className="text-[10px] text-gray-400">{helpText}</p>}

            <MediaPickerModal
                open={mediaPickerOpen}
                onClose={() => setMediaPickerOpen(false)}
                onSelect={handleLibrarySelect}
            />
        </div>
    )
}

