'use client'

import React from 'react'
import { SectionDefinition } from '@/components/section-kit/types'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ImageUpload } from '@/app/components/admin/image-upload'
import { Trash2 } from 'lucide-react'

interface ContentControlsProps {
    schema: SectionDefinition['schema']
    content: any
    onChange: (field: string, value: any) => void
}

export function ContentControls({ schema, content, onChange }: ContentControlsProps) {
    if (!schema || Object.keys(schema).length === 0) {
        return <div className="p-4 text-sm text-gray-500 text-center">No content fields defined for this section.</div>
    }

    const isLongText = (key: string) => {
        const lower = key.toLowerCase();
        return lower.includes('description') ||
            lower.includes('subtitle') ||
            lower.includes('content') ||
            lower.includes('bio') ||
            lower.includes('review') ||
            lower.includes('message') ||
            lower.includes('caption') ||
            lower.includes('note') ||
            lower.includes('footer');
    }

    return (
        <div className="space-y-6 p-4">
            {Object.entries(schema).map(([key, field]) => {
                const value = content[key] ?? field.default ?? ''

                switch (field.type) {
                    case 'text':
                        const useTextarea = isLongText(key);
                        return (
                            <div key={key} className="space-y-2">
                                <Label className="text-xs font-semibold text-gray-500 uppercase">{field.label || key}</Label>
                                {useTextarea ? (
                                    <Textarea
                                        value={value}
                                        onChange={(e) => onChange(key, e.target.value)}
                                        className="text-sm bg-white"
                                        rows={3}
                                    />
                                ) : (
                                    <Input
                                        value={value}
                                        onChange={(e) => onChange(key, e.target.value)}
                                        className="text-sm bg-white"
                                    />
                                )}
                            </div>
                        )

                    case 'image':
                        return (
                            <ImageUpload
                                key={key}
                                label={field.label || key}
                                value={value}
                                onUrlChange={(url) => onChange(key, url)}
                            />
                        )

                    case 'boolean':
                        return (
                            <div key={key} className="flex items-center justify-between">
                                <Label>{field.label || key}</Label>
                                <Switch
                                    checked={!!value}
                                    onCheckedChange={(checked) => onChange(key, checked)}
                                />
                            </div>
                        )

                    case 'link':
                        return (
                            <div key={key} className="space-y-2">
                                <Label>{field.label || key}</Label>
                                <Input
                                    value={value}
                                    onChange={(e) => onChange(key, e.target.value)}
                                    placeholder="https://..."
                                    className="text-sm bg-white"
                                />
                            </div>
                        )

                    case 'repeater':
                        const list = Array.isArray(value) ? value : [];
                        const itemSchema = field.itemSchema;

                        return (
                            <div key={key} className="space-y-3 border-t pt-4">
                                <div className="flex items-center justify-between">
                                    <Label className="text-sm font-bold text-gray-700">{field.label || key} ({list.length})</Label>
                                    <button
                                        onClick={() => {
                                            // Initialize new item based on schema type
                                            let newItem: any = "New Item";
                                            if (itemSchema) {
                                                newItem = {};
                                                // Pre-fill defaults if object
                                                Object.entries(itemSchema).forEach(([k, f]) => {
                                                    newItem[k] = f.default ?? '';
                                                });
                                            }
                                            const newList = [...list, newItem];
                                            onChange(key, newList);
                                        }}
                                        className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 font-medium"
                                    >
                                        + Add Item
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {list.map((item: any, i: number) => (
                                        <div key={i} className="group border rounded-lg bg-gray-50/50 relative overflow-hidden">
                                            {/* Item Header / Delete */}
                                            <div className="absolute right-2 top-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => {
                                                        const newList = list.filter((_, idx) => idx !== i);
                                                        onChange(key, newList);
                                                    }}
                                                    className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"
                                                    title="Delete Item"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>

                                            <div className="p-3">
                                                {itemSchema ? (
                                                    // RECURSIVE RENDER for Object Items
                                                    <div className="pl-2 border-l-2 border-slate-200 space-y-4">
                                                        {/* 
                                                            Recursively render ContentControls for this item 
                                                            We construct a mini-onChange specifically for this item index
                                                        */}
                                                        <ContentControls
                                                            schema={itemSchema}
                                                            content={item || {}}
                                                            onChange={(subField, subValue) => {
                                                                const newList = [...list];
                                                                // Ensure object exists
                                                                if (typeof newList[i] !== 'object') newList[i] = {};
                                                                newList[i] = { ...newList[i], [subField]: subValue };
                                                                onChange(key, newList);
                                                            }}
                                                        />
                                                    </div>
                                                ) : (
                                                    // Simple String Item
                                                    <Input
                                                        value={typeof item === 'string' ? item : JSON.stringify(item)}
                                                        onChange={(e) => {
                                                            const newList = [...list];
                                                            newList[i] = e.target.value;
                                                            onChange(key, newList);
                                                        }}
                                                        className="text-sm bg-white h-8 w-full pr-8"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                    {list.length === 0 && (
                                        <div className="text-center py-4 bg-gray-50 border border-dashed rounded text-xs text-gray-400">
                                            No items yet.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )

                    default:
                        return null
                }
            })}
        </div>
    )
}
