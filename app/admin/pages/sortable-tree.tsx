'use client'

import React, { useMemo, useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
    DragStartEvent,
    DragOverlay,
    DragMoveEvent,
    DragOverEvent,
    defaultDropAnimationSideEffects,
    DropAnimation,
    Modifier,
    MeasuringStrategy
} from '@dnd-kit/core'
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    arrayMove
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { updatePageHierarchy, updatePage, duplicatePage, deletePage } from '@/app/actions/page-actions'
import { TreeItem } from './tree-item'
import { X, Save, AlertTriangle } from 'lucide-react'

// --- Utility Functions ---

interface TreeItemData {
    id: string
    parentId: string | null
    title: string
    slug: string
    status: string
    type: string
    depth: number
    index: number
    children: TreeItemData[]
}

function buildTree(items: any[]) {
    const rootItems: any[] = []
    const lookup: any = {}

    items.forEach(item => {
        lookup[item.id] = { ...item, children: [] }
    })

    items.forEach(item => {
        if (item.parentId && lookup[item.parentId]) {
            lookup[item.parentId].children.push(lookup[item.id])
        } else {
            rootItems.push(lookup[item.id])
        }
    })

    return { rootItems, lookup }
}

function flattenTree(items: any[], parentId: string | null = null, depth = 0): any[] {
    return items.reduce((acc, item) => {
        const flattenedItem = { ...item, parentId, depth }
        return [
            ...acc,
            flattenedItem,
            ...flattenTree(item.children || [], item.id, depth + 1)
        ]
    }, [])
}

function getProjection(
    items: any[],
    activeId: string,
    overId: string,
    dragOffset: number,
    indentationWidth: number
) {
    const overItemIndex = items.findIndex(({ id }) => id === overId)
    const activeItemIndex = items.findIndex(({ id }) => id === activeId)
    const activeItem = items[activeItemIndex]

    const newItems = arrayMove(items, activeItemIndex, overItemIndex)
    const previousItem = newItems[overItemIndex - 1]
    const nextItem = newItems[overItemIndex + 1]

    const dragDepth = Math.round(dragOffset / indentationWidth)
    const projectedDepth = activeItem.depth + dragDepth
    const maxDepth = previousItem ? previousItem.depth + 1 : 0
    const minDepth = 0

    let depth = projectedDepth

    if (depth >= maxDepth) {
        depth = maxDepth
    } else if (depth < minDepth) {
        depth = minDepth
    }

    // Calculate Parent
    let parentId: string | null = null
    if (depth === 0) {
        parentId = null
    } else {
        // Find nearest item above with depth === depth - 1
        for (let i = overItemIndex - 1; i >= 0; i--) {
            const item = newItems[i]
            if (item.depth === depth - 1) {
                parentId = item.id
                break
            }
        }
    }

    return { depth, maxDepth, minDepth, parentId }
}


