'use client'

import { useState } from 'react';
import { TEAM_MODULES } from '@/lib/team-registry';
import { createTeamUser, updateTeamUser, deleteTeamUser } from '@/app/actions/team-management';
import { UserPlus, Edit, Trash2, Key, Shield, CheckCircle2, XCircle } from 'lucide-react';
import { TeamUser, TeamPermission } from '@/lib/generated/prisma-client';

interface TeamUserWithPermissions extends TeamUser {
    permissions: TeamPermission[];
}

interface TeamAccessUIProps {
    teamUsers: TeamUserWithPermissions[];
}

export function TeamAccessUI({ teamUsers }: TeamAccessUIProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<TeamUserWithPermissions | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const result = editingUser
            ? await updateTeamUser(editingUser.id, formData)
            : await createTeamUser(formData);

        if (result.error) {
            setError(result.error);
            setLoading(false);
        } else {
            setIsModalOpen(false);
            setEditingUser(null);
            setLoading(false);
        }
    };

    const handleEdit = (user: any) => {
        setEditingUser(user);
        setIsModalOpen(true);
        setError(null);
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this team user?')) {
            await deleteTeamUser(id);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Team Access Management</h1>
                    <p className="text-sm text-slate-500">Manage internal team logins and their permissions</p>
                </div>
                <button
                    onClick={() => { setEditingUser(null); setIsModalOpen(true); setError(null); }}
                    className="flex items-center gap-2 px-4 py-2 bg-[var(--matte-blue)] text-white rounded-lg hover:bg-[var(--matte-blue-hover)] transition-all"
                >
                    <UserPlus size={18} />
                    <span>Add Team User</span>
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Name / Username</th>
                            <th className="px-6 py-4">Modules</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Last Login</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {teamUsers.map((user) => (
                            <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-medium text-slate-900">{user.name}</span>
                                        <span className="text-xs text-slate-400">{user.username}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-wrap gap-1">
                                        {user.permissions.map((p: any) => (
                                            <span key={p.id} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-bold uppercase">
                                                {p.moduleKey.replace('_', ' ')}
                                            </span>
                                        ))}
                                        {user.permissions.length === 0 && <span className="text-slate-400 text-xs italic">No permissions</span>}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-1">
                                        {user.isActive ? (
                                            <span className="flex items-center gap-1 text-[var(--matte-green)] text-xs font-bold uppercase">
                                                <CheckCircle2 size={12} /> Active
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-red-500 text-xs font-bold uppercase">
                                                <XCircle size={12} /> Inactive
                                            </span>
                                        )}
                                        {user.loginAttempts >= 5 && (
                                            <span className="flex items-center gap-1 text-orange-600 text-[10px] font-bold uppercase bg-orange-50 px-1 rounded">
                                                <Key size={10} /> Locked (Manual)
                                            </span>
                                        )}
                                        {user.lockoutUntil && new Date(user.lockoutUntil) > new Date() && (
                                            <span className="flex items-center gap-1 text-orange-600 text-[10px] font-bold uppercase bg-orange-50 px-1 rounded">
                                                <Key size={10} /> Temp Locked
                                            </span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-500 text-xs">
                                    {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : 'Never'}
                                </td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button
                                        onClick={() => handleEdit(user)}
                                        className="p-2 text-slate-400 hover:text-[var(--matte-blue)] transition-colors"
                                        title="Edit User"
                                    >
                                        <Edit size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                                        title="Delete User"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-900">{editingUser ? 'Edit' : 'Add'} Team User</h2>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-slate-400 hover:text-slate-500"
                                title="Close Modal"
                            >
                                <Trash2 size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                                    {error}
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase">Display Name</label>
                                    <input id="name" name="name" defaultValue={editingUser?.name} required className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[var(--matte-blue)]" />
                                </div>
                                <div className="space-y-1">
                                    <label htmlFor="username" className="text-xs font-bold text-slate-500 uppercase">Username / ID</label>
                                    <input id="username" name="username" defaultValue={editingUser?.username} readOnly={!!editingUser} required className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[var(--matte-blue)] disabled:bg-slate-50" />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="password" className="text-xs font-bold text-slate-500 uppercase">{editingUser ? 'Reset Password (Optional)' : 'Password'}</label>
                                <div className="relative">
                                    <input id="password" name="password" type="password" required={!editingUser} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[var(--matte-blue)]" />
                                    <Key className="absolute right-3 top-2.5 text-slate-300" size={16} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                    <Shield size={14} /> Module Permissions
                                </label>
                                <div className="grid grid-cols-2 gap-2 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    {TEAM_MODULES.map(m => (
                                        <label key={m.key} className="flex items-center gap-2 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                name="moduleKeys"
                                                value={m.key}
                                                defaultChecked={editingUser?.permissions?.some((p: TeamPermission) => p.moduleKey === m.key)}
                                                className="w-4 h-4 rounded text-[var(--matte-blue)] focus:ring-[var(--matte-blue)] cursor-pointer"
                                            />
                                            <span className="text-sm text-slate-700 group-hover:text-slate-900">{m.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 py-2">
                                <div className="flex items-center gap-2">
                                    <input type="checkbox" name="isActive" id="isActive" defaultChecked={editingUser ? editingUser.isActive : true} className="w-4 h-4 rounded text-[var(--matte-green)] focus:ring-[var(--matte-green)]" />
                                    <label htmlFor="isActive" className="text-sm font-medium text-slate-700 cursor-pointer">Account Active</label>
                                </div>

                                {editingUser && (editingUser.loginAttempts >= 3 || editingUser.lockoutUntil) && (
                                    <div className="flex items-center gap-2">
                                        <input type="checkbox" name="resetAttempts" id="resetAttempts" className="w-4 h-4 rounded text-orange-500 focus:ring-orange-500" />
                                        <label htmlFor="resetAttempts" className="text-sm font-medium text-orange-600 cursor-pointer">Unlock Account (Reset attempts)</label>
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-3 pt-4 border-t border-slate-100">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 font-medium">Cancel</button>
                                <button type="submit" disabled={loading} className={`flex-1 px-4 py-2 bg-[var(--matte-blue)] text-white rounded-lg hover:bg-[var(--matte-blue-hover)] font-medium ${loading ? 'opacity-70' : ''}`}>
                                    {loading ? 'Saving...' : 'Save User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
