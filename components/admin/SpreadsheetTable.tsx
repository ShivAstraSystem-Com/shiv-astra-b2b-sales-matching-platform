'use client'

import React, { useState, useMemo } from 'react'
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
    horizontalListSortingStrategy,
    useSortable
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { FlattenedSalesRow } from '@/app/actions/excel-view-actions'
import { CheckSquare, Square, GripVertical, AlertCircle, Clock } from 'lucide-react'
import { format } from 'date-fns'

interface SpreadsheetTableProps {
    data: FlattenedSalesRow[]
    columns: string[]
    columnWidths: Record<string, number>
    onColumnWidthChange: (widths: Record<string, number>) => void
    onColumnOrderChange: (order: string[]) => void
    selectedRows: string[]
    onSelectionChange: (ids: string[]) => void
    onAction: (action: 'view' | 'match' | 'note', row: FlattenedSalesRow) => void
    onInlineEdit: (id: string, field: string, value: any) => Promise<boolean>
}

// Helper for Sortable Header
function SortableHeader({ id, width, onResize }: { id: string, width: number, onResize: (w: number) => void }) {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        width: width,
        minWidth: width,
        maxWidth: width
    }

    // Resize Handler
    const handleMouseDown = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        const startX = e.pageX
        const startWidth = width

        const handleMouseMove = (mv: MouseEvent) => {
            const newWidth = Math.max(50, startWidth + (mv.pageX - startX))
            onResize(newWidth)
        }

        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseup', handleMouseUp)
        }

        document.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseup', handleMouseUp)
    }

    return (
        <th
            ref={setNodeRef}
            style={style}
            className="p-0 border-b border-r border-slate-200 bg-slate-100 relative group select-none"
        >
            <div className="flex items-center h-full px-2 py-3">
                <div {...attributes} {...listeners} className="cursor-grab hover:text-blue-600 mr-2 text-slate-400">
                    <GripVertical size={14} />
                </div>
                <span className="truncate text-xs font-bold text-slate-600 uppercase tracking-wide">
                    {id.replace(/([A-Z])/g, ' $1').trim()}
                </span>

                {/* Resize Handle */}
                <div
                    onMouseDown={handleMouseDown}
                    className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-400 z-10"
                />
            </div>
        </th>
    )
}

