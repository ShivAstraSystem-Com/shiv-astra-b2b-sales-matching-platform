'use client'

// Homepage Specific Sections (Recovered/Remapped to Kit)
import {
    HeroSection as RestoredHero,
    QuickDiagnosisSection as RestoredDiagnosis,
    FeaturesGridSection as RestoredFeatures,
    CoreEnginesSection as RestoredEngines,
    ProcessSection as RestoredProcess,
    TrustEngineeringSection as RestoredTrust,
    TextTeaserSection as RestoredTeaser,
    AgentTeaserSection as RestoredAgent,
    FaqSection as RestoredFaq,
    FinalCtaSection as RestoredFinalCta
} from '@/components/sections/restored/home-sections';

import {
    PaymentHeroSection,
    OrderSummarySection as PaymentOrderSummary,
    PaymentStepsSection,
    PaymentRestoredQR,
    ProofUploadSection,
    ConfirmationStripSection as PaymentConfirmation,
    RefundPolicySection as PaymentRefund
} from '@/components/sections/restored/PaymentRestored';

// About Imports
import { AboutHeroSection, MissionSection, FounderSection, TeamSection } from '@/components/sections/restored/about-sections';
// Services Imports
import { ServicesHeroSection, DeepEngineSection, MinimalStripSection } from '@/components/sections/restored/services-sections';
// Contact Imports
import { ContactPageContent } from '@/components/sections/restored/contact-page-content';

import { FooterSection } from './footer/footer-section'
import { SectionRegistry } from '@/components/section-kit'

import { BlogGrid } from './blog/blog-grid'

import { ContactFormSection } from './interactive/contact-form-section'

// --- LIB MIGRATION IMPORTS ---
import { HeroGeneric } from './lib/lib_hero_generic';
import { HeroServices } from './lib/lib_hero_services';
import { HeroPricing } from './lib/lib_hero_pricing';
import { HeroPayment } from './lib/lib_hero_payment';
import { HeroCaseStudies } from './lib/lib_hero_casestudies';
import { HeroAbout } from './lib/lib_hero_about';
import { QuickDiagnosis } from './lib/lib_quick_diagnosis';
import { FeaturesGrid } from './lib/lib_features_grid';
import { CoreEngines } from './lib/lib_core_engines';
import { ProcessSteps } from './lib/lib_process_steps';
import { TrustEngineering } from './lib/lib_trust_engineering';
import { TextTeaser } from './lib/lib_text_teaser';
import { AgentTeaser } from './lib/lib_agent_teaser';
import { FaqModern } from './lib/lib_faq_modern';
import { FinalCta } from './lib/lib_cta_final';
import { EngineDeepDive } from './lib/lib_engine_deep_dive';
import { MinimalStrip } from './lib/lib_minimal_strip';
import { SetupFeeStrip } from './lib/lib_setup_fee_strip';
import { PricingTable } from './lib/lib_pricing_table';
import { PricingTableSection } from '@/components/sections/restored/pricing-sections';
import { OrderSummary } from './lib/lib_order_summary';
import { PaymentQR } from './lib/lib_payment_qr';
import { PaymentSteps } from './lib/lib_payment_steps';
import { ProofUpload } from './lib/lib_proof_upload';
import { ConfirmationStrip } from './lib/lib_confirmation_strip';
import { RefundPolicy } from './lib/lib_refund_policy';
import { CaseStudiesFilter } from './lib/lib_case_studies_filter';
import { FeaturedCaseStudy } from './lib/lib_case_study_featured';
import { CaseStudiesGrid } from './lib/lib_case_studies_grid';
import { ProofStrip } from './lib/lib_proof_strip';
import { MissionGrid } from './lib/lib_mission_grid';
import { FounderSpotlight } from './lib/lib_founder_spotlight';
import { TeamGrid } from './lib/lib_team_grid';
import { SimpleHeader } from './lib/lib_simple_header';
import { TextList } from './lib/lib_text_list';
import { HeroLeadWorkflow } from './lib/lib_hero_lead_workflow';
import { StartOptions } from './lib/lib_start_options';
import { LibraryBlogGrid } from './lib/lib_blog_grid';

