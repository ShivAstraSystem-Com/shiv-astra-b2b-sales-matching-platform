'use client'

import { useState, useEffect, useRef } from 'react'

interface SeoEditorProps {
    page: any
    onChange: (field: string, value: string) => void
}

export function SeoEditor({ page, onChange }: SeoEditorProps) {
    return (
        <div className="space-y-6 pt-2">
            <div>
                <h3 className="text-sm font-medium text-gray-900 mb-1">Search Engine Optimization</h3>
                <p className="text-xs text-gray-500 mb-4">
                    Configure how this page appears in search results and browser tabs.
                </p>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Meta Title (Browser Title)</label>
                        <BufferedInput
                            value={page.metaTitle || ''}
                            onCommit={(val) => onChange('metaTitle', val)}
                            className="block w-full rounded border-gray-300 shadow-sm border p-2 text-sm"
                            placeholder={page.title || 'Page Title'}
                        />
                        <p className="text-[10px] text-gray-400 mt-1">Recommended length: 50-60 characters</p>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Meta Description</label>
                        <BufferedTextarea
                            rows={3}
                            value={page.metaDescription || ''}
                            onCommit={(val) => onChange('metaDescription', val)}
                            className="block w-full rounded border-gray-300 shadow-sm border p-2 text-sm"
                            placeholder="Brief summary of the page content..."
                        />
                        <p className="text-[10px] text-gray-400 mt-1">Recommended length: 150-160 characters</p>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Focus Keywords</label>
                        <BufferedInput
                            value={page.keywords || ''}
                            onCommit={(val) => onChange('keywords', val)}
                            className="block w-full rounded border-gray-300 shadow-sm border p-2 text-sm"
                            placeholder="comma, separated, keywords"
                        />
                    </div>


                    <div className="pt-6 border-t">
                        <label className="block text-xs font-medium text-gray-700 mb-1">URL Slug</label>
                        <div className="flex items-center">
                            <span className="text-xs text-gray-400 bg-gray-50 border border-r-0 border-gray-300 rounded-l p-2">/</span>
                            <BufferedInput
                                value={page.slug || ''}
                                onCommit={(val) => onChange('slug', val)}
                                className="block w-full rounded-r border-gray-300 shadow-sm border p-2 text-sm"
                            />
                        </div>
                        <p className="text-[10px] text-yellow-600 mt-1">Warning: Changing slug will break existing links.</p>
                    </div>

                    <div className="pt-6 border-t">
                        <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">Social Sharing (OpenGraph)</h4>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">OG Title</label>
                                <BufferedInput
                                    value={page.ogTitle || ''}
                                    onCommit={(val) => onChange('ogTitle', val)}
                                    className="block w-full rounded border-gray-300 shadow-sm border p-2 text-sm"
                                    placeholder={page.metaTitle || page.title}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">OG Description</label>
                                <BufferedTextarea
                                    rows={2}
                                    value={page.ogDescription || ''}
                                    onCommit={(val) => onChange('ogDescription', val)}
                                    className="block w-full rounded border-gray-300 shadow-sm border p-2 text-sm"
                                    placeholder={page.metaDescription || "Description..."}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">OG Image URL</label>
                                <BufferedInput
                                    value={page.ogImage || ''}
                                    onCommit={(val) => onChange('ogImage', val)}
                                    className="block w-full rounded border-gray-300 shadow-sm border p-2 text-sm"
                                    placeholder="https://..."
                                />
                                {page.ogImage && (
                                    <div className="mt-2 text-xs text-gray-500">
                                        Preview available
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t">
                        <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">Twitter Card</h4>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Card Type</label>
                                <select
                                    value={page.twitterCard || 'summary_large_image'}
                                    onChange={(e) => onChange('twitterCard', e.target.value)}
                                    className="block w-full rounded border-gray-300 shadow-sm border p-2 text-sm"
                                >
                                    <option value="summary_large_image">Summary Large Image</option>
                                    <option value="summary">Summary</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Twitter Image URL</label>
                                <BufferedInput
                                    value={page.twitterImage || ''}
                                    onCommit={(val) => onChange('twitterImage', val)}
                                    className="block w-full rounded border-gray-300 shadow-sm border p-2 text-sm"
                                    placeholder="https://..."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// --- Helper Components ---

function BufferedInput({ value, onCommit, ...props }: { value: string, onCommit: (val: string) => void } & React.InputHTMLAttributes<HTMLInputElement>) {
    const [local, setLocal] = useState(value);
    const [isFocused, setIsFocused] = useState(false);

    // Sync from props only if not focused (to allow external updates but prevent overwrite while typing)
    // Or simpler: Always sync if props change to something DIFFERENT than what we have, 
    // BUT if we are focused and typing, we usually trust local.
    // Ideally: Sync if props change significantly? 
    // Simplest fix for "random jumps": Sync only when NOT focused.
    useEffect(() => {
        if (!isFocused) {
            setLocal(value);
        }
    }, [value, isFocused]);

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(false);
        if (local !== value) {
            onCommit(local);
        }
        if (props.onBlur) props.onBlur(e);
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.currentTarget.blur();
        }
        if (props.onKeyDown) props.onKeyDown(e);
    }

    return (
        <input
            {...props}
            value={local}
            onFocus={(e) => { setIsFocused(true); if (props.onFocus) props.onFocus(e); }}
            onChange={(e) => setLocal(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
        />
    )
}

function BufferedTextarea({ value, onCommit, ...props }: { value: string, onCommit: (val: string) => void } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
    const [local, setLocal] = useState(value);
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        if (!isFocused) {
            setLocal(value);
        }
    }, [value, isFocused]);

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
        setIsFocused(false);
        if (local !== value) {
            onCommit(local);
        }
        if (props.onBlur) props.onBlur(e);
    }

    return (
        <textarea
            {...props}
            value={local}
            onFocus={(e) => { setIsFocused(true); if (props.onFocus) props.onFocus(e); }}
            onChange={(e) => setLocal(e.target.value)}
            onBlur={handleBlur}
        />
    )
}
