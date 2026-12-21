import Link from 'next/link'
import { Calendar, User } from 'lucide-react'

interface BlogCardProps {
    blog: any // Keeping strict types loose for now to match prisma return
}

export function BlogCard({ blog }: BlogCardProps) {
    return (
        <Link href={`/blog/${blog.slug}`} className="group flex flex-col bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all h-full">
            {/* Image */}
            <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                {blog.featuredImage ? (
                    <img
                        src={blog.featuredImage}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 bg-slate-50">
                        <span className="text-4xl font-bold opacity-20">LOGO</span>
                    </div>
                )}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-[var(--matte-blue)] uppercase tracking-wider">
                    Blog
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-5">
                {/* Author */}
                <div className="flex items-center gap-3 mb-4">
                    {blog.author?.profileImage ? (
                        <img src={blog.author.profileImage} alt={blog.author.name} className="w-8 h-8 rounded-full object-cover shadow-sm bg-white" />
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                            <User size={14} />
                        </div>
                    )}
                    <div>
                        <span className="block text-sm font-bold text-slate-900 leading-tight">{blog.author?.name || 'ShivAstra Team'}</span>
                        {blog.author?.role && <span className="block text-[10px] uppercase tracking-wider font-semibold text-slate-400">{blog.author.role}</span>}
                    </div>
                </div>

                {/* Date */}
                {blog.publishedAt && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                        <Calendar size={12} />
                        <span>{new Date(blog.publishedAt).toLocaleDateString()}</span>
                    </div>
                )}

                <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-[var(--matte-blue)] transition-colors">
                    {blog.title}
                </h3>

                <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-1">
                    {blog.excerpt}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-100">
                    <span className="text-sm font-semibold text-[var(--matte-blue)] flex items-center gap-2 group-hover:gap-3 transition-all">
                        Read Article
                        <span aria-hidden="true">&rarr;</span>
                    </span>
                </div>
            </div>
        </Link>
    )
}
