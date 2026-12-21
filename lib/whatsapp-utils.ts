

// Mock types if Prisma types aren't available client-side in this context, 
// strictly speaking this runs on server components or client components with passed data.
// But for a pure helper, we might need to fetch this data or pass it in.

/**
 * Generates the WhatsApp URL based on settings + overrides.
 * logic: 
 *  1. If override provided, use it.
 *  2. If global enabled, use global message.
 *  3. Else, return fallback (or empty if strict).
 */
export function buildWhatsAppLink(
    phone: string,
    message: string,
    urlFormat: string = 'wa.me'
): string {
    const encodedMessage = encodeURIComponent(message)
    let cleanPhone = phone.replace(/[^\d]/g, '')

    // Ensure country code if missing (defaulting to 91 for this project if completely raw)
    // But usually phone is saved with +91

    if (urlFormat === 'web') {
        return `https://web.whatsapp.com/send?phone=${cleanPhone}&text=${encodedMessage}`
    }

    if (urlFormat === 'api.whatsapp.com') {
        return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedMessage}`
    }

    // default wa.me
    return `https://wa.me/${cleanPhone}?text=${encodedMessage}`
}

export type WhatsAppContext = {
    waGlobalEnabled: boolean
    waDefaultNumber: string
    waMessageTemplate: string
    waUrlFormat: string
}

export function resolveWhatsAppLink(
    context: WhatsAppContext | null,
    overrideMessage?: string | null, // The "Specific" message for this button
    fallbackMessage?: string // The hardcoded fallback in the component props
): string {
    if (!context) {
        // Fallback if no context (e.g. loading or error)
        // We use a safe default number if none provided, or just return a generic link
        return `https://wa.me/910000000000?text=${encodeURIComponent(fallbackMessage || "Hi")}`
    }

    // 1. Override takes precedence (Specific Button Setting in Admin)
    if (overrideMessage) {
        return buildWhatsAppLink(context.waDefaultNumber, overrideMessage, context.waUrlFormat)
    }

    // 2. If Global is Enabled, use Global Message
    // USER RULE: "Agar Global ON hai, to website ke har WhatsApp button ... me by default global message apply ho"
    if (context.waGlobalEnabled) {
        return buildWhatsAppLink(context.waDefaultNumber, context.waMessageTemplate || fallbackMessage || "", context.waUrlFormat)
    }

    // 3. If Global OFF, use fallback ONLY if it exists, otherwise empty message
    // USER RULE: "With Global OFF -> should show 'needs message' ... without prefill"
    if (!context.waGlobalEnabled) {
        // If fallback exists (manual prop on component), use it
        if (fallbackMessage) {
            return buildWhatsAppLink(context.waDefaultNumber, fallbackMessage, context.waUrlFormat)
        }
        // Otherwise, just the number, no text
        return buildWhatsAppLink(context.waDefaultNumber, "", context.waUrlFormat)
    }

    // Default case (should catch global enabled usually, but safety net)
    return buildWhatsAppLink(context.waDefaultNumber, context.waMessageTemplate || fallbackMessage || "", context.waUrlFormat)
}
