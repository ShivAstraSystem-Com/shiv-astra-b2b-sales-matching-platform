'use client'

import React, { useState } from 'react'
import { FlattenedSalesRow } from '@/app/actions/excel-view-actions'
import { CheckSquare, Square, MoreHorizontal, FileSearch, Send, Edit } from 'lucide-react'
import { format } from 'date-fns'

interface ExcelTableProps {
    data: FlattenedSalesRow[]
    visibleColumns: string[]
    selectedRows: string[]
    onSelectionChange: (ids: string[]) => void
    onAction: (action: 'view' | 'match' | 'note', row: FlattenedSalesRow) => void
}

export function ExcelTable({ data, visibleColumns, selectedRows, onSelectionChange, onAction }: ExcelTableProps) {

    const toggleSelectAll = () => {
        if (selectedRows.length === data.length) {
            onSelectionChange([])
        } else {
            onSelectionChange(data.map(d => d.id))
        }
    }

    const toggleRow = (id: string) => {
        if (selectedRows.includes(id)) {
            onSelectionChange(selectedRows.filter(r => r !== id))
        } else {
            onSelectionChange([...selectedRows, id])
        }
    }

    return (
        <div className="relative w-full h-full overflow-auto border border-slate-200 rounded-lg bg-white shadow-sm">
            <table className="min-w-max text-sm text-left border-collapse">
                <thead className="sticky top-0 z-10 bg-slate-100 text-slate-600 font-semibold shadow-sm">
                    <tr>
                        <th className="p-3 border-b border-r border-slate-200 w-12 text-center bg-slate-100 sticky left-0 z-20">
                            <button onClick={toggleSelectAll} className="hover:text-blue-600">
                                {data.length > 0 && selectedRows.length === data.length ? <CheckSquare size={16} /> : <Square size={16} />}
                            </button>
                        </th>
                        <th className="p-3 border-b border-r border-slate-200 min-w-[100px] bg-slate-100 sticky left-12 z-20 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                            Actions
                        </th>
                        {visibleColumns.map(col => (
                            <th key={col} className="p-3 border-b border-r border-slate-200 min-w-[150px] whitespace-nowrap capitalize">
                                {col.replace(/([A-Z])/g, ' $1').trim()}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {data.map((row, idx) => (
                        <tr key={row.id} className={`hover:bg-blue-50 transition-colors ${selectedRows.includes(row.id) ? 'bg-blue-50/50' : ''}`}>
                            <td className="p-3 border-r border-slate-200 text-center sticky left-0 z-10 bg-white">
                                <button onClick={() => toggleRow(row.id)} className="text-slate-400 hover:text-blue-600">
                                    {selectedRows.includes(row.id) ? <CheckSquare size={16} className="text-blue-600" /> : <Square size={16} />}
                                </button>
                            </td>
                            <td className="p-2 border-r border-slate-200 sticky left-12 z-10 bg-white shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                                <div className="flex items-center gap-1 justify-center">
                                    <button onClick={() => onAction('view', row)} title="View Detail" className="p-1.5 hover:bg-slate-100 rounded text-slate-600">
                                        <FileSearch size={16} />
                                    </button>
                                    <button onClick={() => onAction('match', row)} title="Find Match" className="p-1.5 hover:bg-slate-100 rounded text-blue-600">
                                        <Send size={16} />
                                    </button>
                                    <button onClick={() => onAction('note', row)} title="Add Note" className="p-1.5 hover:bg-slate-100 rounded text-slate-600">
                                        <Edit size={16} />
                                    </button>
                                </div>
                            </td>
                            {visibleColumns.map(col => {
                                let val = row[col];
                                if (val instanceof Date) val = format(val, 'MMM d, yyyy HH:mm');
                                return (
                                    <td key={col} className="p-3 border-r border-slate-200 whitespace-nowrap max-w-[300px] truncate text-slate-700">
                                        {val || <span className="text-slate-300 italic">-</span>}
                                    </td>
                                )
                            })}
                        </tr>
                    ))}
                    {data.length === 0 && (
                        <tr>
                            <td colSpan={visibleColumns.length + 2} className="p-8 text-center text-slate-500">
                                No records found matching your filters.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
