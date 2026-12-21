'use client'

import React, { useState, useEffect } from 'react'
import { getAnalyticsData, type DashboardData } from '@/app/actions'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { Users, MousePointer, Activity, ShoppingCart, FileText } from 'lucide-react'

export function PerformanceDashboard() {
    const [period, setPeriod] = useState('30d')
    const [data, setData] = useState<DashboardData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchData() {
            setLoading(true)
            try {
                const [gaRes, metaRes] = await Promise.all([
                    fetch(`/api/admin/analytics/ga4?period=${period}`),
                    fetch(`/api/admin/analytics/meta?period=${period}`)
                ])

                const gaData = await gaRes.json()
                const metaData = await metaRes.json()

                if (gaData.error) console.error("GA4 Error:", gaData.error)
                if (metaData.error) console.error("Meta Error:", metaData.error)

                setData({
                    period,
                    summary: {
                        gaUsers: gaData.summary?.gaUsers || 0,
                        gaSessions: gaData.summary?.gaSessions || 0,
                        gaPageviews: gaData.summary?.gaPageviews || 0,
                        metaLeads: metaData.summary?.metaLeads || 0,
                        metaPurchases: metaData.summary?.metaPurchases || 0
                    },
                    gaChart: gaData.chart || [],
                    metaChart: metaData.chart || []
                })
            } catch (error) {
                console.error("Failed to fetch dashboard data", error)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [period])

    if (loading) return <div className="p-8 text-center text-gray-500">Loading metrics...</div>
    // Allow rendering empty data if fetch failed partly, or check if data is null
    if (!data) return <div className="p-8 text-center text-red-500">Failed to load analytics data.</div>

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Real-time Overview</h2>
                <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className="border rounded-md px-4 py-2 bg-white shadow-sm"
                >
                    <option value="today">Today</option>
                    <option value="7d">Last 7 Days</option>
                    <option value="30d">Last 30 Days</option>
                    <option value="90d">Last 90 Days</option>
                    <option value="12m">Last 12 Months</option>
                </select>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="bg-white p-6 rounded-lg shadow border border-l-4 border-l-orange-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active Users</p>
                            <h3 className="text-2xl font-bold mt-1 text-gray-900">{data.summary.gaUsers.toLocaleString()}</h3>
                        </div>
                        <Users className="text-orange-500 opacity-50" size={24} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow border border-l-4 border-l-orange-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Sessions</p>
                            <h3 className="text-2xl font-bold mt-1 text-gray-900">{data.summary.gaSessions.toLocaleString()}</h3>
                        </div>
                        <MousePointer className="text-orange-500 opacity-50" size={24} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow border border-l-4 border-l-orange-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Page Views</p>
                            <h3 className="text-2xl font-bold mt-1 text-gray-900">{(data.summary.gaPageviews || 0).toLocaleString()}</h3>
                        </div>
                        <Activity className="text-orange-500 opacity-50" size={24} />
                    </div>
                </div>

                {/* Combined Meta Stats or Separate? Layout asks for 5 cols. I have Users, Sessions, [Gap], Leads, Sales? */}
                {/* Previous layout had 5 cards. Columns 3, 4, 5 were Meta. */}
                {/* 3rd Card was "Meta Events" */}
                {/* 4th Card was "Meta Leads" */}
                {/* 5th Card was "Meta Sales" */}

                {/* I will keep similar structure but maybe use PageViews for 3rd spot if GA provides it? Yes I added gaPageviews */}

                <div className="bg-white p-6 rounded-lg shadow border border-l-4 border-l-blue-600">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Meta Leads</p>
                            <h3 className="text-2xl font-bold mt-1 text-gray-900">{data.summary.metaLeads.toLocaleString()}</h3>
                        </div>
                        <FileText className="text-blue-600 opacity-50" size={24} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow border border-l-4 border-l-blue-600">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Meta Sales</p>
                            <h3 className="text-2xl font-bold mt-1 text-gray-900">{data.summary.metaPurchases.toLocaleString()}</h3>
                        </div>
                        <ShoppingCart className="text-blue-600 opacity-50" size={24} />
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* GA4 Traffic Chart */}
                <div className="bg-white p-6 rounded-lg shadow border">
                    <h3 className="text-lg font-bold mb-6 text-gray-800 border-b pb-2 flex items-center gap-2">
                        <span className="w-3 h-3 bg-orange-500 rounded-full inline-block"></span>
                        Google Analytics Traffic
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data.gaChart}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="date" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="users" stroke="#F97316" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Users" />
                                <Line type="monotone" dataKey="sessions" stroke="#FDBA74" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Sessions" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Meta Events Chart */}
                <div className="bg-white p-6 rounded-lg shadow border">
                    <h3 className="text-lg font-bold mb-6 text-gray-800 border-b pb-2 flex items-center gap-2">
                        <span className="w-3 h-3 bg-blue-600 rounded-full inline-block"></span>
                        Meta Pixel Conversions
                    </h3>
                    <div className="h-[300px] w-full">
                        {data.metaChart.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data.metaChart}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="date" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        cursor={{ fill: '#EFF6FF' }}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="pageView" fill="#93C5FD" radius={[4, 4, 0, 0]} name="Page Views" />
                                    <Bar dataKey="lead" fill="#2563EB" radius={[4, 4, 0, 0]} name="Leads" />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex h-full items-center justify-center text-gray-400 text-sm">
                                No temporal data available. See totals above.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
