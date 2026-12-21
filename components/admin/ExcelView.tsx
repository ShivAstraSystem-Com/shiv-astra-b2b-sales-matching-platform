'use client'

import React, { useState, useEffect, useTransition } from 'react'
import { SpreadsheetTable } from './SpreadsheetTable'
import {
    getFlattenedSalesData,
    getMatchDetails,
    updateSalesSubmissionField,
    bulkUpdateSalesSubmissions,
    deleteSalesSubmissions,
    FlattenedSalesRow
} from '@/app/actions/excel-view-actions'
import { Search, Filter, Download, Columns, RefreshCw, BarChart3, Save, Trash2, AlertTriangle, CheckSquare } from 'lucide-react'
import * as XLSX from 'xlsx'
import { SalesMatchDrawer } from './SalesMatchDrawer'
import { ManualMatchModal } from './ManualMatchModal'

const INITIAL_COLUMNS = [
    'status', 'priority', 'businessName', 'applicantName', 'city',
    'serviceArea', 'bestTime',
    'requirementType', 'category', 'budget', 'timeline',
    'contentStatus', 'contentBlocker', 'contentDeliveryInterest', 'teamDetails',
    'whatsapp', 'assignedTo', 'nextActionAt', 'submittedAt'
]

const DEFAULT_WIDTHS: Record<string, number> = {
    status: 120,
    priority: 100,
    businessName: 200,
    applicantName: 180,
    city: 120,
    serviceArea: 150,
    bestTime: 120,
    requirementType: 150,
    category: 150,
    description: 300,
    email: 200,
    whatsapp: 140,
    contentStatus: 120,
    contentBlocker: 150,
    contentDeliveryInterest: 150,
    teamDetails: 200
}

