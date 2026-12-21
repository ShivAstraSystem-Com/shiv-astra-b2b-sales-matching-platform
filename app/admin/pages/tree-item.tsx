'use client'

import React, { forwardRef, HTMLAttributes } from 'react'
import { CSS } from '@dnd-kit/utilities'
import { useSortable } from '@dnd-kit/sortable'
import { GripVertical, Settings, Copy, Trash2, File, Layout, Shield } from 'lucide-react'
import Link from 'next/link'

export interface TreeItemProps extends HTMLAttributes<HTMLLIElement> {
    id: string
    page: any
    depth: number
    indentationWidth: number
    isDragging?: boolean
    hasChildren?: boolean
    onCollapse?(): void
    onRemove?(): void
    onEdit?(): void
    onDuplicate?(): void
    collapsed?: boolean
}

const TypeIcon = ({ type }: { type: string }) => {
    switch (type) {
        case 'landing': return <Layout size={14} className="text-purple-500" />
        case 'system': return <Shield size={14} className="text-orange-500" />
        default: return <File size={14} className="text-blue-500" />
    }
}

export const TreeItem = forwardRef<HTMLLIElement, TreeItemProps>(
    ({ id, page, depth, indentationWidth, isDragging, hasChildren, onCollapse, onRemove, onEdit, onDuplicate, collapsed, style, ...props }, ref) => {

        const {
            attributes,
            listeners,
            setNodeRef,
            transform,
            transition,
        } = useSortable({ id })

        const inlineStyle = {
            transform: CSS.Translate.toString(transform),
            transition,
            paddingLeft: `${depth * indentationWidth}px`,
            ...style,
        }

        return (
            <li
                ref={setNodeRef}
                style={inlineStyle}
                className={`relative mb-2 ${isDragging ? 'opacity-50' : ''} list-none`}
                {...props}
            >
                <div className={`
             flex items-center gap-3 p-3 rounded-lg border bg-white dark:bg-slate-800 dark:border-slate-700 shadow-sm select-none
             ${isDragging ? 'border-blue-500 shadow-lg' : 'border-gray-200'}
             hover:border-blue-300 dark:hover:border-blue-700 transition-colors group
        `}>
                    {/* Drag Handle */}
                    <div {...attributes} {...listeners} className="cursor-move text-slate-400 hover:text-slate-600 p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
                        <GripVertical size={16} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 flex items-center gap-3">
                        <div className="p-1.5 bg-slate-50 dark:bg-slate-900 rounded">
                            <TypeIcon type={page.type || 'normal'} />
                        </div>

                        <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                                <span className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">{page.title}</span>
                                {page.status === 'draft' && (
                                    <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">Draft</span>
                                )}
                            </div>
                            <span className="text-[11px] text-slate-400 font-mono">/{page.slug}</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <Link
                            href={`/admin/pages/${page.id}/builder`}
                            className="px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors mr-2"
                        >
                            Builder
                        </Link>

                        <button
                            onClick={onEdit}
                            className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
                            title="Edit Properties"
                        >
                            <Settings size={16} />
                        </button>

                        <button
                            onClick={onDuplicate}
                            className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
                            title="Duplicate Page"
                        >
                            <Copy size={16} />
                        </button>

                        <button
                            onClick={onRemove}
                            className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                            title="Delete Page"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            </li>
        )
    }
)

TreeItem.displayName = 'TreeItem'
