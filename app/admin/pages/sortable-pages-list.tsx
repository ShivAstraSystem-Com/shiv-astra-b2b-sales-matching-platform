'use client'

import React, { useState } from 'react'
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent
} from '@dnd-kit/core'
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { updatePageHierarchy, deletePage } from '@/app/actions'
import Link from 'next/link'
import { GripVertical } from 'lucide-react'

// Sortable Item Component
function SortableItem(props: { page: any }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: props.page.id })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 1,
        opacity: isDragging ? 0.8 : 1,
        position: 'relative' as const,
    }

    return (
        <div ref={setNodeRef} style={style} className={`bg-white border rounded mb-2 p-3 flex items-center gap-4 ${isDragging ? 'shadow-lg border-blue-500' : 'shadow-sm'}`}>
            {/* Drag Handle */}
            <div {...attributes} {...listeners} className="cursor-move text-gray-400 hover:text-gray-600">
                <GripVertical size={20} />
            </div>

            {/* Content */}
            <div className="flex-1 grid grid-cols-12 gap-4 items-center">
                <div className="col-span-4 font-medium">{props.page.title}</div>
                <div className="col-span-3 text-sm text-gray-500">/{props.page.slug}</div>
                <div className="col-span-2">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${props.page.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {props.page.status}
                    </span>
                </div>
                <div className="col-span-3 text-right text-sm font-medium space-x-4">
                    <Link
                        href={`/admin/pages/${props.page.id}/builder`}
                        className="inline-flex items-center px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-md transition-colors text-xs font-semibold uppercase tracking-wide border border-indigo-200"
                    >
                        Open Builder +
                    </Link>
                    <button
                        onClick={async () => {
                            if (confirm('Are you sure?')) {
                                await deletePage(props.page.id)
                            }
                        }}
                        className="text-red-600 hover:text-red-900"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}

export function SortablePagesList({ initialPages }: { initialPages: any[] }) {
    const [pages, setPages] = useState(initialPages)

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    )

    async function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event

        if (over && active.id !== over.id) {
            setPages((items) => {
                const oldIndex = items.findIndex((i) => i.id === active.id)
                const newIndex = items.findIndex((i) => i.id === over.id)

                const newItems = arrayMove(items, oldIndex, newIndex)

                // Optimistic UI updated, now trigger backend
                // Helper to get simple array for backend
                const orderUpdates = newItems.map((item, index) => ({
                    id: item.id,
                    parentId: item.parentId || null,
                    sortOrder: index
                }))
                updatePageHierarchy(orderUpdates)

                return newItems
            })
        }
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={pages.map(p => p.id)}
                strategy={verticalListSortingStrategy}
            >
                <div className="space-y-2">
                    {pages.map((page) => (
                        <SortableItem key={page.id} page={page} />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    )
}
