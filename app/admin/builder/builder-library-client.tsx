'use client'

import { useState, useEffect } from 'react'
import { SECTION_CATEGORIES } from '@/lib/section-constants'

import { getSectionTemplates } from '@/app/actions/template-actions'
import { createSection as addSectionToPage } from '@/app/actions/section-actions'
import { Plus, Check, Loader2, X, Monitor, Smartphone, Tablet, ChevronLeft, Moon, Sun } from 'lucide-react'

interface Page {
    id: string
    title: string
    slug: string
}

export default function BuilderLibraryClient({ pages }: { pages: Page[] }) {
    // Selection State
    const [activeCategory, setActiveCategory] = useState(SECTION_CATEGORIES[0]?.id || '')
    const [selectedSectionType, setSelectedSectionType] = useState<string | null>(null)
    const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
    const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light') // New State

    // Editor State
    interface EditedContent {
        [key: string]: any;
    }
    const [editedContent, setEditedContent] = useState<EditedContent>({})

    // Action State
    const [targetPageId, setTargetPageId] = useState<string>(pages[0]?.id || '')
    const [isAdding, setIsAdding] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

    // Template Data (DB)
    const [dbTemplates, setDbTemplates] = useState<any[]>([])

    useEffect(() => {
        getSectionTemplates().then(res => {
            if (res.success) setDbTemplates(res.templates || [])
        })
    }, [])

    const activeSections = SECTION_CATEGORIES.find(c => c.id === activeCategory)?.sections.map(s => {
        // Overlay DB data
        const dbTmpl = dbTemplates.find(t => t.type === s.type)
        return {
            ...s,
            preview_image_url: dbTmpl?.preview_image_url || null
        }
    }) || []

    const handleSelectSection = (type: string) => {
        setSelectedSectionType(type)
        // Reset content when switching sections (could also fetch default content if we had a registry for defaults)
        setEditedContent({})
    }

    // Bridge for Iframe Communication
    useEffect(() => {
        const handleMessage = (event: MessageEvent) => {
            if (event.data.type === 'UPDATE_CONTENT') {
                // Iframe tells us content changed (via EditableText)
                setEditedContent((prev: any) => ({ ...prev, ...event.data.payload }))
            }
            if (event.data.type === 'PREVIEW_READY') {
                // Iframe is ready, send initial Data
                const iframe = document.querySelector('iframe') as HTMLIFrameElement
                if (iframe?.contentWindow) {
                    const section = SECTION_CATEGORIES.find(c => c.id === activeCategory)?.sections.find(s => s.type === selectedSectionType)
                    iframe.contentWindow.postMessage({
                        type: 'UPDATE_SECTION',
                        payload: { ...section, content: editedContent }
                    }, '*')
                    iframe.contentWindow.postMessage({ type: 'UPDATE_THEME', payload: previewTheme }, '*')
                }
            }
        }
        window.addEventListener('message', handleMessage)
        return () => window.removeEventListener('message', handleMessage)
    }, [editedContent, previewTheme, selectedSectionType, activeCategory]) // Dependencies needed to send correct data

    const handleAddSection = async () => {
        if (!targetPageId || !selectedSectionType) {
            setMessage({ type: 'error', text: "Please select a page and section." })
            return
        }

        setIsAdding(true)
        setMessage(null)

        try {
            const result = await addSectionToPage(targetPageId, selectedSectionType, editedContent)
            if (result.success) {
                setMessage({ type: 'success', text: "Section added successfully!" })
                setTimeout(() => setMessage(null), 3000)
            } else {
                setMessage({ type: 'error', text: "Failed to add section." })
            }
        } catch (error) {
            setMessage({ type: 'error', text: "An error occurred." })
        } finally {
            setIsAdding(false)
        }
    }

    // Width based on viewMode
    const previewWidth = viewMode === 'mobile' ? '375px' : viewMode === 'tablet' ? '768px' : '100%'

    return (
        <div className="flex flex-col h-[calc(100vh-100px)] bg-gray-100">
            {/* Top Toolbar - Only shown when editing */}
            {selectedSectionType && (
                <div className="h-16 bg-white border-b px-6 flex items-center justify-between shadow-sm z-30">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSelectedSectionType(null)}
                            className="p-2 hover:bg-gray-100 rounded-full text-gray-500"
                            title="Back to Library"
                        >
                            <ChevronLeft />
                        </button>
                        <div>
                            <h2 className="font-bold text-gray-800 flex items-center gap-2">
                                {SECTION_CATEGORIES.find(c => c.id === activeCategory)?.sections.find(s => s.type === selectedSectionType)?.label}
                                <span className="text-xs px-2 py-0.5 bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] rounded-full">Visual Editor</span>
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
                        <button onClick={() => setViewMode('desktop')} className={`p-1.5 rounded ${viewMode === 'desktop' ? 'bg-white shadow' : 'text-gray-500'}`} title="Desktop View"><Monitor size={18} /></button>
                        <button onClick={() => setViewMode('tablet')} className={`p-1.5 rounded ${viewMode === 'tablet' ? 'bg-white shadow' : 'text-gray-500'}`} title="Tablet View"><Tablet size={18} /></button>
                        <button onClick={() => setViewMode('mobile')} className={`p-1.5 rounded ${viewMode === 'mobile' ? 'bg-white shadow' : 'text-gray-500'}`} title="Mobile View"><Smartphone size={18} /></button>

                        <div className="w-px h-6 bg-gray-300 mx-1" />

                        {/* Theme Toggle */}
                        <button
                            onClick={() => setPreviewTheme(t => t === 'light' ? 'dark' : 'light')}
                            className={`p-1.5 rounded flex items-center gap-2 ${previewTheme === 'dark' ? 'bg-slate-800 text-white shadow' : 'bg-white text-yellow-500 shadow'}`}
                            title="Toggle Light/Dark Mode"
                        >
                            {previewTheme === 'light' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        <select
                            value={targetPageId}
                            onChange={(e) => setTargetPageId(e.target.value)}
                            className="border rounded-md px-3 py-2 text-sm bg-gray-50 focus:ring-2 focus:ring-[var(--matte-blue)] outline-none w-48"
                        >
                            {pages.map(page => (
                                <option key={page.id} value={page.id}>Add to: {page.title}</option>
                            ))}
                        </select>
                        <button
                            onClick={handleAddSection}
                            disabled={isAdding}
                            className="px-6 py-2 bg-[var(--matte-blue)] text-white rounded-lg font-bold hover:bg-[var(--matte-blue-hover)] transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
                        >
                            {isAdding ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
                            Add Section
                        </button>
                    </div>
                </div>
            )}

            <div className="flex-1 flex overflow-hidden">
                {SECTION_CATEGORIES.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                        <Monitor size={48} className="mb-4 opacity-50" />
                        <h3 className="text-xl font-bold text-gray-600">No Section Templates</h3>
                        <p>The section library is currently empty.</p>
                    </div>
                ) : (
                    <>
                        {/* Mode 1: Section Browser (When nothing selected) */}
                        {!selectedSectionType && (
                            <div className="flex w-full h-full">
                                {/* Sidebar Categories */}
                                <div className="w-64 border-r bg-white flex flex-col overflow-y-auto">
                                    <div className="p-4 font-bold text-gray-800 border-b">Section Library</div>
                                    {SECTION_CATEGORIES.map(category => (
                                        <button
                                            key={category.id}
                                            onClick={() => setActiveCategory(category.id)}
                                            className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${activeCategory === category.id
                                                ? 'bg-[var(--matte-blue)]/5 text-[var(--matte-blue)] border-r-2 border-[var(--matte-blue)] font-medium'
                                                : 'text-gray-600 hover:bg-gray-50'
                                                }`}
                                        >
                                            <category.icon size={18} />
                                            {category.label}
                                        </button>
                                    ))}
                                </div>

                                {/* Grid List */}
                                <div className="flex-1 p-8 overflow-y-auto bg-gray-50/50">
                                    <h2 className="text-2xl font-bold mb-6 text-gray-800">
                                        {SECTION_CATEGORIES.find(c => c.id === activeCategory)?.label}
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                        {activeSections.map(section => (
                                            <button
                                                key={section.type}
                                                onClick={() => handleSelectSection(section.type)}
                                                className="flex flex-col text-left bg-white rounded-xl border hover:border-[var(--matte-blue)] hover:shadow-lg transition-all overflow-hidden group h-64"
                                            >
                                                <div className="flex-1 bg-gray-100 relative overflow-hidden">
                                                    {/* Mini Preview Thumbnail */}
                                                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 opacity-50 bg-white">
                                                        {(section as any).preview_image_url ? (
                                                            <img
                                                                src={(section as any).preview_image_url}
                                                                alt={section.label}
                                                                className="w-full h-full object-cover object-top opacity-100"
                                                            />
                                                        ) : (
                                                            <Monitor size={48} />
                                                        )}
                                                    </div>
                                                    <div className="absolute inset-0 bg-[var(--matte-blue)]/0 group-hover:bg-[var(--matte-blue)]/5 transition-colors" />
                                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-black/50 to-transparent flex justify-center pb-6">
                                                        <span className="text-white font-bold text-sm bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">Click to Preview & Configure</span>
                                                    </div>
                                                </div>
                                                <div className="p-4 border-t">
                                                    <h3 className="font-bold text-gray-900 group-hover:text-[var(--matte-blue)] transition-colors">{section.label}</h3>
                                                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{section.description}</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Mode 2: Split View (Editor + Live Preview) */}
                        {selectedSectionType && (
                            <div className="flex w-full h-full">
                                {/* Main Preview Area - Visual Editor */}
                                <div className="flex-1 bg-gray-200/50 relative overflow-hidden flex flex-col items-center">
                                    <div className="flex-1 w-full overflow-y-auto p-4 flex justify-center">
                                        <iframe
                                            ref={(el) => {
                                                if (el) {
                                                    // Send initial data when iframe loads
                                                    el.onload = () => {
                                                        el.contentWindow?.postMessage({
                                                            type: 'UPDATE_SECTION',
                                                            payload: { ...activeSections.find(s => s.type === selectedSectionType), content: editedContent }
                                                        }, '*')
                                                        el.contentWindow?.postMessage({ type: 'UPDATE_THEME', payload: previewTheme }, '*')
                                                    }
                                                }
                                            }}
                                            src="/builder-preview"
                                            title="Page Builder Preview"
                                            className="bg-white shadow-2xl transition-all duration-300 min-h-[600px] border-0"
                                            style={{
                                                width: previewWidth,
                                                height: '100%',
                                                // Mobile/Tablet simulation scaling if needed, 
                                                // but for now native iframe width is best for true media queries.
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Notification Toast */}
                        {message && (
                            <div className={`fixed bottom-8 right-8 px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-50 animate-in slide-in-from-bottom-5 ${message.type === 'success' ? 'bg-[var(--matte-green)] text-white' : 'bg-red-600 text-white'
                                }`}>
                                {message.type === 'success' ? <Check size={20} /> : <X size={20} />}
                                <span className="font-medium">{message.text}</span>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}
