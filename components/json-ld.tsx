import { getBusinessSettings } from '@/app/actions/seo-actions'
import { getSiteUrl } from '@/lib/site-config'

export async function JsonLd() {
    const settings: any = await getBusinessSettings()

    if (!settings?.businessName) return null

    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': `${getSiteUrl()}/#website`,
                url: getSiteUrl(),
                name: settings.businessName || 'ShivAstra System',
                potentialAction: {
                    '@type': 'SearchAction',
                    target: `${getSiteUrl()}/search?q={search_term_string}`,
                    'query-input': 'required name=search_term_string'
                }
            },
            {
                '@type': 'Organization',
                '@id': `${getSiteUrl()}/#organization`,
                name: settings.businessName || 'ShivAstra System',
                url: getSiteUrl(),
                logo: settings.logoUrl || `${getSiteUrl()}/default-logo.png`,
                sameAs: [
                    settings.facebookUrl || 'https://facebook.com/shivastra',
                    settings.twitterUrl || 'https://twitter.com/shivastra',
                    settings.linkedinUrl || 'https://linkedin.com/company/shivastra'
                ].filter(Boolean)
            },
            {
                '@type': settings.businessType || 'LocalBusiness',
                '@id': `${getSiteUrl()}/#localbusiness`,
                name: settings.businessName,
                image: settings.logoUrl,
                description: `Welcome to ${settings.businessName}`,
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: settings.address,
                },
                geo: settings.geoLat && settings.geoLng ? {
                    '@type': 'GeoCoordinates',
                    latitude: settings.geoLat,
                    longitude: settings.geoLng,
                } : undefined,
                url: getSiteUrl(),
                telephone: settings.contactPhone,
                email: settings.contactEmail,
                priceRange: settings.priceRange,
                openingHoursSpecification: settings.openingHours ? settings.openingHours : undefined,
            }
        ]
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    )
}
