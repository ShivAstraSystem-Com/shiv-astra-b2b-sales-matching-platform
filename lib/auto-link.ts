export function autoLinkKeywords(text: string): string {
    if (!text || typeof text !== 'string') return text;

    // Define keywords to auto-link for SEO and Internal Linking
    const keywords = [
        { text: 'AI automation', link: '/services/ai-automation' },
        { text: 'Content System', link: '/services/content-system' },
        { text: 'SEO Content System', link: '/services/content-system' },
        { text: 'Lead Generation Engine', link: '/services/leads-engine' },
        { text: 'Lead Generation', link: '/services/leads-engine' },
        { text: 'Deep Engine', link: '/services/deep-engine' },
        { text: 'Custom CRM', link: '/services/custom-crm' },
        { text: 'Workflow Automation', link: '/services/process-automation' }
    ];

    let linkedText = text;

    // We use a basic find/replace strategy being careful not to replace text inside existing HTML tags
    keywords.forEach(({ text: keyword, link }) => {
        // Regex to match keyword if it's NOT inside an existing <a> tag.
        // It uses negative lookahead to ensure we don't match inside a tag or inside href="..."
        const regex = new RegExp(`(?<!<[^>]*)(\\b${keyword}\\b)(?![^<]*>|[^<]*</a>)`, 'gi');
        
        linkedText = linkedText.replace(regex, (match) => {
            return `<a href="${link}" class="text-blue-600 dark:text-blue-400 hover:underline inline-block font-medium" data-autolink="true">${match}</a>`;
        });
    });

    return linkedText;
}
