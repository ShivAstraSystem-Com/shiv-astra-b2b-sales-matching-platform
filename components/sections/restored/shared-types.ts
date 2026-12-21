
import React from 'react';

/* -------------------------------------------------------------------------- */
/*                            STANDARD INTERFACES                             */
/* -------------------------------------------------------------------------- */

export interface SlotItem {
  itemTitle?: string;
  itemSubtitle?: string;
  itemValue?: string | number;
  itemMeta?: string;
  itemImage?: string;
  thumbnailImage?: string;
  imageUrl?: string; // Manual URL override
  altText?: string;
  itemIcon?: string; // String key for icon map
  itemLink?: string;
  itemBadge?: string;
  itemAccent?: string; // Tailwind color classes
  itemItems?: string[]; // Nested strings for checklists
  isPopular?: boolean;
  linkUrl?: string; // Manual link override (e.g. for Pricing buttons)
  ctaLink?: string; // Fallback link property
  url?: string; // Redirect URL (Features Grid)

  // New/Shim fields for compatibility
  image?: string;
  imageAlt?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  linkHref?: string;
  href?: string;

  // Case Study Specifics
  thumbnailUrl?: string;
  client?: string;
  sector?: string;
  metric1Label?: string;
  metric1Value?: string;
  metric2Label?: string;
  metric2Value?: string;
  // Pricing V2 Specifics
  feature?: string;
  starter?: string;
  growth?: string;
  scale?: string;
  price?: string;
  isActive?: boolean;
}

export interface SectionProps {
  id?: string;
  sectionType?: string;

  // Standard Text Slots
  title?: string;
  subtitle?: string;
  badgeText?: string;
  footerNote?: string;

  // Visuals
  imageMain?: string;
  bgImage?: string;
  videoUrl?: string;

  // Calls to Action
  ctaPrimaryLabel?: string;
  ctaPrimaryLink?: string;
  ctaSecondaryLabel?: string;
  ctaSecondaryLink?: string;
  exploreLink?: string; // For Services Hero "Explore"
  heroImageUrl?: string; // Manual override for hero image
  whatsappLink?: string; // Manual override for Deep Engine WA button

  // Collections
  items?: SlotItem[];

  // Split Layout Specifics
  leftTitle?: string;
  rightTitle?: string;
  leftItems?: SlotItem[];
  rightItems?: SlotItem[];

  // Handlers (injected at runtime)
  onLinkClick?: (link: string) => void;
  onContactClick?: () => void;

  // Dynamic Registry Props
  [key: string]: any;
}

/* -------------------------------------------------------------------------- */
/*                         COMPONENT LIBRARY STYLES                           */
/* -------------------------------------------------------------------------- */

// Typography
export const H1_STYLE = "text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1]";
export const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
export const H3_STYLE = "text-xl font-semibold text-slate-900 dark:text-white";
export const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
export const SMALL_STYLE = "text-sm text-slate-500 dark:text-slate-500";

// Buttons
export const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue)]/90 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
export const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--matte-green)] hover:bg-[var(--matte-green)]/90 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
export const BTN_OUTLINE = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold transition-all cursor-pointer";

// Cards & Containers
export const SECTION_SPACING = "py-24";
export const CARD_STYLE = "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-200 shadow-sm hover:shadow-md";
export const BADGE_STYLE = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--matte-blue)]/10 dark:bg-[var(--matte-blue)]/20 text-[var(--matte-blue)] dark:text-blue-300 text-xs font-bold uppercase tracking-widest border border-[var(--matte-blue)]/20 dark:border-[var(--matte-blue)]/30";
