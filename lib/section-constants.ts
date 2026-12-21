import { Layout, type LucideIcon, MonitorPlay, Users, FileText, MousePointerClick, Image, ArrowDown, Sparkles, MapPin, Zap, Calculator, Rocket } from 'lucide-react';
import { SectionRegistry } from '@/components/section-kit/registry';
// Import definitions to ensure registration happens when this file is imported
import '@/components/section-kit/definitions/index';

export type SectionType = {
    type: string
    label: string
    description?: string
}

export type Category = {
    id: string
    label: string
    icon: any
    sections: SectionType[]
}

const CATEGORY_META = [
    { id: 'hero', label: 'Hero Sections', icon: MonitorPlay },
    { id: 'landing', label: 'Landing Pages', icon: Rocket }, // Added Landing Category
    { id: 'features', label: 'Features', icon: Sparkles },
    { id: 'social', label: 'Social Proof', icon: Users },
    { id: 'pricing', label: 'Pricing', icon: FileText },
    { id: 'payment', label: 'Payment', icon: Zap }, // Added Payment category
    { id: 'content', label: 'Content', icon: FileText }, // Added Content category
    { id: 'cta', label: 'Call to Action', icon: MousePointerClick }, // Added CTA
    { id: 'utility', label: 'Utilities', icon: Calculator }, // Added Utility category
    { id: 'visual', label: 'Visual Elements', icon: Image },
];

// Dynamically build categories from the Registry
export const SECTION_CATEGORIES: Category[] = CATEGORY_META.map(cat => {
    const sections = SectionRegistry.getByCategory(cat.id).map(def => ({
        type: def.type,
        label: def.label,
        description: def.description || `Add ${def.label} to your page.`
    }));

    return {
        ...cat,
        sections
    };
}).filter(c => c.sections.length > 0);
