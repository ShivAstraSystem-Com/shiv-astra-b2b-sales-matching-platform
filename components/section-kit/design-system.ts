import { EventEmitter } from 'events'

// --- Types ---

export interface ColorToken {
    name: string
    value: string // Hex, RGB, or CSS Variable
}

export interface TypographyToken {
    fontFamily: string
    fontSize: string
    fontWeight: string | number
    lineHeight?: string
}

export interface SpacingToken {
    name: string // e.g. "sm", "md", "lg", "xl"
    value: string // e.g. "0.5rem", "1rem"
}

export interface DesignTokens {
    colors: {
        primary: string
        secondary: string
        accent: string
        background: string
        surface: string
        text: string
        muted: string
    }
    typography: {
        heading: string // Font Family
        body: string // Font Family
    }
    borderRadius: {
        sm: string
        md: string
        lg: string
        full: string
    }
}

// --- Default Theme (ShivAstra Brand) ---

const DEFAULT_TOKENS: DesignTokens = {
    colors: {
        primary: '#0F172A', // Slate 900 (Deep Blue/Black)
        secondary: '#3B82F6', // Blue 500
        accent: '#F59E0B', // Amber 500 (Gold)
        background: '#FFFFFF',
        surface: '#F8FAFC', // Slate 50
        text: '#1E293B', // Slate 800
        muted: '#64748B', // Slate 500
    },
    typography: {
        heading: 'Inter, sans-serif',
        body: 'Inter, sans-serif',
    },
    borderRadius: {
        sm: '0.125rem',
        md: '0.375rem',
        lg: '0.5rem',
        full: '9999px',
    }
}

// --- Registry ---

class DesignSystemRegistryService extends EventEmitter {
    private static instance: DesignSystemRegistryService
    private tokens: DesignTokens

    private constructor() {
        super()
        this.tokens = DEFAULT_TOKENS
    }

    public static getInstance(): DesignSystemRegistryService {
        if (!DesignSystemRegistryService.instance) {
            DesignSystemRegistryService.instance = new DesignSystemRegistryService()
        }
        return DesignSystemRegistryService.instance
    }

    public getTokens(): DesignTokens {
        return this.tokens
    }

    public updateTokens(newTokens: Partial<DesignTokens>) {
        this.tokens = {
            ...this.tokens,
            ...newTokens,
            colors: { ...this.tokens.colors, ...newTokens.colors },
            typography: { ...this.tokens.typography, ...newTokens.typography },
            borderRadius: { ...this.tokens.borderRadius, ...newTokens.borderRadius },
        }
        this.emit('change', this.tokens)
    }

    // Helper to generate CSS Variables string for injection
    public getCSSVariables(): string {
        const { colors, borderRadius, typography } = this.tokens
        return `
            :root {
                --color-primary: ${colors.primary};
                --color-secondary: ${colors.secondary};
                --color-accent: ${colors.accent};
                --color-background: ${colors.background};
                --color-surface: ${colors.surface};
                --color-text: ${colors.text};
                --color-muted: ${colors.muted};

                --font-heading: ${typography.heading};
                --font-body: ${typography.body};

                --radius-sm: ${borderRadius.sm};
                --radius-md: ${borderRadius.md};
                --radius-lg: ${borderRadius.lg};
                --radius-full: ${borderRadius.full};
            }
        `
    }
}

export const DesignSystemRegistry = DesignSystemRegistryService.getInstance()
