'use server'

import crypto from "crypto"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { requireAdmin } from "@/lib/admin-auth"
import { isDemoMode } from "@/lib/demo-mode"

// --- Payment Settings Actions ---

export async function getPaymentSettings() {
    const settings = await prisma.paymentSettings.findUnique({
        where: { id: 'payment' }
    })

    // Return default valid object if null
    if (!settings) {
        return {
            id: 'payment',
            upiEnabled: false,
            upiDeepLink: '',
            upiQrValue: '',
            upiLabel: 'Scan & Pay via UPI',
            bankEnabled: false,
            bankAccountName: '',
            bankAccountNo: '',
            bankIFSC: '',
            bankBankName: '',
            bankBranch: '',
            bankAccountType: '',
            bankDetailsText: '',
            bankQrValue: '',
            manualGatewayEnabled: false,
            manualGatewayLabel: 'Pay Online',
            manualGatewayUrl: '',
            manualGatewayQrValue: '',
            razorpayEnabled: false,
            cashfreeEnabled: false,
            stripeEnabled: false,
            phonepeEnabled: false,
            activeGateway: 'NONE',
            razorpayKey: '',
            razorpaySecret: '',
            cashfreeAppId: '',
            cashfreeSecret: '',
            stripeSecretKey: '',
            stripePublishableKey: '',
            phonepeMerchantId: '',
            phonepeSaltKey: '',
            phonepeSaltIndex: '',
            defaultCurrency: 'INR',
            updatedAt: new Date()
        }
    }
    return settings
}

export async function updatePaymentSettings(prevState: any, formData: FormData) {
    try {
        await requireAdmin({ masterOnly: true })
        // Prioritize 'gateway_selection' (Native Radio) over 'activeGateway' (Hidden/State)
        const activeGatewaySelection = formData.get('gateway_selection') as string;
        const rawActiveGateway = activeGatewaySelection || formData.get('activeGateway') as string;

        console.log("Debug Payment Save - Native:", activeGatewaySelection, "Hidden:", formData.get('activeGateway')); // Debug Log

        const activeGateway = (rawActiveGateway || 'NONE').toUpperCase();

        // Derive enabled flags from activeGateway for consistency
        const razorpayEnabled = activeGateway === 'RAZORPAY';
        const cashfreeEnabled = activeGateway === 'CASHFREE';
        const stripeEnabled = activeGateway === 'STRIPE';
        const phonepeEnabled = activeGateway === 'PHONEPE';

        console.log("Debug Payment Flags:", { razorpayEnabled, cashfreeEnabled, stripeEnabled, phonepeEnabled }); // Debug Log

        const rawData = {
            // UPI (Independent)
            upiEnabled: formData.get('upiEnabled') === 'on',
            upiDeepLink: formData.get('upiDeepLink') as string,
            upiQrValue: formData.get('upiQrValue') as string,
            upiLabel: formData.get('upiLabel') as string,

            // Bank (Independent)
            bankEnabled: formData.get('bankEnabled') === 'on',
            bankAccountName: formData.get('bankAccountName') as string,
            bankAccountNo: formData.get('bankAccountNo') as string,
            bankIFSC: formData.get('bankIFSC') as string,
            bankBankName: formData.get('bankBankName') as string,
            bankBranch: formData.get('bankBranch') as string,
            bankAccountType: formData.get('bankAccountType') as string,
            bankDetailsText: formData.get('bankDetailsText') as string,
            bankQrValue: formData.get('bankQrValue') as string,

            // Manual Gateway (Deprecated/Removed from UI but kept in schema)
            manualGatewayEnabled: false,
            manualGatewayLabel: formData.get('manualGatewayLabel') as string,
            manualGatewayUrl: formData.get('manualGatewayUrl') as string,
            manualGatewayQrValue: formData.get('manualGatewayQrValue') as string,

            // Integrated Gateways (Single Source of Truth)
            activeGateway: activeGateway,
            razorpayEnabled,
            cashfreeEnabled,
            stripeEnabled,
            phonepeEnabled,

            // Credentials (Always try to save if provided, otherwise standard form behavior preserves empty strings if not touched? 
            // Actually, HTML forms send empty strings if cleared. 
            // If the user didn't touch the fields, we want to KEEP existing values if they come back empty? 
            // The form will populate them with defaultValue -> so if user doesn't touch, they come back as existing.
            // So simply reading them is fine.)
            razorpayKey: formData.get('razorpayKey') as string,
            razorpaySecret: formData.get('razorpaySecret') as string,

            cashfreeAppId: formData.get('cashfreeAppId') as string,
            cashfreeSecret: formData.get('cashfreeSecret') as string,

            stripeSecretKey: formData.get('stripeSecretKey') as string,
            stripePublishableKey: formData.get('stripePublishableKey') as string,

            phonepeMerchantId: formData.get('phonepeMerchantId') as string,
            phonepeSaltKey: formData.get('phonepeSaltKey') as string,
            phonepeSaltIndex: formData.get('phonepeSaltIndex') as string,

            defaultCurrency: formData.get('defaultCurrency') as string || 'INR',
            updatedAt: new Date()
        }

        await prisma.paymentSettings.upsert({
            where: { id: 'payment' },
            update: rawData,
            create: {
                id: 'payment',
                ...rawData
            }
        })

        revalidatePath('/admin/payment')
        revalidatePath('/payment')
        return { success: true }
    } catch (error) {
        console.error('Failed to update payment settings (Detailed):', error)
        return { success: false, error: `Failed to update settings: ${error instanceof Error ? error.message : String(error)}` }
    }
}

