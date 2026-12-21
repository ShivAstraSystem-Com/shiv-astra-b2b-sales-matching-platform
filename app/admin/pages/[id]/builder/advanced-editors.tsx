'use client'

import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { ImageUpload } from '@/app/components/admin/image-upload'
import { EditorWrapper, EditorProps } from './section-editors'

// --- Webinar Editor ---
export function WebinarEditor({ content, onChange }: EditorProps) {
    const handleChange = (key: string, value: any) => {
        onChange({ ...content, [key]: value })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                    <input
                        type="text"
                        value={content.title || ''}
                        onChange={e => handleChange('title', e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                        placeholder="e.g. AI Masterclass 2025"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
                    <input
                        type="datetime-local"
                        value={content.date || ''}
                        onChange={e => handleChange('date', e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        value={content.description || ''}
                        onChange={e => handleChange('description', e.target.value)}
                        className="w-full px-3 py-2 border rounded h-24"
                        placeholder="Join us for an exclusive webinar..."
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Registration Link (CTA)</label>
                    <input
                        type="text"
                        value={content.ctaLink || ''}
                        onChange={e => handleChange('ctaLink', e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                        placeholder="https://zoom.us/..."
                    />
                </div>
                <div>
                    <ImageUpload
                        name="webinar-hero"
                        label="Event Image"
                        onUrlChange={(url) => handleChange('image', url)}
                        defaultValue={content.image}
                    />
                </div>
            </div>
        </EditorWrapper>
    )
}

// --- Resource Library Editor ---
export function ResourceLibraryEditor({ content, onChange }: EditorProps) {
    const resources = content.resources || []

    const updateResource = (index: number, key: string, value: any) => {
        const newResources = [...resources]
        newResources[index] = { ...newResources[index], [key]: value }
        onChange({ ...content, resources: newResources })
    }

    const addResource = () => {
        onChange({ ...content, resources: [...resources, { title: 'New Resource', type: 'PDF', link: '#' }] })
    }

    const removeResource = (index: number) => {
        const newResources = resources.filter((_: any, i: number) => i !== index)
        onChange({ ...content, resources: newResources })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
                    <input
                        type="text"
                        value={content.title || ''}
                        onChange={e => onChange({ ...content, title: e.target.value })}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">Resources</label>
                    {resources.map((res: any, index: number) => (
                        <div key={index} className="border p-3 rounded bg-gray-50 relative group">
                            <button
                                onClick={() => removeResource(index)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="grid gap-3">
                                <input
                                    type="text"
                                    placeholder="Resource Title"
                                    value={res.title || ''}
                                    onChange={e => updateResource(index, 'title', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-sm font-medium"
                                />
                                <div className="grid grid-cols-2 gap-2">
                                    <select
                                        value={res.type || 'PDF'}
                                        onChange={e => updateResource(index, 'type', e.target.value)}
                                        className="w-full px-2 py-1 border rounded text-xs"
                                    >
                                        <option value="PDF">PDF Guide</option>
                                        <option value="Video">Video</option>
                                        <option value="Template">Template</option>
                                    </select>
                                    <input
                                        type="text"
                                        placeholder="Download Link"
                                        value={res.link || ''}
                                        onChange={e => updateResource(index, 'link', e.target.value)}
                                        className="w-full px-2 py-1 border rounded text-xs"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    <button
                        onClick={addResource}
                        className="w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors"
                    >
                        <Plus size={16} /> Add Resource
                    </button>
                </div>
            </div>
        </EditorWrapper>
    )
}

// --- Referral Program Editor ---
export function ReferralProgramEditor({ content, onChange }: EditorProps) {
    const handleChange = (key: string, value: any) => {
        onChange({ ...content, [key]: value })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                    <input
                        type="text"
                        value={content.headline || ''}
                        onChange={e => handleChange('headline', e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Invite Friends, Earn Rewards"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        value={content.description || ''}
                        onChange={e => handleChange('description', e.target.value)}
                        className="w-full px-3 py-2 border rounded h-24"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Reward Details</label>
                    <input
                        type="text"
                        value={content.reward || ''}
                        onChange={e => handleChange('reward', e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                        placeholder="e.g. Earn ₹500 per referral"
                    />
                </div>
            </div>
        </EditorWrapper>
    )
}

// --- Affiliate Showcase Editor ---
export function AffiliateShowcaseEditor({ content, onChange }: EditorProps) {
    const partners = content.partners || []

    const updatePartner = (index: number, key: string, value: any) => {
        const newPartners = [...partners]
        newPartners[index] = { ...newPartners[index], [key]: value }
        onChange({ ...content, partners: newPartners })
    }

    const addPartner = () => {
        onChange({ ...content, partners: [...partners, { name: 'Partner Name', logo: '', link: '#' }] })
    }

    const removePartner = (index: number) => {
        const newPartners = partners.filter((_: any, i: number) => i !== index)
        onChange({ ...content, partners: newPartners })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
                    <input
                        type="text"
                        value={content.title || ''}
                        onChange={e => onChange({ ...content, title: e.target.value })}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">Affiliate Partners</label>
                    {partners.map((partner: any, index: number) => (
                        <div key={index} className="border p-3 rounded bg-gray-50 relative group">
                            <button
                                onClick={() => removePartner(index)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="space-y-2">
                                <input
                                    type="text"
                                    placeholder="Partner Name"
                                    value={partner.name || ''}
                                    onChange={e => updatePartner(index, 'name', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-sm font-medium"
                                />
                                <input
                                    type="text"
                                    placeholder="Affiliate Link"
                                    value={partner.link || ''}
                                    onChange={e => updatePartner(index, 'link', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-xs"
                                />
                                <ImageUpload
                                    name={`partner-logo-${index}`}
                                    label="Partner Logo"
                                    onUrlChange={(url) => updatePartner(index, 'logo', url)}
                                    defaultValue={partner.logo}
                                />
                            </div>
                        </div>
                    ))}
                    <button
                        onClick={addPartner}
                        className="w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors"
                    >
                        <Plus size={16} /> Add Partner
                    </button>
                </div>
            </div>
        </EditorWrapper>
    )
}

// --- Product Roadmap Editor ---
export function RoadmapEditor({ content, onChange }: EditorProps) {
    const items = content.items || []

    const updateItem = (index: number, key: string, value: any) => {
        const newItems = [...items]
        newItems[index] = { ...newItems[index], [key]: value }
        onChange({ ...content, items: newItems })
    }

    const addItem = () => {
        onChange({ ...content, items: [...items, { title: 'New Milestone', status: 'planned', date: 'Q1' }] })
    }

    const removeItem = (index: number) => {
        const newItems = items.filter((_: any, i: number) => i !== index)
        onChange({ ...content, items: newItems })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Roadmap Title</label>
                    <input
                        type="text"
                        value={content.title || ''}
                        onChange={e => onChange({ ...content, title: e.target.value })}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">Milestones</label>
                    {items.map((item: any, index: number) => (
                        <div key={index} className="border p-3 rounded bg-gray-50 relative group">
                            <button
                                onClick={() => removeItem(index)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="grid gap-3">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Milestone Title"
                                        value={item.title || ''}
                                        onChange={e => updateItem(index, 'title', e.target.value)}
                                        className="flex-1 px-2 py-1 border rounded text-sm font-medium"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Time (e.g. Q1)"
                                        value={item.date || ''}
                                        onChange={e => updateItem(index, 'date', e.target.value)}
                                        className="w-20 px-2 py-1 border rounded text-sm text-center"
                                    />
                                </div>
                                <select
                                    value={item.status || 'planned'}
                                    onChange={e => updateItem(index, 'status', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-xs"
                                >
                                    <option value="done">Completed</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="planned">Planned</option>
                                </select>
                            </div>
                        </div>
                    ))}
                    <button
                        onClick={addItem}
                        className="w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors"
                    >
                        <Plus size={16} /> Add Milestone
                    </button>
                </div>
            </div>
        </EditorWrapper>
    )
}

// --- Community Forum Editor ---
export function CommunityForumEditor({ content, onChange }: EditorProps) {
    const handleChange = (key: string, value: any) => {
        onChange({ ...content, [key]: value })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                    <input
                        type="text"
                        value={content.headline || ''}
                        onChange={e => handleChange('headline', e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Join our Community"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subtext</label>
                    <textarea
                        value={content.subtext || ''}
                        onChange={e => handleChange('subtext', e.target.value)}
                        className="w-full px-3 py-2 border rounded h-20"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Community Link (Discord/Circle)</label>
                    <input
                        type="text"
                        value={content.link || ''}
                        onChange={e => handleChange('link', e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
            </div>
        </EditorWrapper>
    )
}