// --- STANDARD KIT IMPORTS REMOVED ---

// Studio Imports (Consistency)
import CalculatorSection from '@/components/sections/studio/studio1/studio1__calculator'
import PaymentOptionsSection from '@/components/sections/studio/studio1/studio1__payment_options'
import AgentSection from '@/components/sections/studio/studio1/studio1__agent'
import ReviewMarqueeSection from '@/components/sections/social/review-marquee'

// Map of DB section types to React components
const SECTION_COMPONENTS: Record<string, React.ComponentType<any>> = {
    // Registered in Registry but also mapped here for safety if needed
    'blog_grid': BlogGrid,
    'contact_form': ContactFormSection,


    // --- STUDIO MAPPINGS ---
    'studio1__calculator': CalculatorSection,
    'studio1__payment_options': PaymentOptionsSection,
    'payment_options': PaymentOptionsSection, // Alias for simple type
    'lib_payment_options': PaymentOptionsSection, // Explicit Kit Alias
    'payment_methods': PaymentOptionsSection, // Alias for legacy/alt type
    'studio1__agent': AgentSection,
    'review_marquee': ReviewMarqueeSection,

    // STRICT RESTORE: Home Hero Orbit 9
    'home_hero_orbit_9': RestoredHero,

    // --- LEGACY/SIMPLE MAPPINGS (Fixes for Missing Sections) ---
    // Mapping Generic Types to Restored Components for Home Fidelity
    'hero': RestoredHero,
    'hero_section': RestoredHero, // [RESTORE FIX] From Backup
    'diagnosis': RestoredDiagnosis,
    'time_breakdown_section': RestoredDiagnosis, // [RESTORE FIX] From Backup
    'features_grid': RestoredFeatures,
    'how_it_works': RestoredProcess, // [RESTORE FIX] From Backup
    'engines': RestoredEngines,
    'leads_engine_section': RestoredEngines, // [RESTORE FIX] From Backup
    'process': RestoredProcess,
    'trust': RestoredTrust,
    'trust_engineering_section': RestoredTrust, // [RESTORE FIX] From Backup
    'text_teaser': RestoredTeaser,
    'text_teaser_section': RestoredTeaser, // [RESTORE FIX] From Backup
    'agent': RestoredAgent,
    'agent_teaser_section': RestoredAgent, // [RESTORE FIX] From Backup
    'faq': RestoredFaq, // Overrides Kit FAQ for home style
    'faq_section': RestoredFaq, // [RESTORE FIX] From Backup
    'final_cta': RestoredFinalCta,
    'final_cta_section': RestoredFinalCta, // [RESTORE FIX] From Backup

    // --- ABOUT MAPPINGS ---
    'about_hero': AboutHeroSection,
    'mission': MissionSection,
    'founder': FounderSection,
    'team': TeamSection,

    // --- SERVICES MAPPINGS ---
    'services_hero': ServicesHeroSection,
    'deep_engine': DeepEngineSection,
    'minimal_strip': MinimalStripSection,
    'pricing_table_restored': PricingTableSection,

    // --- CONTACT MAPPINGS ---
    'contact_form_page': ContactPageContent,

    // --- PAYMENT RESTORED MAPPINGS ---
    'payment_hero': PaymentHeroSection,
    'payment_hero_section': PaymentHeroSection, // [RESTORE FIX] From Backup
    'order_summary': PaymentOrderSummary,
    'payment_qr_block': PaymentOptionsSection, // Studio 1 (Cards)
    'payment_qr': PaymentRestoredQR,           // Restored (Scan Block)
    'payment_qr_section': PaymentRestoredQR,   // Restored (Scan Block)
    'payment_steps': PaymentStepsSection,
    'payment_steps_section': PaymentStepsSection, // [RESTORE FIX] From Backup
    'proof_upload': ProofUploadSection,
    'payment_proof_upload': ProofUploadSection, // [RESTORE FIX] From Backup

    // --- LEGAL & AUXILIARY MAPPINGS ---
    'lib_simple_header': SimpleHeader,
    'lib_text_list': TextList,
    'lib_hero_casestudies': HeroCaseStudies,
    'lib_case_studies_filter': CaseStudiesFilter,
    'lib_case_studies_grid': CaseStudiesGrid,
    'lib_cta_final': FinalCta,
    'lib_hero_lead_workflow': HeroLeadWorkflow,
    'lib_start_options': StartOptions,
    'confirmation_strip': PaymentConfirmation,
    'payment_confirmation_strip': PaymentConfirmation, // [RESTORE FIX] From Backup
    'refund_policy': PaymentRefund,
    'payment_refund_policy': PaymentRefund, // [RESTORE FIX] From Backup

    // --- LIB SPECIFIC MAPPINGS (For Pricing/New Pages) ---
    'lib_hero_generic': HeroGeneric,
    'lib_text_teaser': TextTeaser,
    'lib_minimal_strip': MinimalStrip,
    'lib_final_cta': FinalCta,
    'lib_blog_grid': LibraryBlogGrid,

    // --- LEGACY/SIMPLE MAPPINGS REMOVED (pointed to Kit) ---
    //    'hero': HeroVideoSection,
    //    'stats': QuickStatsSection,
    //    'services': ServicesGrid, 
    //    'features': FeaturesList,
    //    'pricing': PricingTiers,
    //    'testimonials': TestimonialsCarousel,
    //    'faq': FaqAccordion,
    //    'cta': CtaBanner,
    //    'case_study': CaseStudySection,
    //    'rich_text': RichTextSection,
    //    'map': MapContactSection,

    // --- KIT MAPPINGS REMOVED ---

    // Footer
    'footer': FooterSection,

    // Fallback for unknown types
    'default': SafeFallbackSection
}

