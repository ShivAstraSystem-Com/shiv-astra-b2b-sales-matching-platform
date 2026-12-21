import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { google } from 'googleapis'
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

        // Map period to GA4 date range
        let startDate = '30daysAgo'
        if (period === 'today') startDate = 'today'
        if (period === '7d') startDate = '7daysAgo'
        if (period === '90d') startDate = '90daysAgo'
        if (period === '12m') startDate = '365daysAgo'

        const settings = await prisma.analyticsSettings.findUnique({ where: { id: 'analytics' } })

        if (!settings?.gaServiceAccount || !settings?.ga4PropertyId) {
            return NextResponse.json({
                summary: { gaUsers: 0, gaSessions: 0, gaPageviews: 0 },
                chart: []
            })
        }

        const credentials = JSON.parse(settings.gaServiceAccount)
        const propertyId = settings.ga4PropertyId

        const auth = new google.auth.GoogleAuth({
            credentials,
            scopes: ['https://www.googleapis.com/auth/analytics.readonly'],
        });

        const analyticsData = google.analyticsdata({ version: 'v1beta', auth });

        const [response] = await Promise.all([
            analyticsData.properties.runReport({
                property: `properties/${propertyId}`,
                requestBody: {
                    dateRanges: [{ startDate, endDate: 'today' }],
                    dimensions: [{ name: 'date' }], // YYYYMMDD
                    metrics: [
                        { name: 'activeUsers' },
                        { name: 'sessions' },
                        { name: 'screenPageViews' }
                    ],
                    orderBys: [{ dimension: { orderType: 'ALPHANUMERIC', dimensionName: 'date' } }]
                }
            })
        ])

        const rows = response.data.rows || []

        // Process Summary
        let totalUsers = 0
        let totalSessions = 0
        let totalPageViews = 0

        const chartData = rows.map(row => {
            const dateStr = row.dimensionValues?.[0].value // YYYYMMDD
            const users = parseInt(row.metricValues?.[0].value || '0')
            const sessions = parseInt(row.metricValues?.[1].value || '0')
            const views = parseInt(row.metricValues?.[2].value || '0')

            totalUsers += users
            totalSessions += sessions
            totalPageViews += views

            // Format Date: YYYYMMDD -> MMM DD
            let formattedDate = dateStr || ''
            if (dateStr && dateStr.length === 8) {
                const year = dateStr.substring(0, 4)
                const month = dateStr.substring(4, 6)
                const day = dateStr.substring(6, 8)
                const dateObj = new Date(`${year}-${month}-${day}`)
                formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            }

            return {
                date: formattedDate,
                users,
                sessions,
                pageViews: views
            }
        })

        return NextResponse.json({
            summary: {
                gaUsers: totalUsers,
                gaSessions: totalSessions,
                gaPageviews: totalPageViews
            },
            chart: chartData
        })

    } catch (error: any) {
        console.error("GA4 API Error:", error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
