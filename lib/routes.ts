export const ROUTES = {
    HOME: '/',
    SERVICES: '/services',
    SERVICES_CONTENT_SYSTEM: '/services/content-system',
    PRICING: '/pricing',
    PAYMENT: '/payment',
    PAYMENT_OPTIONS: '/payment-options',
    WORK: '/case-studies',
    CASE_STUDIES: '/case-studies',
    ABOUT: '/about',
    CONTACT: '/contact',
    FAQ: '/faq',
    AGENT: '/agent',
    LEGAL_PRIVACY: '/privacy',
    LEGAL_TERMS: '/terms',
    LEGAL_CONSENT: '/consent',
    LEGAL_COOKIES: '/cookies',
    LEGAL_DMCA: '/dmca',
    SITEMAP: '/sitemap',
    PAYMENT_REFUND_POLICY: '/payment-refund',
    WHATSAPP: 'https://wa.me/910000000000?text=Hi%20ShivAstra%2C%20please%20guide%20me%20on%20the%20right%20service%20for%20my%20business.'
} as const;

export const getPaymentRoute = (planName: string) => `${ROUTES.PAYMENT_OPTIONS}?plan=${encodeURIComponent(planName)}`;

export const ANCHORS = {
    CONTENT_SYSTEM: 'content-system',
    LEAD_SYSTEM: 'lead-system',
    PRICING_TABLE: 'pricing-table',
    FAQ: 'faq',
    CONTACT_FORM: 'contact-form',
} as const;
