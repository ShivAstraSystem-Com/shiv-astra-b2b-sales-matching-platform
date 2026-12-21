'use client'

import { useState } from 'react'
import { ImageUpload } from '@/app/components/admin/image-upload'
import { Plus, Trash2, GripVertical, Settings, Palette } from 'lucide-react'
import { StyleEditor } from './style-editor'
import { FontSelector } from './font-selector'

// --- Types ---
export type EditorProps = {
    content: any
    onChange: (newContent: any) => void
}

// --- Wrapper with Tabs ---
export function EditorWrapper({ children, content, onChange }: { children: React.ReactNode } & EditorProps) {
    const [activeTab, setActiveTab] = useState<'content' | 'style'>('content')

    const handleStyleChange = (newStyle: any) => {
        onChange({ ...content, style: newStyle })
    }

    return (
        <div className="flex flex-col h-full">
            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-6">
                <button
                    onClick={() => setActiveTab('content')}
                    className={`flex-1 py-2 text-sm font-medium border-b-2 transition-colors flex items-center justify-center gap-2 ${activeTab === 'content' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <Settings size={16} /> Content
                </button>
                <button
                    onClick={() => setActiveTab('style')}
                    className={`flex-1 py-2 text-sm font-medium border-b-2 transition-colors flex items-center justify-center gap-2 ${activeTab === 'style' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <Palette size={16} /> Style & Motion
                </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto pr-2">
                {activeTab === 'content' ? (
                    <div className="animate-in fade-in slide-in-from-left-2 duration-200">
                        {children}
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-right-2 duration-200">
                        <StyleEditor style={content.style || {}} onChange={handleStyleChange} />
                    </div>
                )}
            </div>
        </div>
    )
}

// --- Hero Editor ---
export function HeroEditor({ content, onChange }: EditorProps) {
    const handleChange = (key: string, value: any) => {
        onChange({ ...content, [key]: value })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                        <input
                            type="text"
                            value={content.headline || ''}
                            onChange={e => handleChange('headline', e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>
                    <FontSelector
                        value={content.headlineFont}
                        onChange={v => handleChange('headlineFont', v)}
                        className="w-1/3"
                    />
                </div>
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Subheadline</label>
                        <textarea
                            value={content.subheadline || ''}
                            onChange={e => handleChange('subheadline', e.target.value)}
                            className="w-full px-3 py-2 border rounded h-20"
                        />
                    </div>
                    <FontSelector
                        value={content.subheadlineFont}
                        onChange={v => handleChange('subheadlineFont', v)}
                        className="w-1/3"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">CTA Text</label>
                        <input
                            type="text"
                            value={content.ctaText || ''}
                            onChange={e => handleChange('ctaText', e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                        />
                        <FontSelector
                            value={content.ctaFont}
                            onChange={v => handleChange('ctaFont', v)}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">CTA Link</label>
                        <input
                            type="text"
                            value={content.ctaLink || ''}
                            onChange={e => handleChange('ctaLink', e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Background Image</label>
                    <ImageUpload
                        label="Background Image"
                        name="hero-bg"
                        onUrlChange={(url) => handleChange('backgroundImage', url)}
                        defaultValue={content.backgroundImage}
                    />
                </div>
            </div>
        </EditorWrapper>
    )
}

// --- Features Editor ---
export function FeaturesEditor({ content, onChange }: EditorProps) {
    const features = content.features || []

    const updateFeature = (index: number, key: string, value: any) => {
        const newFeatures = [...features]
        newFeatures[index] = { ...newFeatures[index], [key]: value }
        onChange({ ...content, features: newFeatures })
    }

    const addFeature = () => {
        onChange({ ...content, features: [...features, { title: 'New Feature', description: '', icon: 'Star' }] })
    }

    const removeFeature = (index: number) => {
        const newFeatures = features.filter((_: any, i: number) => i !== index)
        onChange({ ...content, features: newFeatures })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div className="space-y-4">
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                            <input
                                type="text"
                                value={content.headline || content.title || ''} // Fallback to title if headline missing
                                onChange={e => onChange({ ...content, headline: e.target.value })}
                                className="w-full px-3 py-2 border rounded"
                            />
                        </div>
                        <FontSelector
                            value={content.headlineFont}
                            onChange={v => onChange({ ...content, headlineFont: v })}
                            className="w-1/3"
                        />
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Subheadline</label>
                            <textarea
                                value={content.subheadline || ''}
                                onChange={e => onChange({ ...content, subheadline: e.target.value })}
                                className="w-full px-3 py-2 border rounded h-20"
                            />
                        </div>
                        <FontSelector
                            value={content.subheadlineFont}
                            onChange={v => onChange({ ...content, subheadlineFont: v })}
                            className="w-1/3"
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">Feature List</label>
                    {features.map((feature: any, index: number) => (
                        <div key={index} className="border p-3 rounded bg-gray-50 relative group">
                            <button
                                onClick={() => removeFeature(index)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="grid gap-3">
                                <input
                                    type="text"
                                    placeholder="Feature Title"
                                    value={feature.title || ''}
                                    onChange={e => updateFeature(index, 'title', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-sm font-medium"
                                />
                                <textarea
                                    placeholder="Description"
                                    value={feature.description || ''}
                                    onChange={e => updateFeature(index, 'description', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-sm h-16"
                                />
                                <input
                                    type="text"
                                    placeholder="Icon Name (e.g. Star, Zap)"
                                    value={feature.icon || ''}
                                    onChange={e => updateFeature(index, 'icon', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-xs font-mono"
                                />
                            </div>
                        </div>
                    ))}
                    <button
                        onClick={addFeature}
                        className="w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors"
                    >
                        <Plus size={16} /> Add Feature
                    </button>
                </div>
            </div>
        </EditorWrapper>
    )
}

// --- Generic Fallback Editor ---
export function JsonEditor({ content, onChange }: EditorProps) {
    const [jsonStr, setJsonStr] = useState(JSON.stringify(content, null, 2))

    // Local state to prevent cursor jumping
    const handleChange = (val: string) => {
        setJsonStr(val)
        try {
            onChange(JSON.parse(val))
        } catch { }
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="flex flex-col h-full">
                <label className="text-xs font-semibold text-gray-500 mb-1">Raw Configuration (JSON)</label>
                <textarea
                    className="flex-1 w-full p-2 font-mono text-sm border rounded bg-gray-50 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
                    value={jsonStr}
                    onChange={e => handleChange(e.target.value)}
                />
            </div>
        </EditorWrapper>
    )
}
