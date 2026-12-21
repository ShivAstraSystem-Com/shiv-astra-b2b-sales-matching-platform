import { prisma } from '@/lib/prisma'

/**
 * Extracts searchable text from a page's sections
 */
function extractPageText(page: any): string {
    let text = `${page.title || ''} ${page.metaTitle || ''} ${page.metaDescription || ''}\n`;

    if (page.sections && Array.isArray(page.sections)) {
        page.sections.forEach((section: any) => {
            const content = section.content;
            if (!content || !content.props) return;

            // Common text props
            const props = content.props;
            const fields = [
                'title', 'subtitle', 'heading', 'subheading', 'description',
                'ctaText', 'ctaLabel', 'badgeText', 'footerNote',
                'policyText', 'defaultMessage' // Policy/Legal specific
            ];

            fields.forEach(field => {
                if (props[field] && typeof props[field] === 'string') {
                    text += props[field] + '\n';
                }
            });

            // Handle Repeater Items (e.g. features, lists, faqs)
            if (props.items && Array.isArray(props.items)) {
                props.items.forEach((item: any) => {
                    // Extract basic string values from the flat item schema
                    Object.values(item).forEach(val => {
                        if (typeof val === 'string' && val.length > 2 && !val.startsWith('/') && !val.startsWith('http')) {
                            text += val + '.\n';
                        }
                    });

                    // Handle nested items (e.g. features list inside a card)
                    if (item.itemItems && Array.isArray(item.itemItems)) {
                        item.itemItems.forEach((subItem: any) => {
                            if (subItem.text) text += subItem.text + '.\n';
                        });
                    }
                });
            }
        });
    }

    return text.trim();
}

/**
 * Indexes a single page into the SearchIndex table
 */
export async function indexPage(pageId: string) {
    try {
        const page = await prisma.page.findUnique({
            where: { id: pageId },
            include: { sections: { orderBy: { sortOrder: 'asc' } } }
        });

        if (!page) {
            console.error(`Index Error: Page ${pageId} not found`);
            return;
        }

        // Only index published or draft pages? 
        // Guide should probably reflect what is currently in the builder/CMS, 
        // but ideally only 'published'. For now, we index everything ensuring admin updates reflect immediately.

        const rawText = extractPageText(page);
        if (!rawText) return;

        // Naive tokenization for keyword search
        const tokens = rawText.toLowerCase().split(/\s+/).filter(t => t.length > 2).join(' ');

        // Delete existing index for this page (Full overwrite strategy)
        await prisma.searchIndex.deleteMany({
            where: { pageId }
        });

        // Create new index entry
        // In a real RAG, we would split this into chunks (e.g., per section).
        // For this V1, we store the whole page content as one "Context Chunk" to retrieve.
        await prisma.searchIndex.create({
            data: {
                pageId: page.id,
                content: rawText,
                tokens: tokens,
                url: page.slug === '/' ? '/' : `/${page.slug}`
            }
        });

        console.log(`Indexed Page: ${page.title} (${page.slug})`);

    } catch (error) {
        console.error('Failed to index page:', error);
    }
}

/**
 * Rebuilds the index for ALL pages
 */
export async function rebuildIndex() {
    try {
        // Clear all
        await prisma.searchIndex.deleteMany({});

        const pages = await prisma.page.findMany({
            select: { id: true }
        });

        for (const p of pages) {
            await indexPage(p.id);
        }

        return { success: true, count: pages.length };
    } catch (error) {
        console.error('Failed to rebuild index:', error);
        return { success: false, error: 'Database error' };
    }
}
