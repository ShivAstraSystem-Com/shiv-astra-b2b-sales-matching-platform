'use client'

import { useState, useMemo } from 'react'
import { format, isWithinInterval, startOfDay, endOfDay, parseISO } from 'date-fns'
import {
    Download, Search, Mail, Phone, Bot, User, Trash2,
    AlertTriangle, CheckSquare, Square, Star, Eye, Copy,
    Filter, X
} from 'lucide-react'
import * as XLSX from 'xlsx'
import {
    deleteLead, bulkDeleteLeads, updateLeadStatus,
    toggleLeadRead, toggleLeadImportant
} from '@/app/actions/lead-actions'
// Using standard HTML select/buttons to avoid unverified deps if possible, but let's try to keep it clean.

interface LeadsTableProps {
    leads: any[]
}

const STATUS_COLORS: Record<string, string> = {
    new: 'bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] border-[var(--matte-blue)]/20',
    contacted: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    qualified: 'bg-[var(--matte-green)]/10 text-[var(--matte-green)] border-[var(--matte-green)]/20',
    closed: 'bg-gray-100 text-gray-700 border-gray-200',
    lost: 'bg-red-100 text-red-700 border-red-200',
}

export function LeadsTable({ leads }: LeadsTableProps) {
    // State
    const [searchTerm, setSearchTerm] = useState('')
    const [filterSource, setFilterSource] = useState('all')
    const [filterStatus, setFilterStatus] = useState('all')
    const [dateRange, setDateRange] = useState<{ start: string, end: string }>({ start: '', end: '' })

    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
    const [leadToDelete, setLeadToDelete] = useState<string | null>(null)
    const [isBulkDeleting, setIsBulkDeleting] = useState(false)
    const [viewLead, setViewLead] = useState<any | null>(null) // Lead details modal

    // Filtering
    const filteredLeads = useMemo(() => {
        return leads.filter(lead => {
            const matchesSearch =
                lead.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.phone?.includes(searchTerm) ||
                false

            const matchesSource = filterSource === 'all' || lead.source === filterSource

            // Handle legacy isQualified vs new status
            const currentStatus = lead.status || (lead.isQualified ? 'qualified' : 'new')
            const matchesStatus = filterStatus === 'all' || currentStatus === filterStatus

            let matchesDate = true
            if (dateRange.start && dateRange.end) {
                const leadDate = new Date(lead.createdAt)
                matchesDate = isWithinInterval(leadDate, {
                    start: startOfDay(parseISO(dateRange.start)),
                    end: endOfDay(parseISO(dateRange.end))
                })
            }

            return matchesSearch && matchesSource && matchesStatus && matchesDate
        })
    }, [leads, searchTerm, filterSource, filterStatus, dateRange])

    // Selection Handlers
    const toggleSelectAll = () => {
        if (selectedIds.size === filteredLeads.length) {
            setSelectedIds(new Set())
        } else {
            setSelectedIds(new Set(filteredLeads.map(l => l.id)))
        }
    }

    const toggleSelectRow = (id: string) => {
        const newSet = new Set(selectedIds)
        if (newSet.has(id)) newSet.delete(id)
        else newSet.add(id)
        setSelectedIds(newSet)
    }

    // Action Handlers
    const handleBulkDelete = async () => {
        if (!confirm(`Are you sure you want to delete ${selectedIds.size} leads?`)) return
        setIsBulkDeleting(true)
        await bulkDeleteLeads(Array.from(selectedIds))
        setSelectedIds(new Set())
        setIsBulkDeleting(false)
    }

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text)
        // Could show toast here
    }

    const handleStatusChange = async (id: string, newStatus: string) => {
        // Optimistic update could go here, but rely on revalidate for safety
        await updateLeadStatus(id, newStatus)
    }

    const handleExport = () => {
        const leadsToExport = selectedIds.size > 0
            ? filteredLeads.filter(l => selectedIds.has(l.id))
            : filteredLeads

        const data = leadsToExport.map(lead => ({
            'Date': format(new Date(lead.createdAt), 'yyyy-MM-dd HH:mm'),
            'Name': lead.name || 'Anonymous',
            'Email': lead.email || 'N/A',
            'Phone': lead.phone || 'N/A',
            'Source': lead.source,
            'Status': lead.status || (lead.isQualified ? 'Qualified' : 'New'),
            'Interest': lead.serviceInterest || 'N/A',
            'Description': lead.description || 'N/A',
        }))

        const worksheet = XLSX.utils.json_to_sheet(data)
        const workbook = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(workbook, worksheet, "Leads")
        XLSX.writeFile(workbook, `ShivAstra_Leads_${format(new Date(), 'yyyy-MM-dd')}.xlsx`)
    }

    // Icons
    const getSourceIcon = (source: string) => {
        switch (source) {
            case 'contact_form':
            case 'lead_form':
                return <Mail size={14} className="text-[var(--matte-blue)]" />
            case 'voice_agent':
                return <Phone size={14} className="text-purple-500" />
            case 'chat_bot':
            case 'ai_agent_chat':
                return <Bot size={14} className="text-[var(--matte-green)]" />
            default:
                return <User size={14} className="text-gray-500" />
        }
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Toolbar */}
            <div className="p-4 border-b space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                    {/* Search & Bulk Actions */}
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-initial">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search leads..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 border rounded-lg text-sm w-full sm:w-64 focus:ring-2 focus:ring-[var(--matte-blue)] outline-none"
                            />
                        </div>

                        {selectedIds.size > 0 && (
                            <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-2">
                                <span className="text-sm font-medium text-[var(--matte-blue)] bg-[var(--matte-blue)]/10 px-2 py-1 rounded">
                                    {selectedIds.size} selected
                                </span>
                                <button
                                    onClick={handleBulkDelete}
                                    disabled={isBulkDeleting}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg border border-red-200 transition-colors"
                                    title="Delete Selected"
                                >
                                    <Trash2 size={16} />
                                </button>
                                <div className="h-6 w-px bg-gray-300 mx-1" />
                            </div>
                        )}
                    </div>

                    {/* Filters & Export */}
                    <div className="flex flex-wrap items-center gap-3">
                        <input
                            type="date"
                            className="text-xs border rounded p-1.5"
                            value={dateRange.start}
                            onChange={e => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                        />
                        {/* select standard replacement */}
                        <select
                            value={filterSource}
                            onChange={(e) => setFilterSource(e.target.value)}
                            className="text-sm border rounded-lg px-3 py-2 bg-gray-50"
                            title="Filter by source"
                        >
                            <option value="all">All Sources</option>
                            <option value="contact_form">Contact Form</option>
                            <option value="lead_form">Lead Form</option>
                            <option value="voice_agent">Voice Agent</option>
                            <option value="ai_agent_chat">AI Chat Agent</option>
                        </select>

                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="text-sm border rounded-lg px-3 py-2 bg-gray-50"
                            title="Filter by status"
                        >
                            <option value="all">All Status</option>
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="qualified">Qualified</option>
                            <option value="closed">Closed</option>
                        </select>

                        <button
                            onClick={handleExport}
                            className="flex items-center gap-2 px-4 py-2 bg-[var(--matte-green)] text-white rounded-lg hover:bg-[var(--matte-green-hover)] text-sm font-medium transition-colors"
                        >
                            <Download size={16} />
                            <span className="hidden sm:inline">Export</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto min-h-[500px]">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50/50 text-gray-500 font-medium border-b">
                        <tr>
                            <th className="w-10 px-4 py-3">
                                <button onClick={toggleSelectAll} className="text-gray-400 hover:text-gray-600">
                                    {selectedIds.size === filteredLeads.length && filteredLeads.length > 0
                                        ? <CheckSquare size={18} className="text-[var(--matte-blue)]" />
                                        : <Square size={18} />}
                                </button>
                            </th>
                            <th className="px-4 py-3">Identity</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Contact</th>
                            <th className="px-4 py-3 hidden md:table-cell">Source</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredLeads.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-6 py-20 text-center text-gray-400">
                                    <div className="flex flex-col items-center gap-2">
                                        <Filter size={32} className="opacity-20" />
                                        <p>No leads found matching your criteria.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredLeads.map((lead) => (
                                <tr
                                    key={lead.id}
                                    className={`
                                        group transition-colors
                                        ${lead.isRead ? 'bg-white' : 'bg-[var(--matte-blue)]/5'}
                                        ${selectedIds.has(lead.id) ? 'bg-[var(--matte-blue)]/10' : 'hover:bg-gray-50'}
                                    `}
                                >
                                    {/* Selection */}
                                    <td className="px-4 py-3">
                                        <button onClick={() => toggleSelectRow(lead.id)} className="text-gray-400 hover:text-gray-600">
                                            {selectedIds.has(lead.id)
                                                ? <CheckSquare size={18} className="text-[var(--matte-blue)]" />
                                                : <Square size={18} />}
                                        </button>
                                    </td>

                                    {/* Identity */}
                                    <td className="px-4 py-3">
                                        <div className="flex items-start gap-3">
                                            <button
                                                onClick={() => toggleLeadImportant(lead.id, !lead.isImportant)}
                                                className={`mt-1 ${lead.isImportant ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 hover:text-yellow-400 transition-colors'}`}
                                            >
                                                <Star size={16} />
                                            </button>
                                            <div>
                                                <div
                                                    className={`font-medium text-gray-900 cursor-pointer hover:text-[var(--matte-blue)] ${!lead.isRead && 'font-bold'}`}
                                                    onClick={() => {
                                                        setViewLead(lead)
                                                        if (!lead.isRead) toggleLeadRead(lead.id, true)
                                                    }}
                                                >
                                                    {lead.name || 'Anonymous User'}
                                                </div>
                                                <div className="text-xs text-gray-500 mt-0.5">
                                                    {format(new Date(lead.createdAt), 'MMM d, h:mm a')}
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Status */}
                                    <td className="px-4 py-3">
                                        <select
                                            value={lead.status || (lead.isQualified ? 'qualified' : 'new')}
                                            onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                                            className={`
                                                px-2 py-1 rounded text-xs font-medium border-0 cursor-pointer focus:ring-1 focus:ring-offset-1 focus:ring-[var(--matte-blue)] outline-none
                                                ${STATUS_COLORS[lead.status || 'new'] || 'bg-gray-100'}
                                            `}
                                            onClick={(e) => e.stopPropagation()}
                                            title="Change lead status"
                                        >
                                            <option value="new">New</option>
                                            <option value="contacted">Contacted</option>
                                            <option value="qualified">Qualified</option>
                                            <option value="closed">Closed</option>
                                            <option value="lost">Lost</option>
                                        </select>
                                    </td>

                                    {/* Contact */}
                                    <td className="px-4 py-3">
                                        <div className="space-y-1.5">
                                            {lead.email && (
                                                <div className="flex items-center gap-2 text-xs group/item">
                                                    <Mail size={12} className="text-gray-400" />
                                                    <span className="truncate max-w-[150px]">{lead.email}</span>
                                                    <button
                                                        onClick={() => handleCopy(lead.email)}
                                                        className="opacity-0 group-hover/item:opacity-100 text-gray-400 hover:text-[var(--matte-blue)]"
                                                    >
                                                        <Copy size={12} />
                                                    </button>
                                                </div>
                                            )}
                                            {lead.phone && (
                                                <div className="flex items-center gap-2 text-xs group/item">
                                                    <Phone size={12} className="text-gray-400" />
                                                    <span className="truncate max-w-[150px]">{lead.phone}</span>
                                                    <button
                                                        onClick={() => handleCopy(lead.phone)}
                                                        className="opacity-0 group-hover/item:opacity-100 text-gray-400 hover:text-[var(--matte-blue)]"
                                                    >
                                                        <Copy size={12} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </td>

                                    {/* Source */}
                                    <td className="px-4 py-3 hidden md:table-cell">
                                        <div className="flex items-center gap-2 capitalize text-xs text-gray-600">
                                            {getSourceIcon(lead.source)}
                                            {lead.source?.replace('_', ' ')}
                                        </div>
                                    </td>

                                    {/* Actions */}
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            <button
                                                onClick={() => {
                                                    setViewLead(lead)
                                                    if (!lead.isRead) toggleLeadRead(lead.id, true)
                                                }}
                                                className="p-1.5 text-gray-500 hover:bg-gray-100 rounded transition-colors"
                                                title="View Details"
                                            >
                                                <Eye size={16} />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setLeadToDelete(lead.id)
                                                }}
                                                className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* View Details Modal */}
            {viewLead && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
                        <div className="p-6 border-b flex justify-between items-start sticky top-0 bg-white z-10">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">{viewLead.name || 'Anonymous User'}</h3>
                                <p className="text-sm text-gray-500">{format(new Date(viewLead.createdAt), 'MMMM d, yyyy • h:mm a')}</p>
                            </div>
                            <button onClick={() => setViewLead(null)} className="p-1 hover:bg-gray-100 rounded-full">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Status Bar */}
                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Status</label>
                                    <select
                                        value={viewLead.status || 'new'}
                                        onChange={(e) => handleStatusChange(viewLead.id, e.target.value)}
                                        className="block w-full border-gray-300 rounded text-sm min-w-[150px]"
                                        title="Change lead status"
                                    >
                                        <option value="new">New</option>
                                        <option value="contacted">Contacted</option>
                                        <option value="qualified">Qualified</option>
                                        <option value="closed">Closed</option>
                                    </select>
                                </div>
                                <div className="h-8 w-px bg-gray-200" />
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Source</label>
                                    <div className="flex items-center gap-2 text-sm font-medium capitalize">
                                        {getSourceIcon(viewLead.source)}
                                        {viewLead.source?.replace('_', ' ')}
                                    </div>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Email</label>
                                    <div className="flex items-center gap-2 text-base text-gray-900">
                                        <Mail size={18} className="text-gray-400" />
                                        {viewLead.email || 'N/A'}
                                        {viewLead.email && (
                                            <button onClick={() => handleCopy(viewLead.email)} className="text-gray-400 hover:text-[var(--matte-blue)] p-1">
                                                <Copy size={14} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Phone</label>
                                    <div className="flex items-center gap-2 text-base text-gray-900">
                                        <Phone size={18} className="text-gray-400" />
                                        {viewLead.phone || 'N/A'}
                                        {viewLead.phone && (
                                            <button onClick={() => handleCopy(viewLead.phone)} className="text-gray-400 hover:text-[var(--matte-blue)] p-1">
                                                <Copy size={14} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Details */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Interest & Message</label>
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                                    {viewLead.serviceInterest && (
                                        <span className="inline-block bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] text-xs px-2 py-1 rounded font-medium mb-3">
                                            {viewLead.serviceInterest}
                                        </span>
                                    )}
                                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                                        {viewLead.description || 'No additional details provided.'}
                                    </p>
                                </div>
                            </div>

                            {/* Chat Transcripts */}
                            {viewLead.chatConversations && viewLead.chatConversations.length > 0 && (
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Chat Transcripts</label>
                                    <div className="space-y-4">
                                        {viewLead.chatConversations.map((chat: any) => (
                                            <div key={chat.id} className="border border-gray-200 rounded-lg overflow-hidden">
                                                <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex justify-between items-center text-xs text-gray-500">
                                                    <span className="font-mono">Session: {chat.sessionId}</span>
                                                    <span>{format(new Date(chat.createdAt), 'MMM d, h:mm a')}</span>
                                                </div>
                                                <div className="p-4 bg-white max-h-60 overflow-y-auto space-y-3">
                                                    {Array.isArray(chat.transcript) ? (
                                                        chat.transcript.map((msg: any, idx: number) => (
                                                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                                                <div className={`max-w-[85%] rounded-lg px-3 py-2 text-xs ${msg.role === 'user'
                                                                    ? 'bg-[var(--matte-blue)] text-white rounded-br-none'
                                                                    : 'bg-gray-100 text-gray-700 rounded-bl-none'
                                                                    }`}>
                                                                    <p>{msg.text}</p>
                                                                    <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-white/80' : 'text-gray-400'}`}>
                                                                        {msg.timestamp ? format(new Date(msg.timestamp), 'h:mm a') : ''}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <p className="text-gray-400 italic text-sm">No transcript data available.</p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>

                        <div className="p-6 border-t bg-gray-50/50 flex justify-end gap-3 sticky bottom-0">
                            <button
                                onClick={() => setViewLead(null)}
                                className="px-4 py-2 border bg-white rounded-lg text-sm hover:bg-gray-50"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => {
                                    setLeadToDelete(viewLead.id)
                                    setViewLead(null)
                                }}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {leadToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
                        <h3 className="text-lg font-bold mb-2 flex items-center gap-2 text-red-600">
                            <AlertTriangle size={24} />
                            Delete Lead?
                        </h3>
                        <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                            Are you sure you want to delete this lead? This will also remove all associated chat transcripts, voice logs, and form data.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setLeadToDelete(null)}
                                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={async () => {
                                    await deleteLead(leadToDelete)
                                    setLeadToDelete(null)
                                }}
                                className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg text-sm font-medium transition-colors"
                            >
                                Delete Forever
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