export function SafeFallbackSection({ type }: { type: string }) {
    return (
        <div className="py-20 text-center bg-gray-50 border-y">
            <p className="text-gray-500">
                Section type <span className="font-mono font-bold text-gray-700">&quot;{type}&quot;</span> is not implemented yet.
            </p>
        </div>
    )
}

interface SectionRendererProps {
    sections: {
        id: string
        type: string
        content?: {
            props?: Record<string, any>
            style?: Record<string, any>
            responsiveOverrides?: Record<string, any>
            [key: string]: any
        } | any
    }[]
    isEditing?: boolean
    onUpdate?: (sectionId: string, content: any) => void
    onSelect?: (section: any) => void
    selectedSectionId?: string
    viewMode?: 'desktop' | 'tablet' | 'mobile'
    componentProps?: Record<string, any>
}

export function SectionRenderer({ sections, isEditing = false, onUpdate, onSelect, selectedSectionId, viewMode = 'desktop', componentProps }: SectionRendererProps) {
    if (!sections || sections.length === 0) {
        return null
    }

    // --- GLOBAL CONTACT POPUP INJECTION ---
    // We try to access the global contact context. If it fails (e.g. in Admin Builder outside provider), we gracefully fallback.
    // Since this is a hook, it must run unconditionally.
    let globalOpenContact: (() => void) | undefined;
    try {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const { openContact } = require('@/app/context/contact-context').useContact();
        globalOpenContact = openContact;
    } catch (e) {
        // Context not found (e.g. Admin Builder)
    }

    // If onContactClick is not passed via props, use global openContact
    // Note: We merge it into valid componentProps below

    return (
        <div className="flex flex-col w-full">
            {sections.map((section) => {
                // --- KIT GUARD (Strict Runtime) ---
                if (section.type.toLowerCase().startsWith('kit') || (section.content && section.content.category?.toLowerCase()?.includes('kit'))) {
                    return null;
                }

                // Priority 1: Check Registry (with Auto-Healer Fallback)
                const registeredSection = SectionRegistry.getSafe(section.type)

                // 1. Try Registry (if it's a real definition, not a fallback)
                // SAFEGUARD: Check existence of registeredSection
                let Component = (registeredSection && registeredSection.type !== 'fallback')
                    ? registeredSection.component
                    : null;

                // 2. Try Global Map (Manual Overrides / Legacy mappings)
                if (!Component) {
                    Component = SECTION_COMPONENTS[section.type];
                }

                // 3. Fallback: Use the SafeFallback from Registry (or the Default handler)
                if (!Component) {
                    Component = registeredSection?.component || SECTION_COMPONENTS['default'];
                }

                const isNewStructure = section.content && typeof section.content === 'object' && 'props' in section.content
                const baseProps = isNewStructure ? section.content.props : (section.content || {})
                const baseStyle = isNewStructure ? (section.content.style || {}) : {}

                // --- MERGE RESPONSIVE OVERRIDES ---
                // If we are in tablet/mobile, we normally want to cascacde: Desktop -> Tablet -> Mobile
                // BUT for Simplicity V1: We just check the DIRECT overrides for the current mode.
                // (Advanced would be: merge desktop + tablet + mobile)

                const overrides = isNewStructure ? section.content.responsiveOverrides?.[viewMode] : {}

                // Merge Props (shallow merge for now is fine, usually simple values)
                const activeProps = overrides?.props ? { ...baseProps, ...overrides.props } : baseProps

                // Merge Style (shallow or deep? Style is flat object usually, so shallow merge works)
                // DEBUG: Log section details
                // console.log(`[SectionRenderer] Processing ${section.id} (${section.type})`);

                const overrideStyle = overrides?.style;
                const activeStyle = (overrideStyle ? { ...baseStyle, ...overrideStyle } : baseStyle) || {};

                if (section.type === 'founder' || section.type === 'team') {
                    console.log(`[SectionRenderer] ${section.type} baseProps:`, JSON.stringify(baseProps, null, 2));
                    console.log(`[SectionRenderer] ${section.type} activeProps:`, JSON.stringify(activeProps, null, 2));
                }

                return (
                    <div
                        key={section.id}
                        id={activeProps?.anchorId || activeProps?.id} // Support explicit anchor IDs
                        className={`relative group transition-all ${isEditing ? 'ring-2 cursor-pointer' : ''} ${isEditing && selectedSectionId === section.id
                            ? 'ring-blue-600 z-10'
                            : isEditing
                                ? 'ring-transparent hover:ring-blue-400 hover:ring-2'
                                : ''
                            } ${activeStyle?.textColor === 'white' ? 'dark text-white' : ''}`}
                        onClick={(e) => {
                            e.stopPropagation()
                            onSelect?.(section) // Correctly trigger selection

                            // Also support postMessage for iframe scenarios if needed (optional)
                            if (isEditing && typeof window !== 'undefined' && window.parent !== window) {
                                window.parent.postMessage({ type: 'SELECT_SECTION', payload: section.id }, '*')
                            }
                        }}
                    >
                        {/* Label Badge on Hover/Select */}
                        {(isEditing) && (
                            <div className={`absolute top-0 left-0 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-br z-20 transition-opacity ${(selectedSectionId === section.id) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                }`}>
                                {registeredSection?.label || section.type}
                            </div>
                        )}

                        <Component
                            {...activeProps}
                            {...componentProps} // Injected global props (e.g. callbacks)
                            style={activeStyle}
                            isEditing={isEditing}
                            onUpdate={(field: string, value: any) => {
                                if (isNewStructure) {
                                    // Update nested props
                                    onUpdate?.(section.id, {
                                        ...section.content,
                                        props: {
                                            ...section.content.props,
                                            [field]: value
                                        }
                                    })
                                } else {
                                    // Legacy: Update flat content (Fix: Spread existing content!)
                                    onUpdate?.(section.id, { ...section.content, [field]: value })
                                }
                            }}
                            // Inject global callback if not explicitly overridden
                            onContactClick={componentProps?.onContactClick || globalOpenContact}
                        />
                    </div>
                )
            }).filter(Boolean)}
        </div>
    )
}
