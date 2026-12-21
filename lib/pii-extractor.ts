
/**
 * Extracts potential contact information (Name, Email, Phone) from a text string.
 * Used for capturing lead details from AI Agent chats.
 */
export function extractContactInfo(text: string): { name?: string; email?: string; phone?: string } {
    if (!text) return {};

    const result: { name?: string; email?: string; phone?: string } = {};

    // --- 1. Email Extraction ---
    // Standard email regex
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const emails = text.match(emailRegex);
    if (emails && emails.length > 0) {
        // Take the last one or unique one? Taking first found usually safest or last?
        // User said "Latest message overrides", implies update logic. 
        // In a single message, usually first mention is valid.
        result.email = emails[0];
    }

    // --- 2. Phone Extraction ---
    // Supports:
    // +91 9876543210
    // 9876543210
    // +1-202-555-0102
    // Minimum 10 digits, max 15.
    // Regex allows spaces, dashes, parentheses.
    // We look for sequences of digits that look like phones.
    const phoneRegex = /(?:\+?\d{1,3}[ -]?)?\(?\d{3}\)?[ -]?\d{3}[ -]?\d{4}/g;
    const phones = text.match(phoneRegex);
    if (phones && phones.length > 0) {
        // Clean format
        result.phone = phones[0].replace(/[^\d+]/g, '');
    }

    // --- 3. Name Extraction (Heuristic) ---
    // Patterns: "My name is X", "I am X", "Call me X"
    // Limitations: Regex based NLP is fragile, but sufficient for basic inputs.

    // Pattern A: "My name is <Name>"
    const nameMatch1 = text.match(/My name is ([A-Z][a-z]+(?: [A-Z][a-z]+)?)/i);
    if (nameMatch1) {
        result.name = nameMatch1[1];
    } else {
        // Pattern B: "I am <Name>"
        const nameMatch2 = text.match(/I am ([A-Z][a-z]+(?: [A-Z][a-z]+)?)/i);
        if (nameMatch2) {
            // Exclude common words to avoid "I am happy" etc.
            const candidate = nameMatch2[1];
            const commonAdjectives = ['looking', 'interested', 'asking', 'happy', 'sad', 'angry', 'here', 'sorry', 'unable'];
            if (!commonAdjectives.includes(candidate.toLowerCase())) {
                result.name = candidate;
            }
        }
    }

    // Hindi Support: "Mera naam <Name> hai" -> "Mera naam" check
    if (!result.name) {
        const nameMatchHindi = text.match(/Mera naam ([A-Z][a-z]+(?: [A-Z][a-z]+)?)/i);
        if (nameMatchHindi) {
            result.name = nameMatchHindi[1];
        }
    }

    return result;
}