// --- Payment Order Actions (Public) ---

const OrderSchema = z.object({
    amount: z.number().positive(),
    currency: z.enum(['INR', 'USD']).optional(),
    customerName: z.string().optional(),
    customerEmail: z.string().email().optional(),
    customerPhone: z.string().optional(),
    description: z.string().optional(),
    gatewayType: z.enum(['razorpay', 'cashfree', 'stripe', 'manual', 'phonepe']).optional()
})

export async function createPaymentOrder(data: z.infer<typeof OrderSchema>) {
    try {
        const validated = OrderSchema.parse(data)
        const settings = await getPaymentSettings()

        // 1. Determine Gateway & Currency
        let gatewayType = validated.gatewayType
        if (!gatewayType) {
            // Priority Selection
            if (settings.razorpayEnabled) gatewayType = 'razorpay'
            else if (settings.cashfreeEnabled) gatewayType = 'cashfree'
            else if (settings.stripeEnabled) gatewayType = 'stripe'
            else gatewayType = 'manual'
        }

        let currency = validated.currency || settings.defaultCurrency

        // 2. Validate Currency Rules
        if (gatewayType === 'razorpay' && currency !== 'INR') throw new Error("Razorpay supports INR only")
        if (gatewayType === 'cashfree' && currency !== 'INR') throw new Error("Cashfree supports INR only")
        // Stripe defaults to USD but can accept others if configured, sticking to plan:
        if (gatewayType === 'stripe' && !validated.currency) currency = 'USD'

        // 3. Create Internal Order
        const order = await prisma.paymentOrder.create({
            data: {
                amount: validated.amount,
                currency,
                description: validated.description,
                customerName: validated.customerName,
                customerEmail: validated.customerEmail,
                customerPhone: validated.customerPhone,
                gatewayType: gatewayType,
                status: 'created'
            }
        })

        // 4. Generate Checkout URL / Order ID
        let checkoutUrl = ''
        let gatewayRefId = ''
        let providerOrderId = ''

        if (isDemoMode()) {
            providerOrderId = `demo_order_${order.id}`
            gatewayRefId = providerOrderId
            await prisma.paymentOrder.update({
                where: { id: order.id },
                data: {
                    gatewayType: 'demo',
                    checkoutUrl: '',
                    gatewayRefId,
                    status: 'pending'
                }
            })
            return {
                success: true,
                demo: true,
                orderId: order.id,
                providerOrderId,
                key: 'demo_public_key_not_real',
                amount: validated.amount,
                currency,
                customerName: validated.customerName,
                customerEmail: validated.customerEmail,
                customerPhone: validated.customerPhone,
                description: validated.description
            }
        }

        if (gatewayType === 'razorpay') {
            const auth = Buffer.from(`${settings.razorpayKey}:${settings.razorpaySecret}`).toString('base64')
            const response = await fetch('https://api.razorpay.com/v1/orders', {
                method: 'POST',
                headers: {
                    'Authorization': `Basic ${auth}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    amount: Math.round(validated.amount * 100), // Paise
                    currency: currency,
                    receipt: order.id,
                    notes: {
                        internal_order_id: order.id
                    }
                })
            })

            const rzpData = await response.json()
            if (!response.ok) {
                console.error("Razorpay Error:", rzpData)
                throw new Error(rzpData.error?.description || "Razorpay Order Creation Failed")
            }

            providerOrderId = rzpData.id
            gatewayRefId = rzpData.id
            checkoutUrl = '' // Client SDK handles this via options
        }
        else if (gatewayType === 'manual') {
            checkoutUrl = settings.manualGatewayUrl || '/contact'
        } else {
            // Stub for others
            checkoutUrl = `/api/public/payment/checkout-stub?orderId=${order.id}&gateway=${gatewayType}`
        }

        // 5. Update Order with Gateway Info
        await prisma.paymentOrder.update({
            where: { id: order.id },
            data: {
                checkoutUrl,
                gatewayRefId,
                status: 'pending'
            }
        })

        return {
            success: true,
            orderId: order.id,
            providerOrderId, // e.g. order_Kz...
            key: settings.razorpayKey,
            amount: validated.amount,
            currency,
            customerName: validated.customerName,
            customerEmail: validated.customerEmail,
            customerPhone: validated.customerPhone,
            description: validated.description
        }
    } catch (error) {
        console.error("Order Creation Failed:", error)
        return { success: false, error: String(error) }
    }
}

export async function processPaymentSuccess(
    orderId: string,
    transactionId: string,
    gateway: string,
    signature?: string
) {
    try {
        const existingOrder = await prisma.paymentOrder.findUnique({ where: { id: orderId } })
        if (!existingOrder) {
            return { success: false, error: 'Order not found' }
        }

        if (isDemoMode()) {
            if (existingOrder.gatewayType !== 'demo') {
                return { success: false, error: 'Only simulated demo orders can be completed in Demo Mode.' }
            }
        } else if (gateway === 'razorpay') {
            const settings = await getPaymentSettings()
            if (!settings.razorpaySecret || !signature || !existingOrder.gatewayRefId) {
                return { success: false, error: 'Missing payment signature verification data.' }
            }
            const expected = crypto
                .createHmac('sha256', settings.razorpaySecret)
                .update(`${existingOrder.gatewayRefId}|${transactionId}`)
                .digest('hex')
            const a = Buffer.from(signature)
            const b = Buffer.from(expected)
            if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
                return { success: false, error: 'Invalid payment signature.' }
            }
        } else {
            return {
                success: false,
                error: `Server-side webhook signature verification required for gateway "${gateway}".`,
            }
        }

        const order = await prisma.paymentOrder.update({
            where: { id: orderId },
            data: {
                status: isDemoMode() ? 'paid_demo' : 'paid',
                gatewayRefId: transactionId,
                updatedAt: new Date()
            }
        })

        // n8n Hook for Payment Success
        import('@/lib/n8n-client').then(({ sendToN8n }) => {
            sendToN8n('payment.success', {
                id: order.id,
                amount: order.amount,
                currency: order.currency,
                customerEmail: order.customerEmail,
                gateway,
                transactionId,
                paidAt: new Date()
            }, 'payment')
        })

        // Internal Notifications
        import('@/lib/notification-service').then(({ sendNotification }) => {
            sendNotification('payment_success', {
                amount: order.amount,
                currency: order.currency,
                customerName: order.customerName || 'Customer',
                transactionId: transactionId,
                date: new Date().toLocaleString()
            })
        }).catch(err => console.error("Failed to send internal notification:", err))

        return { success: true }
    } catch (error) {
        console.error("Payment Success Processing Failed:", error)
        return { success: false, error: String(error) }
    }
}

// --- Page Visibility Actions ---

export async function togglePagePaymentInternal(pageId: string, showPaymentSection: boolean) {
    try {
        await requireAdmin({ masterOnly: true })
        await prisma.page.update({
            where: { id: pageId },
            data: { showPaymentSection }
        })
        revalidatePath('/admin/payment')
        return { success: true }
    } catch (error) {
        return { success: false, error: "Failed to update page visibility" }
    }
}
