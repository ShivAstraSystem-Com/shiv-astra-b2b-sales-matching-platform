'use client'

import { useState, useEffect } from 'react'
import { Plus, Trash2, ChevronUp, ChevronDown, CornerDownRight } from 'lucide-react'

export interface MenuItem {
    id: string
    label: string
    type: 'page' | 'custom'
    value: string // slug or url
    pageId?: string // Link to dynamic page ID
    children?: MenuItem[]
    isOpen?: boolean // for UI toggling
}

interface MenuEditorProps {
    initialData: MenuItem[]
    pages: any[]
    onChange: (data: MenuItem[]) => void
}

// Helper: BufferedInput to prevent focus loss
function BufferedInput({ value, onCommit, ...props }: { value: string, onCommit: (val: string) => void } & React.InputHTMLAttributes<HTMLInputElement>) {
    const [local, setLocal] = useState(value);
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        if (!isFocused) setLocal(value);
    }, [value, isFocused]);

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(false);
        if (local !== value) onCommit(local);
        if (props.onBlur) props.onBlur(e);
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') e.currentTarget.blur();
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

export function MenuEditor({ initialData, pages, onChange }: MenuEditorProps) {
    const [items, setItems] = useState<MenuItem[]>(initialData || [])
    const [newItemLabel, setNewItemLabel] = useState('')
    const [newItemType, setNewItemType] = useState<'page' | 'custom'>('page')
    const [newItemValue, setNewItemValue] = useState('')
    const [newItemPageId, setNewItemPageId] = useState('')

    useEffect(() => {
        onChange(items)
    }, [items])

    const addItem = () => {
        if (!newItemLabel || !newItemValue) return

        const newItem: MenuItem = {
            id: Math.random().toString(36).substr(2, 9),
            label: newItemLabel,
            type: newItemType,
            value: newItemValue,
            pageId: newItemType === 'page' ? newItemPageId : undefined,
            children: []
        }

        setItems([...items, newItem])
        setNewItemLabel('')
        setNewItemValue('')
        setNewItemPageId('')
    }

    const ItemList = ({ list, onChangeList, depth = 0 }: { list: MenuItem[], onChangeList: (l: MenuItem[]) => void, depth?: number }) => {
        if (!list) return null;

        const onMove = (idx: number, dir: 'up' | 'down') => {
            const newList = [...list]
            if (dir === 'up' && idx > 0) {
                [newList[idx], newList[idx - 1]] = [newList[idx - 1], newList[idx]]
            } else if (dir === 'down' && idx < newList.length - 1) {
                [newList[idx], newList[idx + 1]] = [newList[idx + 1], newList[idx]]
            }
            onChangeList(newList)
        }

        const onDelete = (idx: number) => {
            const newList = [...list]
            newList.splice(idx, 1)
            onChangeList(newList)
        }

        const onUpdate = (idx: number, newItem: MenuItem) => {
            const newList = [...list]
            newList[idx] = newItem
            onChangeList(newList)
        }

        return (
            <div className="space-y-2">
                {list.map((item, idx) => (
                    <div key={item.id} className="border rounded bg-white relative group">
                        {/* ROW EDITOR */}
                        <div className="flex flex-wrap items-center gap-2 p-2 relative bg-gray-50/50">
                            {/* Drag Handles */}
                            <div className="flex flex-col gap-0.5 text-gray-400 mr-1">
                                <button type="button" onClick={() => onMove(idx, 'up')} disabled={idx === 0} className="hover:text-black disabled:opacity-20 flex items-center justify-center p-0.5"><ChevronUp size={12} /></button>
                                <button type="button" onClick={() => onMove(idx, 'down')} disabled={idx === list.length - 1} className="hover:text-black disabled:opacity-20 flex items-center justify-center p-0.5"><ChevronDown size={12} /></button>
                            </div>

                            {/* Label - Using BufferedInput */}
                            <div className="flex-1 min-w-[120px]">
                                <BufferedInput
                                    value={item.label}
                                    onCommit={(val) => onUpdate(idx, { ...item, label: val })}
                                    className="w-full border rounded p-1 text-sm font-medium bg-white focus:ring-1 focus:ring-blue-200 outline-none"
                                    placeholder="Label"
                                />
                            </div>

                            {/* Type Selector */}
                            <div className="w-24">
                                <select
                                    value={item.type}
                                    onChange={(e) => {
                                        const newType = e.target.value as 'page' | 'custom';
                                        onUpdate(idx, { ...item, type: newType, value: '', pageId: '' })
                                    }}
                                    className="w-full border rounded p-1 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-200"
                                >
                                    <option value="page">Page</option>
                                    <option value="custom">Link</option>
                                </select>
                            </div>

                            {/* Destination Editor */}
                            <div className="flex-[2] min-w-[150px]">
                                {item.type === 'page' ? (
                                    <select
                                        value={item.pageId || ''}
                                        onChange={(e) => {
                                            const pId = e.target.value;
                                            const page = pages.find(p => p.id === pId);
                                            if (page) {
                                                onUpdate(idx, {
                                                    ...item,
                                                    pageId: pId,
                                                    value: `/${page.slug}`,
                                                    label: item.label === 'New Child' || item.label === 'New Sub-item' ? page.title : item.label
                                                })
                                            }
                                        }}
                                        className="w-full border rounded p-1 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-200"
                                    >
                                        <option value="">Select Page...</option>
                                        {pages.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                                    </select>
                                ) : (
                                    <BufferedInput
                                        value={item.value}
                                        onCommit={(val) => onUpdate(idx, { ...item, value: val })}
                                        className="w-full border rounded p-1 text-xs bg-white font-mono text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-200"
                                        placeholder="https://"
                                    />
                                )}
                            </div>

                            {/* Delete */}
                            <button type="button" onClick={() => onDelete(idx)} className="text-gray-400 hover:text-red-600 p-1 ml-1"><Trash2 size={16} /></button>
                        </div>

                        {/* Children Area */}
                        <div className="pl-8 pr-2 pb-2">
                            <ItemList
                                list={item.children || []}
                                onChangeList={(newChildren) => onUpdate(idx, { ...item, children: newChildren })}
                                depth={depth + 1}
                            />

                            {/* Add Child Button */}
                            {depth < 3 && (
                                <div className="mt-2 pl-2 border-l-2 border-dashed border-gray-200">
                                    <button
                                        type="button"
                                        onClick={() => onUpdate(idx, {
                                            ...item,
                                            children: [...(item.children || []), {
                                                id: Math.random().toString(36).substr(2, 9),
                                                label: 'New Sub-item',
                                                type: 'page',
                                                value: '',
                                                children: []
                                            }]
                                        })}
                                        className="text-xs text-blue-600 flex items-center gap-1 hover:underline font-medium"
                                    >
                                        <CornerDownRight size={12} /> Add Sub-item
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <div className="flex gap-2 items-end bg-slate-50 p-3 rounded">
                <div className="flex-1">
                    <label className="block text-xs font-bold mb-1">Label</label>
                    <input value={newItemLabel} onChange={e => setNewItemLabel(e.target.value)} placeholder="e.g. Home" className="w-full border rounded p-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-200" />
                </div>
                <div className="flex-1">
                    <label className="block text-xs font-bold mb-1">Type</label>
                    <select value={newItemType} onChange={(e: any) => setNewItemType(e.target.value)} className="w-full border rounded p-1 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-200">
                        <option value="page">Existing Page</option>
                        <option value="custom">Custom URL</option>
                    </select>
                </div>
                <div className="flex-[2]">
                    <label className="block text-xs font-bold mb-1">Destination</label>
                    {newItemType === 'page' ? (
                        <select
                            value={newItemPageId}
                            onChange={e => {
                                const pId = e.target.value;
                                const page = pages.find(p => p.id === pId);
                                if (page) {
                                    setNewItemPageId(pId);
                                    setNewItemValue(`/${page.slug}`);
                                    setNewItemLabel(page.title);
                                } else {
                                    setNewItemPageId('');
                                    setNewItemValue('');
                                    setNewItemLabel('');
                                }
                            }}
                            className="w-full border rounded p-1 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-200"
                        >
                            <option value="">Select Page...</option>
                            {pages.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                        </select>
                    ) : (
                        <input value={newItemValue} onChange={e => setNewItemValue(e.target.value)} placeholder="https://..." className="w-full border rounded p-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-200" />
                    )}
                </div>
                <button type="button" onClick={addItem} className="bg-black text-white p-1.5 rounded hover:bg-gray-800"><Plus size={20} /></button>
            </div>

            <ItemList list={items} onChangeList={setItems} />
        </div>
    )
}
