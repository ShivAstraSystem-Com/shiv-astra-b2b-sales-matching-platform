export const WHATSAPP_NUMBER = '910000000000';

export const WHATSAPP_MESSAGES = {
    GENERAL: "Hi ShivAstra, please guide me on the right service for my business.",
    SERVICES_CHOOSER: "Hi ShivAstra, I’m exploring your services—content delivery or meeting-ready leads. Please advise.",
    CONTENT_SERVICE: "Hi ShivAstra, I want consistent content delivery. Please share process and pricing.",
    LEAD_SERVICE: "Hi ShivAstra, I want qualified, meeting-ready leads. Please share onboarding and requirements.",
    PRICING_HELP: "Hi ShivAstra, I’m reviewing plans. Please suggest the best plan for my goal.",
    PAYMENT_HELP: "Hi ShivAstra, I need help regarding payment and activation.",
    PAYMENT_PROOF: "Hi ShivAstra, payment done. Screenshot attached. Please confirm and activate.",
    CASE_STUDY_INTEREST: "Hi ShivAstra, I want similar outcomes for my niche. Please share how to start.",
    PROCESS_CLARITY: "Hi ShivAstra, please explain your workflow, approvals, and timelines.",
    QUICK_CONNECT: "Hi ShivAstra, I want to discuss my requirement. Please connect.",
    HUMAN_SUPPORT: "Hi ShivAstra, I need quick human support for my query.",
    LEGAL_QUERY: "Hi ShivAstra, I have a policy/compliance question. Please clarify.",
    CANT_FIND_INFO: "Hi ShivAstra, I couldn’t find what I needed. Please guide me.",
} as const;

export function getWhatsAppLink(message: string = WHATSAPP_MESSAGES.GENERAL) {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
