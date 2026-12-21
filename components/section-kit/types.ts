
import { ReactNode, ComponentType } from 'react';

export interface SectionSchema {
    [key: string]: {
        type: 'text' | 'image' | 'link' | 'video' | 'repeater' | 'color' | 'select' | 'boolean';
        label?: string;
        default?: any;
        options?: { label: string; value: string }[];
        itemSchema?: SectionSchema; // For nested repeater definitions
    };
}

export interface SlotItem {
    itemTitle?: string;
    itemSubtitle?: string;
    itemIcon?: string;
    itemAccent?: string;
    [key: string]: any;
}

export interface SectionDefinition {
    type: string;
    label: string;
    category: string;
    description?: string;
    icon?: ComponentType<any>;
    component: ComponentType<any>;
    schema: SectionSchema; // For Auto-Healer and Inspector
    defaultProps: Record<string, any>;
}

export interface SectionProps {
    id?: string;
    type?: string;
    // content is the normalized props (legacy) or props (new)
    [key: string]: any;

    // Builder Props
    isEditing?: boolean;
    onUpdate?: (field: string, value: any) => void;

    // Style Props (from SectionWrapper)
    style?: Record<string, any>;
}
