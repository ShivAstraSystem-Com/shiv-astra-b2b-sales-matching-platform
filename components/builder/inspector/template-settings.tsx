'use client'

import { useState, useEffect } from 'react'
import { getSectionTemplates, updateSectionTemplate } from '@/app/actions/template-actions'
import { ChevronDown, ChevronRight, Image as ImageIcon, Loader2, Save } from 'lucide-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

export function TemplateSettings({ type }: { type: string }) {
    const [isOpen, setIsOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [imageUrl, setImageUrl] = useState('')
    const [isSaving, setIsSaving] = useState(false)

    // Load initial data
    useEffect(() => {
        async function fetchTemplate() {
            if (isOpen && !imageUrl) {
                // Determine if we should show loading? 
                // Setting it to true here is "synchronous" effectively, but inside async wrapper it's better?
                // Actually, just fetch.
                setIsLoading(true)
                try {
                    const res = await getSectionTemplates()
                    if (res.success) {
                        const tmpl = res.templates?.find((t: any) => t.type === type)
                        if (tmpl?.preview_image_url) {
                            setImageUrl(tmpl.preview_image_url)
                        }
                    }
                } catch (e) { console.error(e) }
                setIsLoading(false)
            }
        }
        fetchTemplate()
        // Dependencies: Execute when opened. 
        // We only want to fetch once when opened if no image.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen])

    const handleSave = async () => {
        setIsSaving(true)
        const res = await updateSectionTemplate(type, { preview_image_url: imageUrl })
        if (res.success) {
            // Optional toast or feedback
        } else {
            alert("Failed to update template")
        }
        setIsSaving(false)
    }

    return (
        <div className="border-t mt-6 pt-4 px-1">
            <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-2">
                <div className="flex items-center justify-between">
                    <CollapsibleTrigger className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-gray-800 uppercase tracking-wider w-full text-left">
                        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        Template Settings (Admin)
                    </CollapsibleTrigger>
                </div>

                <CollapsibleContent className="space-y-4 pt-2">
                    <div className="p-3 bg-slate-50 border rounded-md text-sm space-y-3">
                        <div className="space-y-1">
                            <label className="block text-xs font-medium text-gray-700">Preview Image URL</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                    placeholder="https://..."
                                    className="flex-1 px-2 py-1.5 border rounded text-xs"
                                />
                                <button
                                    onClick={handleSave}
                                    disabled={isSaving}
                                    className="px-2 py-1 bg-slate-800 text-white rounded hover:bg-slate-700 disabled:opacity-50"
                                >
                                    {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                                </button>
                            </div>
                            <p className="text-[10px] text-gray-400">
                                This image will be shown in the "Add Section" library.
                            </p>
                        </div>

                        {/* Preview */}
                        {imageUrl && (
                            <div className="relative aspect-video bg-white border rounded overflow-hidden">
                                <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[10px] p-1 text-center">
                                    Library Preview
                                </div>
                            </div>
                        )}
                    </div>
                </CollapsibleContent>
            </Collapsible>
        </div>
    )
}