export default function SpreadsheetView() {
    // Data State
    const [data, setData] = useState<FlattenedSalesRow[]>([])
    const [loading, setLoading] = useState(true)
    const [filters, setFilters] = useState({ search: '', status: '', city: '' })
    const [selectedRows, setSelectedRows] = useState<string[]>([])
    const [, startTransition] = useTransition()

    // View State (Persisted)
    const [visibleColumns, setVisibleColumns] = useState(INITIAL_COLUMNS)
    const [columnWidths, setColumnWidths] = useState(DEFAULT_WIDTHS)

    // Modal State
    const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null)
    const [drawerOpen, setDrawerOpen] = useState(false)
    const [fullMatch, setFullMatch] = useState<any>(null)
    const [matchModalOpen, setMatchModalOpen] = useState(false)
    const [matchInitialQuery, setMatchInitialQuery] = useState('')
    
    // Delete Modal & Toast State
    const [deleteModalOpen, setDeleteModalOpen] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)
    const [toastMessage, setToastMessage] = useState<string | null>(null)

    // Load Saved View on Mount
    useEffect(() => {
        const savedView = localStorage.getItem('shiv_spreadsheet_view')
        if (savedView) {
            try {
                const parsed = JSON.parse(savedView)
                if (parsed.columns) setVisibleColumns(parsed.columns)
                if (parsed.widths) setColumnWidths(parsed.widths)
            } catch (e) {
                console.error("Failed to load view config", e)
            }
        }
    }, [])

    // Save View on Change
    useEffect(() => {
        localStorage.setItem('shiv_spreadsheet_view', JSON.stringify({
            columns: visibleColumns,
            widths: columnWidths
        }))
    }, [visibleColumns, columnWidths])

    // Metrics Calculation
    const metrics = React.useMemo(() => {
        const now = new Date()
        let overdue = 0
        let activityToday = 0

        data.forEach(row => {
            // Overdue Logic: High Priority OR (New/Review > 48h)
            const submissionDate = new Date(row.submittedAt)
            const hoursSince = (now.getTime() - submissionDate.getTime()) / (1000 * 60 * 60)
            if (row.priority === 'HIGH' || (['NEW', 'IN_REVIEW'].includes(row.status) && hoursSince > 48)) {
                overdue++
            }

            // Activity Today Logic
            if (row.lastActivityAt) {
                const activityDate = new Date(row.lastActivityAt)
                if (activityDate.toDateString() === now.toDateString()) {
                    activityToday++
                }
            }
        })
        return { overdue, activityToday }
    }, [data])

    const fetchData = () => {
        setLoading(true)
        startTransition(async () => {
            const result = await getFlattenedSalesData(filters)
            if (result.success && result.data) {
                setData(result.data)
            }
            setLoading(false)
        })
    }

    useEffect(() => { fetchData() }, [])
    useEffect(() => {
        const timer = setTimeout(fetchData, 500)
        return () => clearTimeout(timer)
    }, [filters])

    const handleInlineEdit = async (id: string, field: string, value: any) => {
        // Optimistic update
        setData(prev => prev.map(row => row.id === id ? { ...row, [field]: value } : row))
        const res = await updateSalesSubmissionField(id, field, value)
        if (!res.success) {
            alert('Failed to update, reverting...')
            fetchData() // Revert
            return false
        }
        return true
    }

    const handleBulkAction = async (action: 'status' | 'assign', value: any) => {
        if (!confirm(`Update ${selectedRows.length} records?`)) return

        let field = action === 'status' ? 'status' : 'assignedToUserId' // simplified
        const res = await bulkUpdateSalesSubmissions(selectedRows, field, value)
        if (res.success) {
            setSelectedRows([])
            fetchData()
        } else {
            alert('Bulk update failed')
        }
    }

    const handleDeleteSelected = () => {
        if (!selectedRows.length) return
        setDeleteModalOpen(true)
    }

    const confirmDelete = async () => {
        setIsDeleting(true)
        const res = await deleteSalesSubmissions(selectedRows) as any;
        
        if (res.success) {
            setToastMessage(`${res.deletedCount || selectedRows.length} records deleted successfully`)
        } else if (res.partialSuccess) {
            setToastMessage(`${res.deletedCount} deleted, ${res.failedIds?.length || 'some'} failed.`)
        } else {
            alert('Delete failed completely.')
        }
        
        setIsDeleting(false)
        setDeleteModalOpen(false)
        setSelectedRows([])
        fetchData()
        
        setTimeout(() => setToastMessage(null), 5000)
    }

    const handleExport = (format: 'xlsx' | 'csv' = 'xlsx') => {
        const dataToExport = (selectedRows.length > 0 ? data.filter(d => selectedRows.includes(d.id)) : data)
            .map(row => {
                const newRow: any = {}
                visibleColumns.forEach(col => newRow[col] = row[col])
                return newRow
            })

        const wb = XLSX.utils.book_new()
        const ws = XLSX.utils.json_to_sheet(dataToExport)
        XLSX.utils.book_append_sheet(wb, ws, 'Sales Data')

        const timestamp = new Date().toISOString().split('T')[0]
        const filename = `sales_matches_export_${timestamp}.${format}`

        if (format === 'csv') {
            const csvOutput = XLSX.utils.sheet_to_csv(ws)
            // Add BOM for Excel UTF-8 compatibility
            const blob = new Blob(['\ufeff' + csvOutput], { type: 'text/csv;charset=utf-8' })
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = filename
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
            window.URL.revokeObjectURL(url)
        } else {
            const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' })
            const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = filename
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
            window.URL.revokeObjectURL(url)
        }
    }


    const handleAction = async (action: 'view' | 'match' | 'note', row: FlattenedSalesRow) => {
        if (action === 'view' || action === 'note') {
            setSelectedMatchId(row.id)
            setLoading(true)
            const res = await getMatchDetails(row.id)
            setLoading(false)
            if (res.success && res.data) {
                setFullMatch(res.data)
                setDrawerOpen(true)
            }
        } else if (action === 'match') {
            setSelectedMatchId(row.id)
            setMatchInitialQuery((row.requirementType || '') + ' ' + (row.category || ''))
            setMatchModalOpen(true)
        }
    }

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] gap-4">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-4 justify-between items-center bg-white p-3 rounded-xl border border-slate-200 shadow-sm">

                {/* Search & Filters */}
                <div className="flex items-center gap-3 flex-1">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text" placeholder="Global Search..."
                            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            value={filters.search}
                            onChange={e => setFilters(prev => ({ ...prev, search: e.target.value }))}
                        />
                    </div>
                </div>

                {/* Bulk Actions (Visible when selected) */}
                {selectedRows.length > 0 && (
                    <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100 animate-in fade-in slide-in-from-top-2">
                        <span className="text-xs font-bold text-blue-700">{selectedRows.length} selected</span>
                        <div className="h-4 w-px bg-blue-200 mx-1" />
                        <select
                            className="bg-white border border-blue-200 text-xs rounded px-2 py-1 outline-none text-blue-800"
                            onChange={(e) => {
                                if (e.target.value) handleBulkAction('status', e.target.value)
                            }}
                            defaultValue=""
                        >
                            <option value="" disabled>Set Status...</option>
                            <option value="VERIFIED">Verified</option>
                            <option value="REJECTED">Rejected</option>
                        </select>

                        <div className="h-4 w-px bg-blue-200 mx-1" />
                        <button 
                            onClick={handleDeleteSelected}
                            className="flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                        >
                            <Trash2 size={14} />
                            Delete Selected
                        </button>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                    <button onClick={fetchData} className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg">
                        <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                    </button>

                    {/* Export Dropdown */}
                    <div className="relative group">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700 cursor-pointer">
                            <Download size={14} />
                            <select
                                className="bg-transparent text-white outline-none cursor-pointer appearance-none pr-4"
                                style={{ backgroundImage: 'none' }}
                                onChange={(e) => {
                                    handleExport(e.target.value as 'xlsx' | 'csv')
                                    e.target.value = "" // Reset
                                }}
                                value=""
                            >
                                <option value="" disabled className="text-black font-semibold">Export As...</option>
                                <option value="xlsx" className="text-black">Excel (.xlsx)</option>
                                <option value="csv" className="text-black">CSV (.csv)</option>
                            </select>
                            {/* Custom Arrow */}
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="stroke-white stroke-2">
                                    <path d="M1 1L5 5L9 1" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Performance Widget (Workload) */}
            <div className="grid grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-lg p-3 flex items-center justify-between shadow-sm">
                    <div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold">Priority Actions</div>
                        <div className={`text-lg font-black ${metrics.overdue > 0 ? 'text-red-600' : 'text-slate-700'}`}>
                            {metrics.overdue} Overdue
                        </div>
                    </div>
                    <AlertTriangle className={metrics.overdue > 0 ? "text-red-500" : "text-slate-300"} size={20} />
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-3 flex items-center justify-between shadow-sm">
                    <div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold">Team Activity</div>
                        <div className="text-lg font-black text-blue-600">{metrics.activityToday} Active Today</div>
                    </div>
                    <BarChart3 className="text-slate-300" size={20} />
                </div>
            </div>

            {/* Main Spreadsheet */}
            <div className="flex-1 min-h-0">
                <SpreadsheetTable
                    data={data}
                    columns={visibleColumns}
                    columnWidths={columnWidths}
                    onColumnWidthChange={setColumnWidths}
                    onColumnOrderChange={setVisibleColumns}
                    selectedRows={selectedRows}
                    onSelectionChange={setSelectedRows}
                    onAction={handleAction}
                    onInlineEdit={handleInlineEdit}
                />
            </div>

            {/* Drawers & Modals */}
            {selectedMatchId && fullMatch && (
                <SalesMatchDrawer
                    isOpen={drawerOpen}
                    onClose={() => setDrawerOpen(false)}
                    match={fullMatch}
                />
            )}
            {selectedMatchId && (
                <ManualMatchModal
                    isOpen={matchModalOpen}
                    onClose={() => setMatchModalOpen(false)}
                    submissionId={selectedMatchId}
                    initialQuery={matchInitialQuery}
                    onSuccess={() => { fetchData(); setMatchModalOpen(false) }}
                />
            )}

            {/* Delete Confirmation Modal */}
            {deleteModalOpen && (
                <div className="fixed inset-0 bg-slate-900/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center gap-3 text-red-600 mb-4 bg-red-50 p-3 rounded-lg w-max">
                            <AlertTriangle size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Confirm Deletion</h3>
                        <p className="text-sm text-slate-600 mb-6">
                            Are you sure you want to delete <span className="font-bold text-slate-900">{selectedRows.length}</span> selected records? This action cannot be undone.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button 
                                onClick={() => setDeleteModalOpen(false)}
                                disabled={isDeleting}
                                className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={confirmDelete}
                                disabled={isDeleting}
                                className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors disabled:opacity-50 shadow-sm shadow-red-600/20"
                            >
                                {isDeleting ? <RefreshCw size={16} className="animate-spin" /> : <Trash2 size={16} />}
                                {isDeleting ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl text-sm font-bold animate-in slide-in-from-bottom-8 flex items-center gap-3 z-[100]">
                    <div className="bg-green-500/20 text-green-400 p-1 rounded-full">
                        <CheckSquare size={16} />
                    </div>
                    {toastMessage}
                    <button onClick={() => setToastMessage(null)} className="ml-4 font-normal text-slate-400 hover:text-white transition-colors">
                        &times;
                    </button>
                </div>
            )}
        </div>
    )
}