export function SortableTree({ initialPages }: { initialPages: any[] }) {
    const [items, setItems] = useState<any[]>(() => {
        const { rootItems } = buildTree(initialPages)
        return flattenTree(rootItems)
    })

    const [activeId, setActiveId] = useState<string | null>(null)
    const [activeItem, setActiveItem] = useState<any | null>(null)
    const [offsetLeft, setOffsetLeft] = useState(0)

    // Feature States
    const [expandedIds, setExpandedIds] = useState<string[]>([])
    const [editItem, setEditItem] = useState<any | null>(null)
    const [deleteId, setDeleteId] = useState<string | null>(null)

    const indentationWidth = 40

    const [mounted, setMounted] = useState(false)
    useEffect(() => {
        setMounted(true)
    }, [])

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 10 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    )

    // Derived State: Children Count Map (for Chevron)
    // We need to know if an item has children generally.
    // The flat list hierarchy is determined by next item depth? Or logic build.
    // Easier to re-run buildTree or just check if any item has parentId === id.
    const childrenMap = useMemo(() => {
        const map: Record<string, boolean> = {}
        items.forEach(i => {
            if (i.parentId) {
                map[i.parentId] = true
            }
        })
        return map
    }, [items])

    const sortedIds = useMemo(() => items.map(({ id }) => id), [items])

    function handleDragStart({ active }: DragStartEvent) {
        setActiveId(String(active.id))
        setActiveItem(items.find((i) => i.id === active.id))
        setOffsetLeft(0)
        document.body.style.cursor = 'grabbing'
    }

    function handleDragMove({ delta }: DragMoveEvent) {
        setOffsetLeft(delta.x)
    }

    function handleDragEnd({ active, over }: DragEndEvent) {
        setOffsetLeft(0)
        setActiveId(null)
        setActiveItem(null)
        document.body.style.cursor = ''

        if (over && active.id !== over.id) {
            const activeIdStr = String(active.id)
            const overIdStr = String(over.id)

            const { depth, parentId } = getProjection(
                items,
                activeIdStr,
                overIdStr,
                offsetLeft,
                indentationWidth
            )

            const newItems = arrayMove(items, items.findIndex(i => i.id === activeIdStr), items.findIndex(i => i.id === overIdStr))
            const updatedItems = newItems.map(item => {
                if (item.id === activeIdStr) {
                    return { ...item, depth, parentId }
                }
                return item
            })

            setItems(updatedItems)

            const updates = updatedItems.map((item, idx) => ({
                id: item.id,
                parentId: item.parentId,
                sortOrder: idx
            }))
            updatePageHierarchy(updates)
        }
    }

    function onDragCancel() {
        setActiveId(null)
        setActiveItem(null)
        setOffsetLeft(0)
        document.body.style.cursor = ''
    }

    async function handleSaveMetadata(e: React.FormEvent) {
        e.preventDefault()
        if (!editItem) return

        const form = e.target as HTMLFormElement
        const title = (form.elements.namedItem('title') as HTMLInputElement).value
        const slug = (form.elements.namedItem('slug') as HTMLInputElement).value
        const status = (form.elements.namedItem('status') as HTMLSelectElement).value
        const type = (form.elements.namedItem('type') as HTMLSelectElement).value
        const metaTitle = (form.elements.namedItem('metaTitle') as HTMLInputElement).value
        const metaDescription = (form.elements.namedItem('metaDescription') as HTMLTextAreaElement).value

        const res = await updatePage(editItem.id, { title, slug, status, type, metaTitle, metaDescription })

        if (res.success) {
            setItems(items.map(i => i.id === editItem.id ? { ...i, title, slug, status, type, metaTitle, metaDescription } : i))
            setEditItem(null)
        } else {
            alert(res.error || 'Failed to save')
        }
    }

    async function handleDuplicate(id: string) {
        if (confirm("Duplicate this page?")) {
            const res = await duplicatePage(id)
            if (res.success) {
                window.location.reload() // Easiest way to fetch full new state including sections
            }
        }
    }

    async function handleDeleteFn() {
        if (!deleteId) return

        const res = await deletePage(deleteId)

        if (res.success) {
            setItems(items.filter(i => i.id !== deleteId))
            setDeleteId(null)
        } else {
            alert(res.error || "Failed to delete page. It might be protected or have dependencies.")
            // Do NOT remove from UI, and keep verification modal open or close it? 
            // Better to close modal so they can try something else, or keep it?
            // Let's close the modal to avoid stuck state, but the item remains.
            setDeleteId(null)
        }
    }

    return (
        <>
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragMove={handleDragMove}
                onDragEnd={handleDragEnd} // Fix: Used correct handler name
                onDragCancel={onDragCancel}
                measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
            >
                <SortableContext items={sortedIds} strategy={verticalListSortingStrategy}>
                    <ul className="list-none p-0 m-0 pb-20">
                        {items.map((item) => (
                            <TreeItem
                                key={item.id}
                                id={item.id}
                                page={item}
                                depth={item.id === activeId && activeItem ? getProjection(items, activeId as string, activeId as string, offsetLeft, indentationWidth).depth : item.depth}
                                indentationWidth={indentationWidth}
                                hasChildren={!!childrenMap[item.id]}
                                onEdit={() => setEditItem(item)}
                                onDuplicate={() => handleDuplicate(item.id)}
                                onRemove={() => setDeleteId(item.id)}
                            />
                        ))}
                    </ul>
                </SortableContext>

                {/* Drag Overlay Portal - Client Side Only */}
                {mounted && createPortal(
                    <DragOverlay dropAnimation={{
                        sideEffects: defaultDropAnimationSideEffects({
                            styles: { active: { opacity: '0.5' } },
                        }),
                    }}>
                        {activeItem ? (
                            <TreeItem
                                id={activeItem.id}
                                page={activeItem}
                                depth={activeItem.depth} // Visual only
                                indentationWidth={indentationWidth}
                                isDragging
                                hasChildren={!!childrenMap[activeItem.id]}
                                style={{ marginLeft: `${Math.round(offsetLeft / indentationWidth) * indentationWidth}px` }}
                            />
                        ) : null}
                    </DragOverlay>,
                    document.body
                )}
            </DndContext>

            {/* Edit Modal */}
            {editItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95">
                        <div className="px-6 py-4 border-b dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Edit Page</h3>
                            <button onClick={() => setEditItem(null)} className="text-slate-400 hover:text-slate-600">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSaveMetadata} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Title</label>
                                <input name="title" defaultValue={editItem.title} required className="w-full rounded-md border p-2 text-sm bg-white dark:bg-slate-800 dark:border-slate-700" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Slug</label>
                                <input name="slug" defaultValue={editItem.slug} required className="w-full rounded-md border p-2 text-sm bg-white dark:bg-slate-800 dark:border-slate-700" />
                                <p className="text-xs text-slate-500 mt-1">Must be unique.</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                                    <select name="status" defaultValue={editItem.status} className="w-full rounded-md border p-2 text-sm bg-white dark:bg-slate-800 dark:border-slate-700">
                                        <option value="draft">Draft</option>
                                        <option value="published">Published</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Type</label>
                                    <select name="type" defaultValue={editItem.type || 'normal'} className="w-full rounded-md border p-2 text-sm bg-white dark:bg-slate-800 dark:border-slate-700">
                                        <option value="normal">Normal Page</option>
                                        <option value="landing">Landing Page</option>
                                        <option value="system">System Page</option>
                                    </select>
                                </div>
                            </div>

                            <div className="border-t pt-4 dark:border-slate-800">
                                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">SEO Settings</h4>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Meta Title</label>
                                        <input name="metaTitle" defaultValue={editItem.metaTitle || ''} placeholder="SEO Title (optional)" className="w-full rounded-md border p-2 text-sm bg-white dark:bg-slate-800 dark:border-slate-700" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Meta Description</label>
                                        <textarea name="metaDescription" defaultValue={editItem.metaDescription || ''} placeholder="SEO Description (optional)" rows={3} className="w-full rounded-md border p-2 text-sm bg-white dark:bg-slate-800 dark:border-slate-700" />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end gap-2">
                                <button type="button" onClick={() => setEditItem(null)} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded">Cancel</button>
                                <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded flex items-center gap-2">
                                    <Save size={16} /> Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirm */}
            {deleteId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-sm w-full p-6 text-center animate-in zoom-in-95">
                        <div className="flex justify-center mb-4">
                            <div className="p-3 bg-red-100 rounded-full text-red-600">
                                <AlertTriangle size={32} />
                            </div>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Delete Page?</h3>
                        <p className="text-sm text-slate-500 mb-6">Are you sure you want to delete this page? This action cannot be undone.</p>
                        <div className="flex gap-2 justify-center">
                            <button onClick={() => setDeleteId(null)} className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg">Cancel</button>
                            <button onClick={handleDeleteFn} className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
