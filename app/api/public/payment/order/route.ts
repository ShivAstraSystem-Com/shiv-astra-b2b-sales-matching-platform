import { NextRequest, NextResponse } from 'next/server'
import { createPaymentOrder } from '@/app/actions/payment-actions'

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()

        // Use the server action to create order and get checkout URL
        const result = await createPaymentOrder({
            amount: body.amount,
            currency: body.currency,
            customerName: body.customerName,
            customerEmail: body.email,
            customerPhone: body.phone,
            description: body.description,
            gatewayType: body.gatewayType
        })

        if (!result.success) {
            return NextResponse.json({ error: result.error }, { status: 400 })
        }

        return NextResponse.json(result)
    } catch (error) {
        console.error("Payment Order API Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
