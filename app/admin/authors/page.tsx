import { getAuthors, deleteAuthor } from '@/app/actions/blog-actions'
import Link from 'next/link'
import { Plus, Edit2, Trash2 } from 'lucide-react'
import { revalidatePath } from 'next/cache'

export const dynamic = 'force-dynamic'

export default async function AuthorsPage() {
    const authors = await getAuthors()

    async function handleDelete(formData: FormData) {
        'use server'
        const id = formData.get('id') as string
        await deleteAuthor(id)
    }

    return (
        <div className="p-8 max-w-7xl mx-auto pb-20">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Authors</h1>
                    <p className="text-gray-500 mt-1">Manage blog authors and their public profiles.</p>
                </div>
                <Link
                    href="/admin/authors/new"
                    className="flex items-center gap-2 bg-[var(--matte-blue)] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                    <Plus size={18} />
                    <span>Add Author</span>
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Title/Role</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Updated</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {authors.map((author) => (
                            <tr key={author.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3">
                                    {author.profileImage && (
                                        <img src={author.profileImage} alt={author.name} className="w-8 h-8 rounded-full object-cover" />
                                    )}
                                    {author.name}
                                </td>
                                <td className="px-6 py-4 text-slate-600">
                                    {author.role || '-'}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wide ${author.isActive ? 'bg-[var(--matte-green)]/10 text-[var(--matte-green)]' : 'bg-slate-100 text-slate-500'}`}>
                                        {author.isActive ? 'active' : 'inactive'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500">
                                    {new Date(author.updatedAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-right flex justify-end gap-3 z-10 relative">
                                    <Link href={`/admin/authors/${author.id}`} className="text-slate-400 hover:text-[var(--matte-blue)]">
                                        <Edit2 size={16} />
                                    </Link>
                                    <form action={handleDelete}>
                                        <input type="hidden" name="id" value={author.id} />
                                        <button type="submit" className="text-slate-400 hover:text-red-500">
                                            <Trash2 size={16} />
                                        </button>
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {authors.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                    No authors found. Create one to get started.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
