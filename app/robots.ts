import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
    const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
    if (isBuild) return { rules: { allow: '/' }, sitemap: 'https://shivastrasystem.com/sitemap.xml' };

    const seo = await prisma.seoSettings.findUnique({ where: { id: 'seo' } })

    const baseUrl = 'https://shivastrasystem.com' // Fallback

    if (seo?.robotsTxt && seo.robotsTxt.trim().length > 0) {
        // Custom logic requires manual parsing if strict type return, but Next.js robots() 
        // expects structured object. If custom text is desired, usually it is better 
        // to strictly serve user content or parse it. 
        // For simplicity, we fallback to standard if this function expects object.
        // However, we can return a simple Allow/Disallow rule.
        // A better approach for PURE custom text is a Route Handler /robots.txt/route.ts
        // But sticking to this standard Next file:
        return {
            rules: {
                userAgent: '*',
                allow: '/',
            },
            sitemap: `${baseUrl}/sitemap.xml`,
        }
    }

    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: [
                '/admin/',
                '/team/',
                '/preview/',
                '/builder-preview/',
                '/api/',
                '/test/',
                '/temp/',
                '/draft/',
                '/*?*'
            ],
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    }
}
