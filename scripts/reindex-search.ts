
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Helper to extract text from JSON content
function extractText(obj: any): string[] {
    const texts: string[] = []
    if (!obj) return texts

    if (typeof obj === 'string') {
        // limit size?
        if (obj.length > 2 && obj.length < 500) texts.push(obj)
        return texts
    }

    if (Array.isArray(obj)) {
        obj.forEach(item => texts.push(...extractText(item)))
        return texts
    }

    if (typeof obj === 'object') {
        for (const key in obj) {
            // Skip automated fields or ids
            if (key === 'id' || key.includes('Image') || key.includes('Icon') || key.includes('Link')) continue
            texts.push(...extractText(obj[key]))
        }
    }

    return texts
}

async function main() {
    console.log("🔥 Clearing Search Index...")
    await prisma.searchIndex.deleteMany({})

    console.log("📄 Fetching Pages...")
    const pages = await prisma.page.findMany({
        where: { status: 'published' },
        include: { sections: true }
    })

    console.log(`Found ${pages.length} published pages. Indexing...`)

    let totalDocs = 0

    for (const page of pages) {
        // Index Page Meta
        const pageText = [page.title, page.metaDescription, page.keywords].filter(Boolean).join(' ')
        const pageTokens = pageText.toLowerCase().split(/\s+/).filter(t => t.length > 2).join(' ')

        // Create an index entry for the page itself? Or per section?
        // Let's create one for the page summary
        await prisma.searchIndex.create({
            data: {
                id: `idx_page_${page.id}`,
                pageId: page.id,
                url: page.slug === '/' || page.slug === 'home' ? '/' : `/${page.slug}`,
                content: `Page: ${page.title}. ${page.metaDescription || ''}`,
                tokens: pageTokens
            }
        })
        totalDocs++

        // Index Sections
        for (const section of page.sections) {
            const rawTexts = extractText(section.content)
            if (rawTexts.length === 0) continue

            // Join texts
            const contentBody = rawTexts.join('\n')
            if (contentBody.length < 10) continue

            const tokens = contentBody.toLowerCase().split(/\s+/).filter(t => t.length > 2).join(' ')

            await prisma.searchIndex.create({
                data: {
                    pageId: page.id,
                    sectionId: section.id,
                    url: page.slug === '/' || page.slug === 'home' ? `/#${section.id}` : `/${page.slug}#${section.id}`,
                    content: contentBody,
                    tokens: tokens
                }
            })
            totalDocs++
        }
    }

    console.log(`✅ Indexed ${totalDocs} documents.`)
}

main()
    .catch(e => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
