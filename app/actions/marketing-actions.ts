'use server'

import { revalidatePath } from 'next/cache'

// Mock database for now
const REGISTRATIONS: any[] = []
const REFERRALS: any[] = []

export type ActionState = {
    success?: boolean
    error?: string
    message?: string
    data?: any
}

export async function registerForWebinar(prevState: ActionState, formData: FormData): Promise<ActionState> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const email = formData.get('email') as string
    const webinarId = formData.get('webinarId') as string

    if (!email || !email.includes('@')) {
        return { success: false, error: 'Please populate a valid email address.' }
    }

    // In a real app, save to DB (Prisma)
    console.log(`[Webinar] Registered ${email} for event ${webinarId}`)
    REGISTRATIONS.push({ email, webinarId, date: new Date() })

    return {
        success: true,
        message: "You're booked! Check your email for the calendar invite."
    }
}

export async function generateReferralLink(prevState: ActionState, email: string): Promise<ActionState> {
    await new Promise(resolve => setTimeout(resolve, 800))

    if (!email || !email.includes('@')) {
        return { success: false, error: 'Invalid email.' }
    }

    const code = 'REF-' + Math.random().toString(36).substring(2, 8).toUpperCase()

    // Save to DB
    REFERRALS.push({ email, code })

    return {
        success: true,
        data: {
            link: `https://example.test/join?ref=${code}`,
            code
        }
    }
}
