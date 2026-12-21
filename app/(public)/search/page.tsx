import { prisma } from '@/lib/prisma';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Search Results | ShivAstra System',
    description: 'Search for content across the ShivAstra System.',
};

export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    // 🔥 TASK 2 — FIX BUILD SAFETY
    const isBuild =
        process.env.NEXT_PHASE === 'phase-production-build' ||
        process.env.npm_lifecycle_event === 'build';

    if (isBuild) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center bg-transparent mt-20">
                <h1 className="text-3xl font-bold mb-4">Search</h1>
                <p className="text-muted-foreground">Building...</p>
            </div>
        );
    }

    // 1. Read query param
    const resolvedParams = await searchParams;
    const query = typeof resolvedParams.q === 'string' ? resolvedParams.q : '';

    let results: Array<{
        id: string;
        content: string;
        tokens: string | null;
        url: string;
        page: { title: string; slug: string } | null;
    }> = [];

    // 2. Query database ONLY if query exists
    if (query) {
        // SearchIndex model does not have a `title` field directly based on earlier schema inspection, 
        // it relates to `Page` which has a title. We'll search `content` and `tokens`.
        results = await prisma.searchIndex.findMany({
            where: {
                OR: [
                    { content: { contains: query, mode: 'insensitive' } },
                    { tokens: { contains: query, mode: 'insensitive' } }
                ]
            },
            take: 10,
            include: {
                page: { select: { title: true, slug: true } }
            }
        });
    }

    return (
        <div className="min-h-[50vh] max-w-4xl mx-auto px-4 py-24 mt-10">
            <h1 className="text-4xl font-bold mb-8">Search Results</h1>
            
            <form method="GET" action="/search" className="mb-12 flex gap-4">
                <input
                    type="text"
                    name="q"
                    defaultValue={query}
                    placeholder="Search..."
                    className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                />
                <button type="submit" className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition">
                    Search
                </button>
            </form>

            <div className="space-y-6">
                {!query ? (
                    <div className="text-center text-gray-500 py-12 bg-gray-50 rounded-lg">
                        <p className="text-lg">Search your query</p>
                    </div>
                ) : results.length === 0 ? (
                    <div className="text-center text-gray-500 py-12 bg-gray-50 rounded-lg">
                        <p className="text-lg">No results found for &quot;{query}&quot;</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {results.map((result) => (
                            <div key={result.id} className="p-6 bg-white border rounded-xl hover:shadow-md transition">
                                <Link href={result.url || (result.page ? `/${result.page.slug}` : '#')}>
                                    <h2 className="text-xl font-semibold text-blue-600 hover:underline mb-2">
                                        {result.page?.title || "Result Page"}
                                    </h2>
                                </Link>
                                <p className="text-sm text-gray-500 mb-3">{result.url || `/${result.page?.slug}`}</p>
                                <p className="text-gray-700 line-clamp-3">
                                    {result.content 
                                        ? (result.content.length > 150 ? result.content.substring(0, 150) + "..." : result.content) 
                                        : "No snippet available."}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
