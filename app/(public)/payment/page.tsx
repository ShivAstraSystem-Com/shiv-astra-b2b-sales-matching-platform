import React from 'react';
import { prisma } from '@/lib/prisma';
import PaymentClientPage from '@/components/sections/restored/payment-client-page';
import { notFound } from 'next/navigation';
import { getPaymentSettings } from '@/app/actions/payment-actions';

export const dynamic = 'force-dynamic';

export default async function PaymentPage({
    searchParams
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const params = await searchParams;

    // 1. Fetch Page Content (CM)
    const page = await prisma.page.findFirst({
        where: { slug: 'payment' },
        include: { sections: { orderBy: { sortOrder: 'asc' } } }
    });

    if (!page) {
        notFound();
    }

    // 2. Fetch & Sanitize Payment Settings
    const allSettings = await getPaymentSettings();
    const { razorpaySecret, cashfreeSecret, stripeSecretKey, phonepeSaltKey, phonepeSaltIndex, activeGateway, ...safeSettings } = allSettings as any;

    // Explicitly include activeGateway so frontend knows what to render
    const publicSettings = { ...safeSettings, activeGateway };

    // 3. Parse Context
    const plan = typeof params.plan === 'string' ? params.plan : null;
    console.log('[PaymentPage] SearchParams:', params, 'Plan:', plan);
    const service = typeof params.service === 'string' ? params.service : null;

    // 4. Map Sections
    const sections = page.sections.map(s => ({
        id: s.id,
        type: s.type,
        content: typeof s.content === 'string' ? JSON.parse(s.content) : s.content,
        isHidden: (s as any).isHidden
    }));

    const visibleSections = sections.filter((s: any) => s.isHidden !== true);

    return (
        <PaymentClientPage
            sections={visibleSections}
            paymentSettings={publicSettings}
            planContext={{ plan, service }}
        />
    );
}
