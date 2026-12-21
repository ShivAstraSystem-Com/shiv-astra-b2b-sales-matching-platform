
/**
 * Renders a template string by replacing {{key}} placeholders with values from the context.
 * 
 * Rules:
 * 1. Supports {{ key }} with internal whitespace.
 * 2. Case-insensitive key matching (optional, but good for UX). For now, strict or loose? 
 *    Let's stick to the key exactly as provided in context, but maybe trim whitespaces in the tag.
 * 3. Use empty string for missing keys.
 * 
 * @param template The string with placeholders.
 * @param context The key-value pairs to replace.
 * @returns The rendered string.
 */
export function renderTemplate(template: string, context: Record<string, string | number | undefined | null>): string {
    if (!template) return '';

    // Create a case-insensitive lookup map
    const lowerContext: Record<string, string | number | undefined | null> = {};
    for (const key in context) {
        if (Object.prototype.hasOwnProperty.call(context, key)) {
            lowerContext[key.toLowerCase()] = context[key];
        }
    }

    // Regex Explanation:
    // \{           Literal {
    // \{           Literal {
    // \s*          Optional whitespace
    // ([\w\.-]+)   Capture group: Alphanumeric, dots, dashes (the key)
    // (?:\s*\|\s*[^}]+)? Safely strip unsupported "| default: 'xxx'" syntax
    // \s*          Optional whitespace
    // \}           Literal }
    // \}           Literal }
    // g            Global flag
    return template.replace(/\{\{\s*([\w\.-]+)(?:\s*\|\s*[^}]+)?\s*\}\}/g, (match, key) => {
        const lowerKey = key.toLowerCase();
        const value = lowerContext[lowerKey];
        
        // If value is null/undefined, return empty string.
        // If 0, return "0".
        if (value === null || value === undefined || value === '') {
            console.warn(`[TemplateRenderer] Missing value for placeholder: ${key}`);
            return '';
        }
        return String(value);
    });
}
