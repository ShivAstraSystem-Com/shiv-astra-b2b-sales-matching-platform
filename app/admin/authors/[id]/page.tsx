import { getAuthor, createAuthor, updateAuthor } from '@/app/actions/blog-actions'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AuthorEditorPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const isNew = id === 'new'
    const author = !isNew ? await getAuthor(id) : null

    async function handleSubmit(formData: FormData) {
        'use server'

        const rawData = {
            name: formData.get('name'),
            slug: formData.get('slug') || (formData.get('name') as string).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            profileImage: formData.get('profileImage'),
            bio: formData.get('bio'),
            role: formData.get('role'),
            isActive: formData.get('isActive') === 'true',
            socialLinks: {
                twitter: formData.get('twitter'),
                linkedin: formData.get('linkedin')
            }
        }

        if (isNew) {
            await createAuthor(rawData)
        } else {
            await updateAuthor(id, rawData)
        }
        redirect('/admin/authors')
    }

    return (
        <div className="p-8 max-w-4xl mx-auto pb-20">
            <Link href="/admin/authors" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6">
                <ArrowLeft size={16} /> Back to Authors
            </Link>

            <form action={handleSubmit}>
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">{isNew ? 'New Author' : 'Edit Author'}</h1>
                        <p className="text-gray-500 mt-1">{isNew ? 'Create a new author profile.' : `Editing ${author?.name}`}</p>
                    </div>
                    <button
                        type="submit"
                        className="flex items-center gap-2 bg-[var(--matte-green)] text-white px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity font-medium"
                    >
                        <Save size={18} />
                        <span>{isNew ? 'Create Author' : 'Update Profile'}</span>
                    </button>
                </div>

                <div className="grid gap-8">
                    {/* CORE INFO */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                        <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3">Core Information</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Display Name</label>
                                <input
                                    name="name"
                                    defaultValue={author?.name}
                                    required
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                    placeholder="e.g. Dr. John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Status</label>
                                <select
                                    name="isActive"
                                    defaultValue={author?.isActive ? 'true' : 'false'}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                >
                                    <option value="true">Active</option>
                                    <option value="false">Inactive</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Profile Image URL</label>
                                <input
                                    name="profileImage"
                                    defaultValue={author?.profileImage || ''}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                    placeholder="https://..."
                                />
                                <p className="text-xs text-slate-400">Paste absolute URL of the image.</p>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Role / Credibility</label>
                                <input
                                    name="role"
                                    defaultValue={author?.role || ''}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                    placeholder="e.g. Senior Consultant (15+ Years)"
                                />
                            </div>
                        </div>
                    </div>

                    {/* BIO */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                        <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3">Biography</h2>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Detailed Bio</label>
                            <textarea
                                name="bio"
                                defaultValue={author?.bio || ''}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)] h-40"
                                placeholder="Full markdown bio for author profile."
                            />
                        </div>
                    </div>

                    {/* SOCIALS */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                        <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3">Social Links</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">LinkedIn URL</label>
                                <input
                                    name="linkedin"
                                    defaultValue={(author?.socialLinks as any)?.linkedin || ''}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Twitter URL</label>
                                <input
                                    name="twitter"
                                    defaultValue={(author?.socialLinks as any)?.twitter || ''}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}
