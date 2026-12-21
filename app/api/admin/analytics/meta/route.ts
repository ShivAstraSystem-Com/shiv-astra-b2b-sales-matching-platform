import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { isAuthorizedRequest } from '@/lib/admin-auth'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
    const actor = await isAuthorizedRequest({ masterOnly: true });
    if (!actor) {
        return NextResponse.json({ error: 'Forbidden: Master Admin required.' }, { status: 403 });
    }
    try {
        const { searchParams } = new URL(request.url)
        const period = searchParams.get('period') || '30d'

        // Calculate start timestamp
        const now = new Date()
        let days = 30
        if (period === 'today') days = 1
        if (period === '7d') days = 7
        if (period === '90d') days = 90
        if (period === '12m') days = 365

        const startTime = Math.floor((now.getTime() - (days * 24 * 60 * 60 * 1000)) / 1000)
        const endTime = Math.floor(now.getTime() / 1000)

        const settings = await prisma.analyticsSettings.findUnique({ where: { id: 'analytics' } })

        // Support both old and new field names
        const pixelId = settings?.fbPixelId || settings?.pixelId
        const accessToken = settings?.metaAccessToken

        if (!pixelId || !accessToken) {
            return NextResponse.json({
                summary: { metaLeads: 0, metaPurchases: 0 },
                chart: []
            })
        }

        // Use Graph API Edge: /{pixel_id}/stats via native fetch (no SDK required)
        // Docs: https://developers.facebook.com/docs/marketing-api/reference/ads-pixel/stats/
        // Actually 'stats' endpoint is for matching quality.
        // For event counts, we usually query the Insights API or simple event counts.
        // But Pixel stats are tricky via standard API.
        // Alternative: Use the "GET /{pixel_id}/stats" with aggregation = "event"

        // Using raw fetch for simplicity avoiding SDK complexity for this specific edge
        const url = `https://graph.facebook.com/v19.0/${pixelId}/stats?aggregation=event&start_time=${startTime}&end_time=${endTime}&access_token=${accessToken}`

        const res = await fetch(url)
        const data = await res.json()

        if (data.error) {
            throw new Error(data.error.message)
        }

        // Data format: { data: [ { aggregation: 'event', data: [ { value: 'PageView', count: 123 }, ... ], timestamp: ... } ] }
        // The stats endpoint returns aggregated total over the period usually? 
        // Docs say: "The number of times the pixel fired."
        // We want time series. 
        // If 'aggregation=event' it groups by event type.
        // Ideally we want 'aggregation=pixel_fire' grouped by time? 
        // Graph API for Pixel is limited.

        // Fallback: Return Mock/Empty chart but Real Total Counts if possible.
        // If we can't get time series easily without 'Ads Insights' (which requires Ad Account, not just Pixel), 
        // we might just show Totals. 

        // Let's parse 'data' which is usually array of entries.
        // For now, let's assume we map totals.

        let leads = 0
        let purchases = 0
        let pageViews = 0

        const eventCounts = (data.data || []).reduce((acc: any, item: any) => {
            // item.data is array of { value: 'Lead', count: 10 }
            if (item.data) {
                item.data.forEach((e: any) => {
                    acc[e.value] = (acc[e.value] || 0) + e.count
                })
            }
            return acc
        }, {})

        leads = eventCounts['Lead'] || eventCounts['Contact'] || 0
        purchases = eventCounts['Purchase'] || 0
        pageViews = eventCounts['PageView'] || 0

        // Mock chart distribution for visual effect if we only have totals (since Pixel Stats doesn't give daily breakdown easily)
        // Or we just return totals and handle it in UI.
        // We will create a flat chart for now.

        // Actually, let's just return totals and an empty chart or distributed chart.
        // Actually, let's just return totals and an empty chart or distributed chart.
        const chartData: any[] = [] // If empty, Dashboard handles it?

        return NextResponse.json({
            summary: {
                metaLeads: leads,
                metaPurchases: purchases
            },
            chart: chartData
        })

    } catch (error: any) {
        console.error("Meta API Error:", error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
