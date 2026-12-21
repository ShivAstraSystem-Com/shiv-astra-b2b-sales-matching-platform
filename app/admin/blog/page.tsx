import { getBlogs, deleteBlog } from '@/app/actions/blog-actions'
import Link from 'next/link'
import { Plus, Edit2, Trash2, Eye } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function BlogsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
    const { page } = await searchParams
    const currentPage = Number(page) || 1
    const { blogs, total, totalPages } = await getBlogs(currentPage, 10, true)

    async function handleDelete(formData: FormData) {
        'use server'
        const id = formData.get('id') as string
        await deleteBlog(id)
    }

    return (
        <div className="p-8 max-w-7xl mx-auto pb-20">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Blog Posts</h1>
                    <p className="text-gray-500 mt-1">Manage content, SEO, and authors.</p>
                </div>
                <Link
                    href="/admin/blog/new"
                    className="flex items-center gap-2 bg-[var(--matte-blue)] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                    <Plus size={18} />
                    <span>Create Post</span>
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Title</th>
                            <th className="px-6 py-4">Author</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Published</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {blogs.map((blog) => (
                            <tr key={blog.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-900 max-w-md truncate">
                                    {blog.title}
                                </td>
                                <td className="px-6 py-4 text-slate-600">
                                    {blog.author?.name || <span className="text-red-400">No Author</span>}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wide ${blog.status === 'published' ? 'bg-[var(--matte-green)]/10 text-[var(--matte-green)]' : 'bg-slate-100 text-slate-500'}`}>
                                        {blog.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500">
                                    {blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString() : '-'}
                                </td>
                                <td className="px-6 py-4 text-right flex justify-end gap-3 z-10 relative">
                                    <Link href={`/admin/blog/${blog.id}`} className="text-slate-400 hover:text-[var(--matte-blue)]">
                                        <Edit2 size={16} />
                                    </Link>
                                    <form action={handleDelete}>
                                        <input type="hidden" name="id" value={blog.id} />
                                        <button type="submit" className="text-slate-400 hover:text-red-500">
                                            <Trash2 size={16} />
                                        </button>
                                    </form>
                                    {blog.slug && (
                                        <a href={`/blog/${blog.slug}`} target="_blank" className="text-slate-400 hover:text-[var(--matte-green)]">
                                            <Eye size={16} />
                                        </a>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {blogs.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                    No blogs found. Start writing!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination UI - Generic */}
            {totalPages > 1 && (
                <div className="flex justify-center mt-6 gap-2">
                    {Array.from({ length: totalPages }).map((_, i) => (
                        <Link
                            key={i}
                            href={`/admin/blog?page=${i + 1}`}
                            className={`px-3 py-1 rounded border ${currentPage === i + 1 ? 'bg-[var(--matte-blue)] text-white border-[var(--matte-blue)]' : 'bg-white text-slate-600 border-slate-200'}`}
                        >
                            {i + 1}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}
