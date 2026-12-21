'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Plus, Trash2 } from 'lucide-react'

interface EditableRepeaterProps<T> {
    items: T[]
    renderItem: (item: T, index: number, isEditing: boolean) => React.ReactNode
    onUpdate: (newItems: T[]) => void
    isEditing?: boolean
    newItemTemplate: T
    className?: string
    addLabel?: string
    itemClassName?: string
}

export function EditableRepeater<T>({
    items = [],
    renderItem,
    onUpdate,
    isEditing = false,
    newItemTemplate,
    className,
    addLabel = "Add Item",
    itemClassName
}: EditableRepeaterProps<T>) {
    if (!isEditing) {
        return (
            <div className={className}>
                {items?.map((item, i) => (
                    <React.Fragment key={i}>
                        {renderItem(item, i, false)}
                    </React.Fragment>
                ))}
            </div>
        )
    }

    const handleAdd = () => {
        const newItems = items ? [...items] : []
        onUpdate([...newItems, newItemTemplate])
    }

    const handleRemove = (index: number) => {
        const newItems = [...items]
        newItems.splice(index, 1)
        onUpdate(newItems)
    }

    return (
        <div className={cn("relative group/repeater", className)}>
            <div className="absolute -inset-4 border-2 border-dashed border-transparent group-hover/repeater:border-blue-200 rounded-xl pointer-events-none transition-colors" />

            {items?.map((item, i) => (
                <div key={i} className={cn("relative group/item", itemClassName)}>
                    {renderItem(item, i, true)}

                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            handleRemove(i)
                        }}
                        className="absolute -top-2 -right-2 bg-red-600 text-white p-1.5 rounded-full shadow-lg opacity-0 group-hover/item:opacity-100 transition-opacity z-[100] transform hover:scale-110"
                        title="Remove Item"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            ))}

            <div className="mt-4 flex justify-center opacity-0 group-hover/repeater:opacity-100 transition-opacity">
                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        handleAdd()
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 text-blue-600 font-semibold rounded-lg hover:bg-blue-100 transition-colors shadow-sm"
                >
                    <Plus size={16} /> {addLabel}
                </button>
            </div>
        </div>
    )
}
