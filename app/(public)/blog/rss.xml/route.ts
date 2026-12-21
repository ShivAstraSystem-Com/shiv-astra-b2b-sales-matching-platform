import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSiteUrl } from '@/lib/site-config'

/**
 * Phase 7A: Blog Distribution Readiness
 * RSS Feed for published blog posts
 * Route: /blog/rss.xml
 */
export async function GET() {
    try {
        const blogs = await prisma.blogPost.findMany({
            where: {
                status: 'published',
                editorialStatus: 'approved'
            },
            include: {
                author: true
            },
            orderBy: { publishedAt: 'desc' },
            take: 50 // Limit to 50 most recent posts
        })

        const siteUrl = getSiteUrl()
        const buildDate = new Date().toUTCString()

        const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ShivAstra Blog</title>
    <link>${siteUrl}/blog</link>
    <description>Insights on content systems, sales automation, and business growth</description>
    <language>en</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${siteUrl}/blog/rss.xml" rel="self" type="application/rss+xml" />
    ${blogs.map(blog => `
    <item>
      <title><![CDATA[${blog.title}]]></title>
      <link>${siteUrl}/blog/${blog.slug}</link>
      <description><![CDATA[${blog.excerpt || ''}]]></description>
      <author><![CDATA[${blog.author.name}]]></author>
      <pubDate>${blog.publishedAt ? new Date(blog.publishedAt).toUTCString() : ''}</pubDate>
      <guid isPermaLink="true">${siteUrl}/blog/${blog.slug}</guid>
    </item>`).join('')}
  </channel>
</rss>`

        return new NextResponse(rssXml, {
            headers: {
                'Content-Type': 'application/xml',
                'Cache-Control': 'public, max-age=3600, s-maxage=3600'
            }
        })
    } catch (error) {
        console.error('RSS feed generation error:', error)
        return new NextResponse('Error generating RSS feed', { status: 500 })
    }
}