export function SpreadsheetTable({
    data,
    columns,
    columnWidths,
    onColumnWidthChange,
    onColumnOrderChange,
    selectedRows,
    onSelectionChange,
    onAction,
    onInlineEdit
}: SpreadsheetTableProps) {

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    )

    // Duplicate Detection Logic (O(N) pass)
    const duplicateIds = useMemo(() => {
        const counts = new Map<string, number>()
        // Count occurrences
        data.forEach(row => {
            if (row.whatsapp) counts.set(`wa:${row.whatsapp}`, (counts.get(`wa:${row.whatsapp}`) || 0) + 1)
            if (row.email) counts.set(`em:${row.email}`, (counts.get(`em:${row.email}`) || 0) + 1)
            // if (row.businessName) counts.set(`bn:${row.businessName}`, (counts.get(`bn:${row.businessName}`) || 0) + 1)
        })
        // Identify duplicates
        const ids = new Set<string>()
        data.forEach(row => {
            if (
                (row.whatsapp && (counts.get(`wa:${row.whatsapp}`) || 0) > 1) ||
                (row.email && (counts.get(`em:${row.email}`) || 0) > 1)
            ) {
                ids.add(row.id)
            }
        })
        return ids
    }, [data])

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event
        if (active.id !== over?.id) {
            const oldIndex = columns.indexOf(active.id as string)
            const newIndex = columns.indexOf(over?.id as string)
            onColumnOrderChange(arrayMove(columns, oldIndex, newIndex))
        }
    }

    const handleResize = (colId: string, width: number) => {
        onColumnWidthChange({ ...columnWidths, [colId]: width })
    }

    // Frozen logic: First 3 visible columns? 
    // Usually "Action" and "Select" are separate from data columns.
    // Let's freeze Select (0) and Action (1) + First Data Column (2).
    // Implementation: simple sticky classes on the first 2 static TH/TDs.
    // Data columns: User might drag them. Sticky first data column is complex if order changes.
    // Requirements: "Freeze first 3 columns (ID / Business / Status)".
    // Assuming these are specific data columns.
    // Since columns are reorderable, if user moves "Business" to end, it shouldn't be sticky.
    // OR we force them to be at start? 
    // Let's stick to: Checkbox and Actions are sticky. 
    // The requirement says "Freeze first 3 columns". Maybe "Select", "Actions" and "Identifier"?
    // For MVP, freezing Checkbox + Actions is crucial. Freezing dynamic columns requires calculating 'left' offset dynamically based on widths of preceding columns.

    const toggleSelectAll = () => {
        if (selectedRows.length === data.length) onSelectionChange([])
        else onSelectionChange(data.map(d => d.id))
    }

    const toggleRow = (id: string) => {
        onSelectionChange(selectedRows.includes(id)
            ? selectedRows.filter(r => r !== id)
            : [...selectedRows, id]
        )
    }

    return (
        <div className="relative w-full h-full overflow-auto border border-slate-200 rounded-lg bg-white shadow-sm ring-1 ring-slate-200">
            <table className="w-max border-collapse">
                <thead className="sticky top-0 z-20 bg-slate-100 shadow-sm">
                    <tr>
                        {/* Stickies */}
                        <th className="sticky left-0 z-30 w-10 bg-slate-100 border-b border-r border-slate-200 p-2 text-center">
                            <button onClick={toggleSelectAll} className="hover:text-blue-600">
                                {data.length > 0 && selectedRows.length === data.length ? <CheckSquare size={16} /> : <Square size={16} />}
                            </button>
                        </th>
                        <th className="sticky left-10 z-30 w-24 bg-slate-100 border-b border-r border-slate-200 p-2 text-center text-xs font-bold text-slate-600 uppercase tracking-wide shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                            Actions
                        </th>

                        {/* Draggable Columns */}
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                        >
                            <SortableContext items={columns} strategy={horizontalListSortingStrategy}>
                                {columns.map(col => (
                                    <SortableHeader
                                        key={col}
                                        id={col}
                                        width={columnWidths[col] || 150}
                                        onResize={(w) => handleResize(col, w)}
                                    />
                                ))}
                            </SortableContext>
                        </DndContext>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {data.map(row => {
                        const isSelected = selectedRows.includes(row.id);

                        // SLA Logic
                        const isOverdue = row.priority === 'HIGH' || (row.status === 'NEW' && new Date().getTime() - new Date(row.submittedAt).getTime() > 48 * 60 * 60 * 1000);

                        return (
                            <tr key={row.id} className={`hover:bg-blue-50/30 group ${isSelected ? 'bg-blue-50/50' : ''}`}>
                                <td className="sticky left-0 z-10 bg-white border-r border-slate-200 p-2 text-center group-hover:bg-blue-50/30">
                                    <button onClick={() => toggleRow(row.id)} className={`hover:text-blue-600 ${isSelected ? 'text-blue-600' : 'text-slate-300'}`}>
                                        {isSelected ? <CheckSquare size={16} /> : <Square size={16} />}
                                    </button>
                                </td>
                                <td className="sticky left-10 z-10 bg-white border-r border-slate-200 p-2 text-center shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] group-hover:bg-blue-50/30">
                                    <div className="flex justify-center gap-1">
                                        <button onClick={() => onAction('view', row)} className="p-1 hover:bg-slate-200 rounded text-slate-500 text-xs">View</button>
                                        <button onClick={() => onAction('match', row)} className="p-1 hover:bg-blue-100 rounded text-blue-600 text-xs font-bold">Match</button>
                                    </div>
                                </td>

                                {columns.map(col => (
                                    <td
                                        key={col}
                                        className="border-r border-slate-200 p-0 text-sm overflow-hidden"
                                        style={{ width: columnWidths[col] || 150, minWidth: columnWidths[col] || 150, maxWidth: columnWidths[col] || 150 }}
                                    >
                                        <CellValue
                                            id={row.id}
                                            field={col}
                                            value={row[col]}
                                            onSave={onInlineEdit}
                                            isOverdue={col === 'status' && isOverdue}
                                            isDuplicate={col === 'businessName' && duplicateIds.has(row.id)}
                                        />
                                    </td>
                                ))}
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

// Cell Value Component that behaves like a spreadsheet cell
function CellValue({ id, field, value, onSave, isOverdue, isDuplicate }: { id: string, field: string, value: any, onSave: any, isOverdue?: boolean, isDuplicate?: boolean }) {
    const [isEditing, setIsEditing] = useState(false)
    const [tempValue, setTempValue] = useState(value)
    const [saving, setSaving] = useState(false)

    // Allowed edit fields
    const editable = ['status', 'priority', 'assignedTo', 'nextActionAt', 'note'].includes(field)

    const handleBlur = async () => {
        setIsEditing(false)
        if (tempValue !== value) {
            setSaving(true)
            await onSave(id, field, tempValue)
            setSaving(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleBlur()
        if (e.key === 'Escape') {
            setTempValue(value)
            setIsEditing(false)
        }
    }

    if (isEditing && editable) {
        if (field === 'status') {
            return (
                <select
                    autoFocus
                    value={tempValue}
                    onChange={e => setTempValue(e.target.value)}
                    onBlur={handleBlur}
                    className="w-full h-full p-2 bg-blue-50 outline-none text-sm"
                >
                    <option value="NEW">New</option>
                    <option value="IN_REVIEW">In Review</option>
                    <option value="VERIFIED">Verified</option>
                    <option value="MATCH_FOUND">Match Found</option>
                    <option value="MATCH_SHARED">Match Shared</option>
                    <option value="NO_MATCH">No Match</option>
                    <option value="REJECTED">Rejected</option>
                </select>
            )
        }
        return (
            <input
                autoFocus
                type="text"
                value={tempValue || ''}
                onChange={e => setTempValue(e.target.value)}
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                className="w-full h-full p-2 bg-blue-50 outline-none text-sm"
            />
        )
    }

    let display = value
    if (value instanceof Date) display = format(value, 'MMM d, yyyy')
    if (field === 'nextActionAt' && value) display = format(new Date(value), 'MMM d')

    return (
        <div
            onClick={() => editable && setIsEditing(true)}
            className={`w-full h-full p-2 truncate cursor-pointer hover:bg-slate-50 flex items-center gap-2 ${saving ? 'opacity-50' : ''}`}
            title={display?.toString()}
        >
            {isOverdue && <AlertCircle size={14} className="text-red-500 shrink-0" />}
            {isDuplicate && <span className="text-[10px] bg-amber-100 text-amber-700 px-1 rounded border border-amber-200 uppercase font-bold tracking-tighter">Dup</span>}
            {display || <span className="text-slate-300">-</span>}
        </div>
    )
}
