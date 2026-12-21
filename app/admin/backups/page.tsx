'use client'

import { useState, useEffect, useTransition } from 'react'
import { createBackupAction, listBackupsAction, restoreBackupAction, deleteBackupAction } from '@/app/actions/backup-actions'
import { createGitBackupAction, getGitHistoryAction, getGitStatusAction, pullGitChangesAction } from '@/app/actions/git-actions'
import { ShieldCheck, Database, FileBox, RefreshCw, AlertTriangle, Play, Trash2, Layers, GitBranch, GitCommit, Download, Upload } from 'lucide-react'
import { ConfigNav } from '../config-nav'

export const dynamic = 'force-dynamic'

type Backup = {
    backupId: string
    createdAt: string
    name: string
    sizes: {
        db: number
        uploads: number
        total: number
    }
    includes: string[]
    warnings: string[]
}

type GitCommit = {
    hash: string
    shortHash: string
    message: string
    author: string
    date: string
    filesChanged: number
}

export default function BackupsPage() {
    const [backups, setBackups] = useState<Backup[]>([])
    const [loading, setLoading] = useState(true)
    const [isPending, startTransition] = useTransition()

    // Create Mode
    const [showCreate, setShowCreate] = useState(false)
    const [newName, setNewName] = useState('')

    // Restore Mode
    const [restoreId, setRestoreId] = useState<string | null>(null)
    const [deleteId, setDeleteId] = useState<string | null>(null)
    const [confirmText, setConfirmText] = useState('')

    // Git Backup State
    const [gitCommits, setGitCommits] = useState<GitCommit[]>([])
    const [gitStatus, setGitStatus] = useState<{ hasChanges: boolean; changedFiles: number; branch: string } | null>(null)
    const [commitMessage, setCommitMessage] = useState('')
    const [showGitCreate, setShowGitCreate] = useState(false)
    const [gitAvailable, setGitAvailable] = useState(true)

    async function loadBackups() {
        setLoading(true)
        const res = await listBackupsAction()
        if (res.success && res.backups) {
            setBackups(res.backups)
        }
        setLoading(false)
    }

    async function loadGitData() {
        const [historyRes, statusRes] = await Promise.all([
            getGitHistoryAction(),
            getGitStatusAction()
        ])

        if (historyRes.error === 'Git not available in production environment' || statusRes.error === 'Git not available in production environment') {
            setGitAvailable(false)
            return
        } else {
            setGitAvailable(true)
        }

        if (historyRes.success && historyRes.commits) {
            setGitCommits(historyRes.commits)
        }

        if (statusRes.success && statusRes.status) {
            setGitStatus(statusRes.status)
        }
    }

    useEffect(() => {
        loadBackups()
        loadGitData()
    }, [])

    async function handleCreate() {
        if (!newName.trim()) return
        startTransition(async () => {
            const res = await createBackupAction(newName)
            if (res.success) {
                setNewName('')
                setShowCreate(false)
                await loadBackups()
                alert('Backup created successfully!')
            } else {
                alert('Failed to create backup: ' + res.error)
            }
        })
    }

    async function handleRestore() {
        if (confirmText !== 'RESTORE' || !restoreId) return
        startTransition(async () => {
            const res = await restoreBackupAction(restoreId)
            if (res.success) {
                setRestoreId(null)
                setConfirmText('')
                alert('System restored successfully! Page will reload.')
                window.location.reload()
            } else {
                alert('Restore failed: ' + res.error)
            }
        })
    }

    async function handleDelete(id: string) {
        if (!confirm('Are you sure you want to delete this backup? This action cannot be undone.')) return
        startTransition(async () => {
            const res = await deleteBackupAction(id)
            if (res.success) {
                await loadBackups()
            } else {
                alert('Delete failed: ' + res.error)
            }
        })
    }

    async function handleGitCommit() {
        if (!commitMessage.trim()) return
        startTransition(async () => {
            const res = await createGitBackupAction(commitMessage)
            if (res.success) {
                setCommitMessage('')
                setShowGitCreate(false)
                await loadGitData()
                alert(`Git backup created! Commit: ${res.hash}`)
            } else {
                alert('Failed to create Git backup: ' + res.error)
            }
        })
    }

    async function handleGitPull() {
        if (!confirm('Pull latest changes from GitHub? This will download the latest code.')) return
        startTransition(async () => {
            const res = await pullGitChangesAction()
            if (res.success) {
                await loadGitData()
                alert('Successfully pulled latest changes from GitHub!')
                window.location.reload() // Reload to reflect pulled changes
            } else {
                alert('Pull failed: ' + res.error)
            }
        })
    }

    function formatBytes(bytes: number) {
        if (bytes === 0) return '0 B'
        const k = 1024
        const sizes = ['B', 'KB', 'MB', 'GB']
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            <ConfigNav />
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <ShieldCheck className="text-blue-600" size={32} />
                        Local System Backups
                    </h1>
                    <p className="text-gray-500 mt-1">Snapshot DB, Uploads & Env Config. Saved locally.</p>
                </div>
                <button
                    onClick={() => setShowCreate(true)}
                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 flex items-center gap-2"
                >
                    <Layers size={18} />
                    Create New Backup
                </button>
            </div>

            {/* Backups List */}
            <div className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase">
                            <tr>
                                <th className="px-6 py-4">Backup Name / ID</th>
                                <th className="px-6 py-4">Created At</th>
                                <th className="px-6 py-4">Contents</th>
                                <th className="px-6 py-4">Size (DB + Media)</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-400">Loading backups...</td></tr>
                            ) : backups.length === 0 ? (
                                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-400">No backups found. Create one now.</td></tr>
                            ) : (
                                backups.map((backup) => (
                                    <tr key={backup.backupId} className="hover:bg-gray-50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-gray-900">{backup.name}</div>
                                            <div className="text-xs text-gray-400 font-mono mt-0.5">{backup.backupId}</div>
                                            {backup.warnings.length > 0 && (
                                                <div className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                                                    <AlertTriangle size={12} />
                                                    {backup.warnings.length} warning(s)
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {new Date(backup.createdAt).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                {backup.includes.includes('db') && (
                                                    <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
                                                        <Database size={10} /> DB
                                                    </span>
                                                )}
                                                {backup.includes.includes('uploads') && (
                                                    <span className="bg-emerald-50 text-emerald-600 px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
                                                        <FileBox size={10} /> Media
                                                    </span>
                                                )}
                                                {backup.includes.includes('env') && (
                                                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">.ENV</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600 font-mono">
                                            <div title={`DB: ${formatBytes(backup.sizes.db)} | Uploads: ${formatBytes(backup.sizes.uploads)}`}>
                                                {formatBytes(backup.sizes.total)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => setRestoreId(backup.backupId)}
                                                    className="text-gray-400 hover:text-blue-600 px-3 py-1 rounded border border-gray-200 hover:border-blue-200 transition-all text-sm font-medium"
                                                >
                                                    Restore
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(backup.backupId)}
                                                    className="text-gray-400 hover:text-red-600 px-2 py-1 rounded border border-gray-200 hover:border-red-200 transition-all"
                                                    title="Delete Backup"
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
            </div>

            {/* GIT BACKUPS SECTION */}
            {gitAvailable && (
                <div className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <GitBranch className="text-purple-600" size={24} />
                                    Git Backups (Source Code)
                                </h2>
                                <p className="text-gray-500 text-sm mt-1">Version control for your codebase</p>
                            </div>
                            <div className="flex gap-2">
                                {gitStatus && gitStatus.hasChanges && (
                                    <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                                        <AlertTriangle size={14} />
                                        {gitStatus.changedFiles} uncommitted change{gitStatus.changedFiles !== 1 ? 's' : ''}
                                    </span>
                                )}
                                <button
                                    onClick={handleGitPull}
                                    disabled={isPending}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
                                    title="Pull latest code from GitHub"
                                >
                                    <Download size={18} />
                                    Pull Latest
                                </button>
                                <button
                                    onClick={() => setShowGitCreate(true)}
                                    disabled={!gitStatus?.hasChanges || isPending}
                                    className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                    title="Commit and push your changes"
                                >
                                    <Upload size={18} />
                                    Push Changes
                                </button>
                                <button
                                    onClick={loadGitData}
                                    disabled={isPending}
                                    className="px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-2"
                                    title="Refresh Git Data"
                                >
                                    <RefreshCw size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase">
                                <tr>
                                    <th className="px-6 py-4">Commit</th>
                                    <th className="px-6 py-4">Message</th>
                                    <th className="px-6 py-4">Author</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4">Files</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {gitCommits.length === 0 ? (
                                    <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-400">No commits found</td></tr>
                                ) : (
                                    gitCommits.map((commit) => (
                                        <tr key={commit.hash} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <code className="bg-gray-100 px-2 py-1 rounded text-xs font-mono text-purple-600">
                                                    {commit.shortHash}
                                                </code>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                                                {commit.message}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {commit.author}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {commit.date}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {commit.filesChanged > 0 ? commit.filesChanged : '-'}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* CREATE MODAL */}
            {showCreate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
                        <h2 className="text-xl font-bold mb-4">Create New Backup</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Backup Name</label>
                                <input
                                    autoFocus
                                    type="text"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    placeholder="e.g. Pre Header Fix"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                />
                            </div>
                            <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded">
                                Includes: Database (Postgres Dump), Uploads Folder (/public/uploads), .env snapshot.
                            </div>
                            <div className="flex gap-3 justify-end pt-2">
                                <button
                                    onClick={() => setShowCreate(false)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    disabled={!newName || isPending}
                                    onClick={handleCreate}
                                    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 flex items-center gap-2"
                                >
                                    {isPending && <RefreshCw className="animate-spin" size={16} />}
                                    Create Backup
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* RESTORE MODAL */}
            {restoreId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-red-900/80 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200 border-t-4 border-red-600">
                        <div className="flex items-center gap-3 mb-4 text-red-600">
                            <AlertTriangle size={32} />
                            <h2 className="text-xl font-bold text-gray-900">Danger Zone: Restore</h2>
                        </div>

                        <p className="text-gray-600 mb-4">
                            You are about to restore backup <span className="font-mono font-bold">{restoreId}</span>.
                        </p>

                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 mb-6 bg-red-50 p-4 rounded-lg">
                            <li>Current database <b>will be overwritten</b>.</li>
                            <li>Current uploads <b>will be deleted</b> and replaced.</li>
                            <li>Active .env is <b>NOT</b> touched (check snapshot manually).</li>
                            <li>A safety backup will be created automatically.</li>
                        </ul>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Type <span className="font-bold select-none">RESTORE</span> to confirm
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                                    placeholder="RESTORE"
                                    value={confirmText}
                                    onChange={(e) => setConfirmText(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-3 justify-end pt-2">
                                <button
                                    onClick={() => { setRestoreId(null); setConfirmText('') }}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    disabled={confirmText !== 'RESTORE' || isPending}
                                    onClick={handleRestore}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 flex items-center gap-2 font-bold"
                                >
                                    {isPending && <RefreshCw className="animate-spin" size={16} />}
                                    CONFIRM RESTORE
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* GIT CREATE MODAL */}
            {showGitCreate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <GitCommit className="text-purple-600" size={24} />
                            Create Git Backup
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Commit Message</label>
                                <input
                                    autoFocus
                                    type="text"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    placeholder="e.g. Added backup delete functionality"
                                    value={commitMessage}
                                    onChange={(e) => setCommitMessage(e.target.value)}
                                />
                            </div>
                            {gitStatus && (
                                <div className="text-sm text-gray-500 bg-purple-50 p-3 rounded">
                                    <div className="font-medium mb-1">Changes to commit:</div>
                                    <div>{gitStatus.changedFiles} file{gitStatus.changedFiles !== 1 ? 's' : ''} modified</div>
                                    <div className="text-xs mt-1 text-purple-600">Branch: {gitStatus.branch}</div>
                                </div>
                            )}
                            <div className="flex gap-3 justify-end pt-2">
                                <button
                                    onClick={() => setShowGitCreate(false)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    disabled={!commitMessage.trim() || isPending}
                                    onClick={handleGitCommit}
                                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2"
                                >
                                    {isPending && <RefreshCw className="animate-spin" size={16} />}
                                    Commit & Push
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
