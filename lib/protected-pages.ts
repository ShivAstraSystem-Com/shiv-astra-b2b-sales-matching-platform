export const PROTECTED_PAGE_SLUGS = [
    '/',
    '/home', // Alias
    'services',
    'pricing',
    'pricing/content-system',
    'payment',
    'case-studies'
];

export const isProtectedPage = (slug: string) => {
    const normalized = slug.startsWith('/') ? slug.substring(1) : slug;
    // Handle root specially
    if (slug === '/' || slug === '') return true;

    return PROTECTED_PAGE_SLUGS.some(p => {
        const pNorm = p.startsWith('/') ? p.substring(1) : p;
        return pNorm === normalized;
    });
};
