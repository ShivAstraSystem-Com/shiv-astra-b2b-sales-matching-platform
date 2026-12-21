import { SectionDefinition } from './types';
import React from 'react';

// Imports moved to registerDefaultSections to fix circular dependency

class Registry {
    private sections: Map<string, SectionDefinition> = new Map();
    private _initialized = false;

    constructor() {
        // Initialization moved to ensureInitialized() to prevent circular dependencies
    }

    private ensureInitialized() {
        if (this._initialized) return;
        this._initialized = true;
        this.registerDefaultSections();
    }

    register(def: SectionDefinition) {
        this.ensureInitialized();

        // --- AUTO-HEALER LEVEL 1: Validation ---
        if (!def.type) {
            console.error("[SectionRegistry] Critical: Section definition missing type", def);
            return;
        }

        // --- KIT GUARD (Strict) ---
        if (def.type.toLowerCase().startsWith('kit') || (def.category && def.category.toLowerCase().includes('kit'))) {
            return;
        }

        // --- AUTO-HEALER LEVEL 2: Normalization ---
        const normalizedDef: SectionDefinition = {
            ...def,
            schema: {
                ...def.schema,
                ...(!def.schema?.paddingY ? {
                    paddingY: {
                        type: 'text',
                        label: 'Vertical Padding',
                        default: def.defaultProps?.paddingY ?? 16
                    }
                } : {})
            },
            defaultProps: {
                ...def.defaultProps,
                paddingY: def.defaultProps?.paddingY ?? 16,
                style: def.defaultProps?.style || {
                    backgroundColor: 'transparent',
                    textColor: 'inherit',
                    backgroundStyle: 'solid'
                },
                responsiveOverrides: def.defaultProps?.responsiveOverrides || {}
            }
        };

        // --- AUTO-HEALER LEVEL 3: Conformance Checks (Dev Mode Warnings) ---
        if (process.env.NODE_ENV === 'development') {
            if (!normalizedDef.label) console.warn(`[SectionRegistry] Warning: Section "${def.type}" missing label.`);
        }

        this.sections.set(def.type, normalizedDef);
    }

    get(type: string): SectionDefinition | undefined {
        this.ensureInitialized();
        return this.sections.get(type);
    }

    getSafe(type: string): SectionDefinition {
        this.ensureInitialized();
        const def = this.sections.get(type);
        if (def) return def;

        return {
            type: 'fallback',
            label: 'Unknown Section',
            category: 'system',
            component: (props) => React.createElement('div', { className: "p-4 border-2 border-dashed border-red-300 rounded bg-red-50 text-red-700" },
                React.createElement('p', { className: "font-semibold" }, `Unknown Section: ${type}`),
                React.createElement('pre', { className: "text-xs mt-2 overflow-auto" }, JSON.stringify(props, null, 2))
            ),
            schema: {},
            defaultProps: {}
        };
    }

    getAll(): SectionDefinition[] {
        this.ensureInitialized();
        return Array.from(this.sections.values());
    }

    getGrouped(): Record<string, SectionDefinition[]> {
        this.ensureInitialized();
        const groups: Record<string, SectionDefinition[]> = {};
        this.getAll().forEach(section => {
            const category = section.category || 'Other';
            if (!groups[category]) {
                groups[category] = [];
            }
            groups[category].push(section);
        });
        return groups;
    }

    getByCategory(category: string) {
        this.ensureInitialized();
        return Array.from(this.sections.values()).filter(s => s.category === category);
    }

    private registerDefaultSections() {
        // Lazy load to avoid circular dependency (BlogGrid -> SectionKit -> Registry)
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const { blogGridDefinition } = require('./definitions/blog-grid');

        // Lazy load all components to prevent triggering 'section-kit' evaluation before SectionRegistry is defined
        const { LtmHero } = require('@/components/sections/lead-to-meet/ltm_hero');
        const { LtmProblem } = require('@/components/sections/lead-to-meet/ltm_problem');
        const { LtmReframe } = require('@/components/sections/lead-to-meet/ltm_reframe');
        const { LtmDifferentiation } = require('@/components/sections/lead-to-meet/ltm_differentiation');
        const { LtmExpectations } = require('@/components/sections/lead-to-meet/ltm_expectations');
        const { LtmComparison } = require('@/components/sections/lead-to-meet/ltm_comparison');
        const { LtmGrowthJourney } = require('@/components/sections/lead-to-meet/ltm_growth_journey');
        const { LtmFitFilter } = require('@/components/sections/lead-to-meet/ltm_fit_filter');
        const { LtmPilotScale } = require('@/components/sections/lead-to-meet/ltm_pilot_scale');
        const { LtmRealityCheck } = require('@/components/sections/lead-to-meet/ltm_reality_check');
        const { LtmFinalCta } = require('@/components/sections/lead-to-meet/ltm_final_cta');

        const { default: CookiesPolicySection } = require('../sections/studio/studio2/studio2__cookies_policy');
        const { default: DMCAPolicySection } = require('../sections/studio/studio2/studio2__dmca_policy');
        const { default: SitemapSection } = require('../sections/studio/studio2/studio2__sitemap');
        const { default: PaymentRefundPolicySection } = require('../sections/studio/studio2/studio2__payment_refund_policy');

        const { default: CalculatorSection } = require('../sections/studio/studio1/studio1__calculator');
        const { default: PaymentOptionsSection } = require('../sections/studio/studio1/studio1__payment_options');
        const { default: NotFoundSection } = require('../sections/studio/studio1/studio1__not_found');
        const { default: AgentSection } = require('../sections/studio/studio1/studio1__agent');
        const { default: ContactSection } = require('../sections/studio/studio1/studio1__contact');
        const { default: FAQSection } = require('../sections/studio/studio1/studio1__faq');
        const { default: PrivacyPolicySection } = require('../sections/studio/studio1/studio1__privacy_policy');
        const { default: TermsConditionsSection } = require('../sections/studio/studio1/studio1__terms_conditions');
        const { default: ConsentPolicySection } = require('../sections/studio/studio1/studio1__consent_policy');

        const {
            HeroSection,
            QuickDiagnosisSection,
            FeaturesGridSection,
            CoreEnginesSection,
            ProcessSection,
            TrustEngineeringSection,
            TextTeaserSection,
            AgentTeaserSection,
            FaqSection,
            FinalCtaSection
        } = require('../sections/restored/home-sections');
        const {
            PricingHeroSection,
            SetupFeeStrip,
            PricingTableSection
        } = require('../sections/restored/pricing-sections');
        const {
            PaymentHeroSection,
            OrderSummarySection,
            PaymentQRSection,
            PaymentStepsSection,
            ProofUploadSection,
            ConfirmationStripSection,
            RefundPolicySection
        } = require('../sections/restored/payment-sections');
        const {
            ServicesHeroSection,
            DeepEngineSection,
            MinimalStripSection
        } = require('../sections/restored/services-sections');
        const {
            AboutHeroSection,
            MissionSection,
            FounderSection,
            TeamSection
        } = require('../sections/restored/about-sections');

        const { HeroCaseStudies } = require('@/components/sections/lib/lib_hero_casestudies');
        const { FeaturedCaseStudy } = require('../sections/lib/lib_case_study_featured');
        const { CaseStudiesGrid: LibCaseStudiesGrid } = require('../sections/lib/lib_case_studies_grid');
        const { CaseStudiesFilter } = require('@/components/sections/lib/lib_case_studies_filter');
        const { HowToReadCaseStudies } = require('@/components/sections/lib/lib_how_to_read');
        const { SystemBridge } = require('@/components/sections/lib/lib_system_bridge');

        const { HeroHome } = require('@/components/sections/lib/lib_hero_home');
        const { SystemFlow } = require('@/components/sections/lib/lib_system_flow');
        const { FreeMatchBridge: FreeMatchBridgeHome } = require('@/components/sections/lib/lib_free_match_bridge');
        const { HelpNavigation } = require('@/components/sections/lib/lib_help_navigation');

        const { ContactPageContent } = require('../sections/restored/contact-page-content');

        const { HeroPricing } = require('../sections/lib/lib_hero_pricing');
        const { PricingTable } = require('../sections/lib/lib_pricing_table');
        const { FeaturesGrid } = require('../sections/lib/lib_features_grid');
        const { FaqModern } = require('../sections/lib/lib_faq_modern');
        const { TextTeaser } = require('../sections/lib/lib_text_teaser');
        const { FinalCta } = require('../sections/lib/lib_cta_final');
        const { ContactDetailsMap } = require('../sections/lib/lib_contact_details_map');

        const { HeroTripleCta } = require('../sections/lib/lib_hero_triple_cta');
        const { StartOptions } = require('../sections/lib/lib_start_options');
        const { TextList } = require('../sections/lib/lib_text_list');
        const { CtaWithList } = require('../sections/lib/lib_cta_with_list');
        const { ComparisonColumns } = require('../sections/lib/lib_comparison_columns');

        const {
            ServicesHeroOrientation,
            ProblemSplit,
            SystemOverviewContent,
            SystemOverviewLtm,
            FreeMatchBridge,
            SystemsFlow,
            DecisionGuide,
            ServicesFinalCta
        } = require('../sections/services/services_v2_sections');

        const {
            PricingComparisonTable, SetupRecordingInfo, OptionalAddonsGrid, LeadToMeetRedirect
        } = require('@/components/sections/pricing/pricing_v2_sections');
        const { ChipsList } = require('../sections/lib/lib_chips_list');
        const { HeroLeadWorkflow } = require('../sections/lib/lib_hero_lead_workflow');
        const { DiagnosisSelector } = require('../sections/lib/lib_diagnosis_selector');
        const { StepperProcess } = require('../sections/lib/lib_stepper_process');
        const { HandoverCard } = require('../sections/lib/lib_handover_card');
        const { DeliverablesGrid } = require('../sections/lib/lib_deliverables_grid');
        const { MinimalStrip } = require('../sections/lib/lib_minimal_strip');
        const { TrustEngineering } = require('../sections/lib/lib_trust_engineering');
        const { default: ReviewMarqueeSection } = require('../sections/social/review-marquee');

        const { LandingHero } = require('../sections/landing/landing-hero');
        const { QuickTrustStrip } = require('../sections/landing/quick-trust-strip');
        const { WhyThisWorks } = require('../sections/landing/why-this-works');
        const { OutcomeSection } = require('../sections/landing/outcome-section');
        const { HowItWorks } = require('../sections/landing/how-it-works');
        const { VerificationTrust } = require('../sections/landing/verification-trust');
        const { TargetAudience } = require('../sections/landing/target-audience');
        const { FormPreview } = require('../sections/landing/form-preview');
        const { CleanMatchingRules } = require('../sections/landing/clean-matching-rules');
        const { ReferralAngle } = require('../sections/landing/referral-angle');
        const { LandingCta } = require('../sections/landing/landing-cta');
        const { MiniFaqs } = require('../sections/landing/mini-faqs');
        const { LandingFooterNote } = require('../sections/landing/landing-footer-note');
        const { StickyMobileCta } = require('../sections/landing/sticky-mobile-cta');

        const { ContentSystemHeroAuthority } = require('../sections/content-system/cs_hero_authority');
        const { ProblemRecognition } = require('../sections/content-system/cs_problem_recognition');
        const { ReframeComparison } = require('../sections/content-system/cs_reframe_comparison');
        const { SystemIntroModes } = require('../sections/content-system/cs_system_intro');
        const { ServiceModes } = require('../sections/content-system/cs_service_modes');
        const { OutcomeTimeline } = require('../sections/content-system/cs_outcome_timeline');
        const { FitFilter } = require('../sections/content-system/cs_fit_filter');
        const { PlansBridge } = require('../sections/content-system/cs_plans_bridge');
        const { SoftCTA } = require('../sections/content-system/cs_soft_cta');

        const { SalesHero } = require('../sections/forms/sales-hero');
        const { SalesFormMultiStep } = require('../sections/forms/sales-form-section');

        const defaultDefs: SectionDefinition[] = [
            // --- Blog (Manual) ---
            blogGridDefinition,

            // --- Studio 2 (Legal/Policies) ---
            {
                type: 'studio2__cookies_policy',
                label: 'Cookies Policy (Studio 2)',
                category: 'legal',
                component: CookiesPolicySection,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Cookies Policy' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'How we use cookies.' }
                },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'studio2__dmca_policy',
                label: 'DMCA Policy (Studio 2)',
                category: 'legal',
                component: DMCAPolicySection,
                schema: { title: { type: 'text', label: 'Title', default: 'DMCA Policy' } },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'studio2__sitemap',
                label: 'Sitemap (Studio 2)',
                category: 'legal',
                component: SitemapSection,
                schema: { title: { type: 'text', label: 'Title', default: 'Sitemap' } },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'studio2__payment_refund_policy',
                label: 'Payment & Refund Policy (Studio 2)',
                category: 'legal',
                component: PaymentRefundPolicySection,
                schema: { title: { type: 'text', label: 'Title', default: 'Payment & Refund Policy' } },
                defaultProps: { paddingY: 16 }
            },

            // --- Studio 1 (Utilities & Pages) ---
            {
                type: 'studio1__calculator',
                label: 'ROI Calculator',
                category: 'utility',
                component: CalculatorSection,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'ROI Calculator' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'Calculate your savings.' }
                },
                defaultProps: {
                    title: 'ROI Calculator',
                    subtitle: 'Calculate your savings.',
                    paddingY: 16
                }
            },
            {
                type: 'studio1__payment_options',
                label: 'Payment Options (Studio 1)',
                category: 'commerce',
                component: PaymentOptionsSection,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Payment Options' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'Secure payment methods.' }
                },
                defaultProps: {
                    title: 'Payment Options',
                    subtitle: 'Secure payment methods.',
                    paddingY: 16
                }
            },
            {
                type: 'studio1__not_found',
                label: '404 Not Found (Studio 1)',
                category: 'system',
                component: NotFoundSection,
                schema: { title: { type: 'text', label: 'Title', default: 'This page doesn’t exist.' } },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'studio1__agent',
                label: 'AI Agent (Studio 1)',
                category: 'interactive',
                component: AgentSection,
                schema: { title: { type: 'text', label: 'Title', default: 'Ask ShivAstra Agent' } },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'studio1__contact',
                label: 'Contact Form (Studio 1)',
                category: 'form',
                component: ContactSection,
                schema: { title: { type: 'text', label: 'Title', default: 'Let’s discuss your goal.' } },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'studio1__faq',
                label: 'FAQ Accordion (Studio 1)',
                category: 'content',
                component: FAQSection,
                schema: { title: { type: 'text', label: 'Title', default: 'Answers, clearly.' } },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'studio1__privacy_policy',
                label: 'Privacy Policy (Studio 1)',
                category: 'legal',
                component: PrivacyPolicySection,
                schema: { title: { type: 'text', label: 'Title', default: 'Privacy Policy' } },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'studio1__terms_conditions',
                label: 'Terms & Conditions (Studio 1)',
                category: 'legal',
                component: TermsConditionsSection,
                schema: { title: { type: 'text', label: 'Title', default: 'Terms & Conditions' } },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'studio1__consent_policy',
                label: 'Consent Policy (Studio 1)',
                category: 'legal',
                component: ConsentPolicySection,
                schema: { title: { type: 'text', label: 'Title', default: 'Consent Policy' } },
                defaultProps: { paddingY: 16 }
            }
        ];

        // --- Restored Home Sections ---
        const restoredHomeDefs: SectionDefinition[] = [
            {
                type: 'hero', // Updated from hero_section
                label: 'Hero (Restored)',
                category: 'hero',
                component: HeroSection,
                schema: {
                    badgeText: { type: 'text', label: 'Badge Text', default: 'AI Automation Agency' },
                    title: { type: 'text', label: 'Title', default: 'Automate your Growth' },
                    subtitle: { type: 'text', label: 'Subtitle/Description' },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA Label', default: 'Get Started' },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA Label', default: 'Watch Demo' },
                    ctaSecondaryLink: { type: 'text', label: 'Secondary CTA Link', default: 'https://wa.me/910000000000' },
                    footerNote: { type: 'text', label: 'Footer Note', default: 'No credit card required.' },
                    videoUrl: { type: 'text', label: 'Globe Video URL' }
                },
                defaultProps: {
                    badgeText: 'AI Automation Agency',
                    title: 'Automate your <span class="text-blue-600 dark:text-blue-500">Growth</span> <br /> Without the Grind.',
                    subtitle: 'We build custom AI systems that handle your leads, content, and operations 24/7. No monthly retainers, just results.',
                    ctaPrimaryLabel: 'Get Started',
                    ctaSecondaryLabel: 'Talk on WhatsApp',
                    ctaSecondaryLink: 'https://wa.me/910000000000',
                    footerNote: 'No credit card required.',
                    paddingY: 0
                }
            },
            {
                type: 'home_hero_orbit_9', // STRICT RESTORE
                label: 'Home Hero (Orbit 9)',
                category: 'hero',
                component: HeroSection,
                schema: {
                    badgeText: { type: 'text', label: 'Badge Text', default: 'CONSENT-FIRST • APPROVAL-GATED • SYSTEMS' },
                    title: { type: 'text', label: 'Title', default: 'Structured systems for consistent output and booked meetings.' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'Already creating content? Great. We build the pipeline behind it—approvals, handoffs, follow-up, and clarity—so execution stays calm and reliable.' },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA', default: 'Contact' },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA', default: 'WhatsApp' },
                    footerNote: { type: 'text', label: 'Footer Note', default: 'Consent-first AI • Daily approvals • KYC + signed consent for AI twin' },
                    videoUrl: { type: 'text', label: 'Video URL', default: '' }
                },
                defaultProps: { paddingY: 0 }
            },
            {
                type: 'diagnosis', // Updated from time_breakdown_section
                label: 'Time Breakdown / Diagnosis',
                category: 'features',
                component: QuickDiagnosisSection,
                schema: {
                    title: { type: 'text', label: 'Section Title' },
                    leftTitle: { type: 'text', label: 'Left Box Title', default: 'The Problem' },
                    rightTitle: { type: 'text', label: 'Right Box Title', default: 'The Solution' },
                    leftImage: { type: 'image', label: 'Left Icon/Image', default: '' },
                    rightImage: { type: 'image', label: 'Right Icon/Image', default: '' },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA', default: 'Calculate Savings' },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA', default: 'Book Call' }
                },
                defaultProps: {
                    title: 'Quick Diagnosis',
                    leftTitle: 'The Problem',
                    rightTitle: 'The Solution',
                    ctaPrimaryLabel: 'Calculate Savings',
                    ctaSecondaryLabel: 'Book Call'
                }
            },
            {
                type: 'process', // Updated from how_it_works
                label: 'Process / How It Works',
                category: 'features',
                component: ProcessSection,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'The Protocol' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    items: {
                        type: 'repeater',
                        label: 'Steps',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Step Title' },
                            itemSubtitle: { type: 'text', label: 'Step Description' },
                            itemValue: { type: 'text', label: 'Step Number' }
                        }
                    }
                },
                defaultProps: {
                    title: 'The Protocol',
                    items: [
                        { itemValue: '01', itemTitle: 'Discovery', itemSubtitle: 'We analyze your current workflow.' },
                        { itemValue: '02', itemTitle: 'Build', itemSubtitle: 'We deploy custom AI agents.' },
                        { itemValue: '03', itemTitle: 'Launch', itemSubtitle: 'You start saving time & scaling.' }
                    ]
                }
            },
            {
                type: 'review_marquee',
                label: 'Review Marquee',
                category: 'social',
                component: ReviewMarqueeSection,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Trusted by Clients' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ratingValue: { type: 'text', label: 'Rating Value', default: '4.9' },
                    items: {
                        type: 'repeater',
                        label: 'Reviews',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Reviewer Name' },
                            itemSubtitle: { type: 'text', label: 'Reviewer Role' },
                            itemValue: { type: 'text', label: 'Rating (1-5)' },
                            itemItems: { type: 'repeater', label: 'Review Text (Lines)', itemSchema: { text: { type: 'text' } } }
                        }
                    }
                },
                defaultProps: {
                    title: 'Trusted by Clients',
                    ratingValue: '4.9',
                    items: [
                        { itemTitle: "Client A", itemSubtitle: "Founder", itemItems: [{ text: "Great service." }], itemValue: "5" }
                    ]
                }
            },
            {
                type: 'features_grid', // review_marquee mapped to features_grid in blueprint? Blueprint used 'review_marquee' type?? No, blueprint used home_2_0x which mapped to types. Blueprint types: 'hero', 'quick_diagnosis_strip' wait...
                // Blueprint types were: "hero", "diagnosis", "features_grid", "engines", "process", "trust", "text_teaser", "agent", "faq", "final_cta".
                // I need to ensure THESE keys are registered.
                // 'review_marquee' was a key I saw in SectionRenderer imports? No, SectionRenderer mapped 'features_grid': RestoredFeatures.
                // Step 1050 view: lines 109 'features_grid': RestoredFeatures.
                // So I register `features_grid` here.
                label: 'Review Marquee (Logos/Social)',
                category: 'social',
                component: FeaturesGridSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    items: {
                        type: 'repeater',
                        label: 'Feature Cards',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Title (Legacy)' },
                            title: { type: 'text', label: 'Title' },
                            itemSubtitle: { type: 'text', label: 'Description (Legacy)' },
                            description: { type: 'text', label: 'Description' },
                            itemImage: { type: 'image', label: 'Visual (Legacy)', default: '' },
                            thumbnailImage: { type: 'image', label: 'Image (Upload/URL)' },
                            image: { type: 'image', label: 'Image (New)' },
                            imageUrl: { type: 'text', label: 'Image URL (Manual Override)' },
                            imageAlt: { type: 'text', label: 'Image Alt Text' },
                            altText: { type: 'text', label: 'Alt Text (Legacy)' },
                            linkHref: { type: 'text', label: 'Link URL' },
                            url: { type: 'text', label: 'Redirect URL' },
                            itemLink: { type: 'text', label: 'Link URL (Legacy)' }
                        }
                    },
                    viewAllLabel: { type: 'text', label: 'View All Button Text', default: 'View Case Studies' },
                    viewAllLink: { type: 'text', label: 'View All Link', default: '/case-studies' }
                },
                defaultProps: {
                    title: 'What our clients say',
                    viewAllLabel: 'View Case Studies',
                    viewAllLink: '/case-studies',
                    items: [
                        { itemTitle: 'Client A', itemSubtitle: 'Saved 40hrs/week' },
                        { itemTitle: 'Client B', itemSubtitle: '2x Revenue' },
                        { itemTitle: 'Client C', itemSubtitle: 'Automated Support' }
                    ]
                }
            },
            {
                type: 'engines', // Updated from leads_engine_section
                label: 'Core Engines (Leads)',
                category: 'features',
                component: CoreEnginesSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: {
                        type: 'repeater',
                        label: 'Engines',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Engine Name' },
                            itemItems: { type: 'repeater', label: 'Features (Strings)', itemSchema: { text: { type: 'text' } } }
                        }
                    },
                    footerNote: { type: 'text', label: 'Footer Note' },
                    engine1CtaLabel: { type: 'text', label: 'Engine 1 CTA', default: 'Explore Content Engine' },
                    engine1Link: { type: 'text', label: 'Engine 1 Link', default: '/services' },
                    engine2CtaLabel: { type: 'text', label: 'Engine 2 CTA', default: 'Explore Lead Engine' },
                    engine2Link: { type: 'text', label: 'Engine 2 Link', default: '/services' },
                    subFooterNote: { type: 'text', label: 'Sub-footer Note', default: 'Respectful, structured communication.' }
                },
                defaultProps: {
                    title: 'Two Core Engines',
                    footerNote: 'Har month 3–4 qualified leads ka target — system se.',
                    subFooterNote: 'Respectful, structured communication.',
                    engine1CtaLabel: 'Explore Content System',
                    engine2CtaLabel: 'Explore Lead System',
                    items: [
                        {
                            itemTitle: 'Content System',
                            itemItems: [{ text: 'Topic Research' }, { text: 'Scriptwriting' }, { text: 'Video Editing' }, { text: 'Posting' }]
                        },
                        {
                            itemTitle: 'Lead System',
                            itemItems: [{ text: 'Lead Scraping' }, { text: 'Email Outreach' }, { text: 'Appointment Setting' }, { text: 'CRM Sync' }]
                        }
                    ]
                }
            },
            {
                type: 'trust_engineering_section', // Reverted to original key for potential mapping safety
                label: 'Trust Engineering',
                category: 'features',
                component: TrustEngineering,
                schema: {
                    badgeText: { type: 'text', label: 'Badge Text', default: 'Trust Engineering' },
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    kycTitle: { type: 'text', label: 'KYC Title', default: 'KYC Required' },
                    kycDescription: { type: 'text', label: 'KYC Description', default: 'For all AI twin services, we verify identity to prevent misuse.' },
                    protocolsTitle: { type: 'text', label: 'Protocols Title', default: 'Safety Protocols' },
                    items: {
                        type: 'repeater',
                        label: 'Safety Protocols',
                        itemSchema: { itemTitle: { type: 'text', label: 'Protocol' } }
                    }
                },
                defaultProps: {
                    badgeText: 'Trust systems',
                    title: 'Enterprise-grade safety',
                    subtitle: 'We protect your brand and data.',
                    kycTitle: 'KYC Verified',
                    kycDescription: 'For all AI twin services, we verify identity to prevent misuse.',
                    protocolsTitle: 'Safety protocols',
                    items: [
                        { itemTitle: 'Strict Approval Gates (Nothing goes live without you)' },
                        { itemTitle: 'Deepfake Protection Protocols' },
                        { itemTitle: 'Data Encryption & Privacy' },
                        { itemTitle: 'Brand Voice Guardrails' }
                    ]
                }
            },
            {
                // ALIAS: Database uses 'trust' type, so register it as an alias
                type: 'trust',
                label: 'Trust Engineering (Alias)',
                category: 'features',
                component: TrustEngineering,
                schema: {
                    badgeText: { type: 'text', label: 'Badge Text', default: 'Trust Engineering' },
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    kycTitle: { type: 'text', label: 'KYC Title', default: 'KYC Required' },
                    kycDescription: { type: 'text', label: 'KYC Description', default: 'For all AI twin services, we verify identity to prevent misuse.' },
                    protocolsTitle: { type: 'text', label: 'Protocols Title', default: 'Safety Protocols' },
                    items: {
                        type: 'repeater',
                        label: 'Safety Protocols',
                        itemSchema: { itemTitle: { type: 'text', label: 'Protocol' } }
                    }
                },
                defaultProps: {
                    badgeText: 'Trust systems',
                    title: 'Enterprise-grade safety',
                    subtitle: 'We protect your brand and data.',
                    kycTitle: 'KYC Verified',
                    kycDescription: 'For all AI twin services, we verify identity to prevent misuse.',
                    protocolsTitle: 'Safety protocols',
                    items: [
                        { itemTitle: 'Strict Approval Gates (Nothing goes live without you)' },
                        { itemTitle: 'Deepfake Protection Protocols' },
                        { itemTitle: 'Data Encryption & Privacy' },
                        { itemTitle: 'Brand Voice Guardrails' }
                    ]
                }
            },
            {
                type: 'text_teaser', // Updated from text_teaser_section
                label: 'Pricing Teaser / Text Strip',
                category: 'marketing',
                component: TextTeaserSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2' },
                    ctaSecondaryLink: { type: 'text', label: 'CTA 2 Link (WA)', default: 'https://wa.me/910000000000' },
                    viewPricingLabel: { type: 'text', label: 'View Pricing Label', default: 'View Pricing' }
                },
                defaultProps: {
                    title: 'Ready to Automate?',
                    subtitle: 'Stop doing manual work.',
                    ctaPrimaryLabel: 'Book a Call',
                    ctaSecondaryLabel: 'WhatsApp Us',
                    ctaSecondaryLink: 'https://wa.me/910000000000',
                    viewPricingLabel: 'View Pricing'
                }
            },
            {
                type: 'agent', // Updated from agent_teaser_section
                label: 'AI Agent Teaser',
                category: 'interactive',
                component: AgentTeaserSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: {
                        type: 'repeater',
                        label: 'Question Pills',
                        itemSchema: {
                            itemTitle: { type: 'text' },
                            itemLink: { type: 'text', label: 'Link URL (optional)', default: '/agent' }
                        }
                    },
                    ctaPrimaryLabel: { type: 'text', label: 'Button Label' },
                    ctaPrimaryLink: { type: 'text', label: 'Button Link', default: '/agent' }
                },
                defaultProps: {
                    title: 'Ask ShivAstra Agent',
                    ctaPrimaryLabel: 'Chat Now',
                    items: [
                        { itemTitle: 'How much?' },
                        { itemTitle: 'What is included?' },
                        { itemTitle: 'Do you do custom work?' }
                    ]
                }
            },
            {
                type: 'faq', // Updated from faq_section
                label: 'Restored FAQ',
                category: 'content',
                component: FaqSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: {
                        type: 'repeater',
                        label: 'FAQs',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Question' },
                            itemSubtitle: { type: 'text', label: 'Answer' }
                        }
                    },
                    seeAllLabel: { type: 'text', label: 'See All Link Text', default: 'See all FAQs' },
                    seeAllLink: { type: 'text', label: 'See All Link', default: '/faq' }
                },
                defaultProps: {
                    title: 'Frequently Asked Questions',
                    seeAllLabel: 'See all FAQs',
                    items: [
                        { itemTitle: 'What is ShivAstra?', itemSubtitle: 'We are an AI Automation Agency.' },
                        { itemTitle: 'How does it work?', itemSubtitle: 'We build custom systems for you.' }
                    ]
                }
            },
            {
                type: 'final_cta', // Updated from final_cta_section
                label: 'Final CTA',
                category: 'marketing',
                component: FinalCtaSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2' },
                    ctaSecondaryLink: { type: 'text', label: 'CTA 2 Link (WA)', default: 'https://wa.me/910000000000' }
                },
                defaultProps: {
                    title: 'Start Your Automation Journey',
                    subtitle: 'Book a discovery call today.',
                    ctaPrimaryLabel: 'Book Call',
                    ctaSecondaryLabel: 'WhatsApp',
                    ctaSecondaryLink: 'https://wa.me/910000000000'
                }
            },
            {
                type: 'pricing_table_restored',
                label: 'Pricing Table (Restored)',
                category: 'payment',
                component: PricingTableSection,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Pricing Plans',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Plan Name' },
                            itemValue: { type: 'text', label: 'Price' },
                            itemLink: { type: 'text', label: 'Button Label' },
                            linkUrl: { type: 'text', label: 'External Link (Optional)' },
                            itemItems: { type: 'repeater', label: 'Features', itemSchema: { text: { type: 'text' } } }
                        }
                    },
                    footerNote: { type: 'text', label: 'Footer Note' },
                    popularBadgeText: { type: 'text', label: 'Popular Badge Text', default: 'Most Popular' }
                },
                defaultProps: {}
            },
            {
                type: 'pricing_content_system',
                label: 'Pricing Table (Content System)',
                category: 'payment',
                component: PricingTableSection,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Pricing Plans',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Plan Name' },
                            itemValue: { type: 'text', label: 'Price' },
                            itemLink: { type: 'text', label: 'Button Label' },
                            linkUrl: { type: 'text', label: 'External Link (Optional)' },
                            ctaLink: { type: 'text', label: 'CTA Link (Optional)' },
                            itemItems: { type: 'repeater', label: 'Features', itemSchema: { text: { type: 'text' } } }
                        }
                    },
                    footerNote: { type: 'text', label: 'Footer Note' },
                    popularBadgeText: { type: 'text', label: 'Popular Badge Text', default: 'Most Popular' }
                },
                defaultProps: {
                    footerNote: "Choose a plan → you’ll get the payment QR page. After payment, share screenshot on WhatsApp/email to activate.",
                    items: [
                        {
                            itemTitle: "Starter", itemValue: "₹12k/mo", itemLink: "Choose Starter",
                            itemItems: [
                                { text: "**Monthly Output**" }, { text: "12 Shorts/mo" }, { text: "1 Long video/mo" },
                                { text: "**Content System**" }, { text: "Basic Topic Direction" }, { text: "Scripting Included" }, { text: "Editing Included" }, { text: "Captions Included" }, { text: "Daily Approvals" },
                                { text: "**Thumbnails**" }, { text: "1 per long" }, { text: "—" },
                                { text: "**Publishing**" }, { text: "Basic Posting" }, { text: "Basic Platform Format" },
                                { text: "**Optimization**" }, { text: "—" }, { text: "—" },
                                { text: "**Support**" }, { text: "Standard Priority" }
                            ]
                        },
                        {
                            itemTitle: "Growth", itemValue: "₹20k/mo", itemLink: "Choose Growth",
                            itemItems: [
                                { text: "**Monthly Output**" }, { text: "20 Shorts/mo" }, { text: "2 Long videos/mo" },
                                { text: "**Content System**" }, { text: "Better Topic Direction" }, { text: "Scripting Included" }, { text: "Editing Included" }, { text: "Captions Included" }, { text: "Daily Approvals" },
                                { text: "**Thumbnails**" }, { text: "1 per long" }, { text: "Bonus thumbnails/mo" },
                                { text: "**Publishing**" }, { text: "Better Posting" }, { text: "Better Platform Format" },
                                { text: "**Optimization**" }, { text: "—" }, { text: "Limited Cross-platform" },
                                { text: "**Support**" }, { text: "Faster Priority" }
                            ]
                        },
                        {
                            itemTitle: "Scale", itemValue: "Talk to us", itemLink: "Talk to us", ctaLink: "/contact",
                            itemItems: [
                                { text: "**Monthly Output**" }, { text: "30 Shorts/mo" }, { text: "4 Long videos/mo" },
                                { text: "**Content System**" }, { text: "Priority Topic Direction" }, { text: "Scripting Included" }, { text: "Editing Included" }, { text: "Captions Included" }, { text: "Daily Approvals" },
                                { text: "**Thumbnails**" }, { text: "2 options per long" }, { text: "Included (as needed)" },
                                { text: "**Publishing**" }, { text: "Priority Posting" }, { text: "Priority Platform Format" },
                                { text: "**Optimization**" }, { text: "YouTube SEO Included" }, { text: "Included Cross-platform" },
                                { text: "**Support**" }, { text: "Priority" }
                            ]
                        }
                    ]
                }
            },

            // --- Payment ---
            {
                type: 'payment_hero', // Updated
                label: 'Payment Hero',
                category: 'payment',
                component: PaymentHeroSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    footerNote: { type: 'text', label: 'Timer/Note' }
                },
                defaultProps: {}
            },
            {
                type: 'payment_qr', // Added to support Blueprint
                label: 'Payment QR (Restored)',
                category: 'payment',
                component: PaymentQRSection,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Scan to Pay' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    scanLabel: { type: 'text', label: 'Scan Label', default: 'Scan to Pay' },
                    upiLabel: { type: 'text', label: 'UPI Label', default: 'UPI ID' },
                    items: { type: 'repeater', label: 'UPI Info', itemSchema: { itemTitle: { type: 'text', label: 'UPI ID' } } }
                },
                defaultProps: {}
            },
            {
                type: 'order_summary', // Updated
                label: 'Order Summary',
                category: 'payment',
                component: OrderSummarySection,
                schema: {
                    cardTitle: { type: 'text', label: 'Card Title', default: 'Order Summary' },
                    cardSubtitle: { type: 'text', label: 'Card Subtitle', default: 'Review your plan details' },
                    items: {
                        type: 'repeater',
                        label: 'Summary Items',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Plan Name' },
                            itemItems: { type: 'repeater', label: 'Line Items (Label:Value)', itemSchema: { text: { type: 'text' } } }
                        }
                    },
                    changePlanLabel: { type: 'text', label: 'Change Plan Button', default: 'Change Plan' },
                    whatsappLabel: { type: 'text', label: 'WhatsApp Button', default: 'WhatsApp' },
                    whatsappLink: { type: 'text', label: 'WhatsApp Link (Empty for default)', default: '' }
                },
                defaultProps: {}
            },
            {
                type: 'payment_qr_block', // Updated from payment_qr_section
                label: 'Payment Options QR', // Updated label
                category: 'payment',
                component: PaymentOptionsSection, // Remapped to Options Cards
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Payment Options' },
                    subtitle: { type: 'text', label: 'Instructions', default: 'Choose your preferred payment method.' },
                    // Legacy props kept for safety but unused by new component
                    scanLabel: { type: 'text', label: 'Scan Label (Legacy)', default: 'Scan to Pay' },
                    upiLabel: { type: 'text', label: 'UPI Label (Legacy)', default: 'UPI ID' },
                    fallbackUpiId: { type: 'text', label: 'Fallback UPI ID', default: 'shivastra@upi' },
                    items: { type: 'repeater', label: 'UPI Info', itemSchema: { itemTitle: { type: 'text', label: 'UPI ID' } } }
                },
                defaultProps: {}
            },
            {
                type: 'payment_steps', // Updated
                label: 'Payment Steps',
                category: 'payment',
                component: PaymentStepsSection,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Steps',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Step Title' },
                            itemSubtitle: { type: 'text', label: 'Step Desc' }
                        }
                    },
                    waButtonLabel: { type: 'text', label: 'WhatsApp Button', default: 'Send Screenshot on WhatsApp' },
                    waLink: { type: 'text', label: 'WhatsApp Link (Empty for default)', default: '' },
                    emailButtonLabel: { type: 'text', label: 'Email Button', default: 'Send via Email' },
                    emailLink: { type: 'text', label: 'Email Link', default: 'mailto:payments@example.test' },
                    footerNote: { type: 'text', label: 'Footer Note', default: 'Please mention your plan name in the message.' }
                },
                defaultProps: {}
            },
            {
                type: 'proof_upload', // Updated
                label: 'Proof Upload',
                category: 'payment',
                component: ProofUploadSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    nameLabel: { type: 'text', label: 'Name Label', default: 'Your Name' },
                    numberLabel: { type: 'text', label: 'Number Label', default: 'WhatsApp Number' },
                    uploadLabel: { type: 'text', label: 'Upload Label', default: 'Upload Screenshot' },
                    clickToUploadLabel: { type: 'text', label: 'Click to Upload Text', default: 'Click to upload' },
                    submitButtonLabel: { type: 'text', label: 'Submit Button', default: 'Submit Proof' }
                },
                defaultProps: {}
            },
            {
                type: 'confirmation_strip', // Updated
                label: 'Confirmation Strip',
                category: 'payment',
                component: ConfirmationStripSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' }
                },
                defaultProps: {}
            },
            {
                type: 'refund_policy', // Updated
                label: 'Refund Policy',
                category: 'payment',
                component: RefundPolicySection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Policy Text' }
                },
                defaultProps: {}
            },

            // --- FORMS & FUNNELS ---
            {
                type: 'sales_hero',
                label: 'Sales Form Hero',
                category: 'forms_funnels',
                component: SalesHero,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Request Your 1 Free MSME Match' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'Fill this short form. We manually verify every request.' },
                    trustText: { type: 'text', label: 'Trust Text', default: 'Takes 2–4 minutes • Manual verification' },
                    ctaLabel: { type: 'text', label: 'Button Label', default: 'Start Free Match Form' }
                },
                defaultProps: {
                    title: 'Request Your 1 Free MSME Match',
                    subtitle: 'Fill this short form. We manually verify every request and connect you with one relevant business match where available.',
                    trustText: 'Takes 2–4 minutes • Manual verification • Update within 3–7 business days',
                    ctaLabel: 'Start Free Match Form'
                }
            },
            {
                type: 'sales_form',
                label: 'Sales Multi-Step Form',
                category: 'forms_funnels',
                component: SalesFormMultiStep,
                schema: {
                    sidebarTitle: { type: 'text', label: 'Sidebar Title', default: 'ShivAstra' },
                    sidebarSubtitle: { type: 'text', label: 'Sidebar Subtitle', default: 'Sales Matching System' },
                    title: { type: 'text', label: 'Title (Hidden)', default: 'Application Form' },
                    footerText: { type: 'text', label: 'Footer Text', default: '© 2026–27 ShivAstra' }
                },
                defaultProps: {
                    sidebarTitle: 'ShivAstra',
                    sidebarSubtitle: 'Sales Matching System',
                    footerText: '© 2026–27 ShivAstra'
                }
            },

            // --- SERVICES SECTIONS ---
            {
                type: 'content_system_hero',
                label: 'Service Hero (Authority)',
                category: 'hero',
                component: ContentSystemHeroAuthority,
                schema: {
                    badgeText: { type: 'text', label: 'Badge Text', default: 'SYSTEM AUTHORITY' },
                    title: { type: 'text', label: 'Headline', default: 'Your Brand. Systematized.' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    clarityLine: { type: 'boolean', label: 'Show Clarity Line', default: true },
                    microClarity: { type: 'text', label: 'Micro Clarity Text' },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA Label', default: 'Start your system' },
                    ctaPrimaryLink: { type: 'text', label: 'Primary CTA Link', default: '#contact' },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA Label', default: 'See the map' },
                    ctaSecondaryLink: { type: 'text', label: 'Secondary CTA Link', default: '#' },
                    backgroundImage: { type: 'image', label: 'Background Image' }
                },
                defaultProps: {
                    badgeText: 'Twin content system • Structured • Scalable',
                    title: 'Your authority.\nSystematized.',
                    subtitle: 'Stop relying on chaotic creativity. Build a predictable content system that scales your brand authority without burning you out.',
                    clarityLine: true
                }
            },
            {
                type: 'content_system_problem',
                label: 'Problem Recognition (Text)',
                category: 'content',
                component: ProblemRecognition,
                schema: {
                    title: { type: 'text', label: 'Headline', default: 'The inconsistency trap.' },
                    bullets: { type: 'repeater', label: 'Problems', itemSchema: { title: { type: 'text', label: 'Problem Title' }, description: { type: 'text', label: 'Problem Description' } } },
                    bridgeLine: { type: 'text', label: 'Bridge Line', default: "It's not a lack of discipline. It's a lack of infrastructure." }
                },
                defaultProps: {
                    title: 'The inconsistency trap.',
                    bullets: [
                        { title: "You have ideas, but no time.", description: "You know what to say, but filming, editing, and posting takes hours you don't have." },
                        { title: "Quality suffers when you get busy.", description: "When client work picks up, your content drops. You become the 'secret expert' nobody sees." },
                        { title: "Delegation feels riskier than doing it yourself.", description: "You tried editors, but they didn't 'get' your voice. You spent more time fixing their work than doing it." }
                    ]
                }
            },
            {
                type: 'content_system_reframe',
                label: 'Reframe Comparison',
                category: 'content',
                component: ReframeComparison,
                schema: {
                    leftTitle: { type: 'text', label: 'Left Title', default: 'What this is not' },
                    rightTitle: { type: 'text', label: 'Right Title', default: 'What this is' },
                    leftBullets: { type: 'repeater', label: 'Negatives', itemSchema: { text: { type: 'text', label: 'Item Text' } } },
                    rightBullets: { type: 'repeater', label: 'Positives', itemSchema: { text: { type: 'text', label: 'Item Text' } } },
                    showDivider: { type: 'boolean', label: 'Show Divider', default: true }
                },
                defaultProps: {
                    leftTitle: "What this is not",
                    rightTitle: "What this is",
                    leftBullets: [
                        { text: "Just another video editing retainer." },
                        { text: "A generic social media agency." },
                        { text: "Growth hacking or engagement farming." }
                    ],
                    rightBullets: [
                        { text: "A complete media infrastructure for founders." },
                        { text: "An approval-gated pipeline." },
                        { text: "Your digital twin, protecting your time." }
                    ],
                    showDivider: true
                }
            },
            {
                type: 'content_system_intro',
                label: 'System Intro (Modes)',
                category: 'content',
                component: SystemIntroModes,
                schema: {
                    title: { type: 'text', label: 'Headline', default: 'One system. Three modes.' },
                    description: { type: 'text', label: 'Description', default: "Every founder is different. Your content system shouldn't force you into a box." },
                    supportingLines: { type: 'repeater', label: 'Supporting Lines', itemSchema: { text: { type: 'text', label: 'Line Text' } } },
                    motionEffects: { type: 'boolean', label: 'Enable Motion Effects', default: true }
                },
                defaultProps: {
                    title: "One system. Three modes.",
                    description: "Every founder is different. Your content system shouldn't force you into a box. We built three distinct modes to match your involvement level.",
                    supportingLines: [
                        { text: "Switch modes as you scale." },
                        { text: "Consistent quality across all tiers." }
                    ],
                    motionEffects: true
                }
            },
            {
                type: 'content_system_modes',
                label: 'Service Modes (Cards)',
                category: 'features',
                component: ServiceModes,
                schema: {
                    cards: {
                        type: 'repeater',
                        label: 'Mode Cards',
                        itemSchema: {
                            title: { type: 'text', label: 'Mode Title' },
                            description: { type: 'text', label: 'Mode Description' },
                            badge: { type: 'text', label: 'Badge (Recommended)' },
                            isHybrid: { type: 'boolean', label: 'Is Hybrid?' },
                            notes: { type: 'text', label: 'Footer Note' },
                            bullets: { type: 'repeater', label: 'Mode Benefits', itemSchema: { text: { type: 'text', label: 'Benefit' } } }
                        }
                    }
                },
                defaultProps: {
                    cards: [
                        {
                            title: "Mode 1: Real",
                            description: "You record. We handle the rest. Best for founders who love the camera but hate the tech.",
                            isHybrid: false,
                            bullets: [
                                { text: "We provide scripts/hooks" },
                                { text: "You record raw video" },
                                { text: "We edit, caption, and post" }
                            ]
                        },
                        {
                            title: "Mode 2: Hybrid",
                            description: "The sweet spot. You record key thoughts. AI fills the gaps. Maximum output, minimum drift.",
                            badge: "Recommended",
                            isHybrid: true,
                            bullets: [
                                { text: "You record 1-2 core videos" },
                                { text: "AI clones your voice/likeness for shorts" },
                                { text: "Seamless mix of real + AI content" }
                            ],
                            notes: "Highest ROI on time."
                        },
                        {
                            title: "Mode 3: AI Twin",
                            description: "Fully autonomous. Your digital twin handles the volume. You just approve.",
                            isHybrid: false,
                            bullets: [
                                { text: "100% AI-generated video" },
                                { text: "Trained on your past content" },
                                { text: "You only approve text/visuals" }
                            ]
                        }
                    ]
                }
            },
            {
                type: 'content_system_timeline',
                label: 'Outcome Timeline',
                category: 'features',
                component: OutcomeTimeline,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Timeline Phases',
                        itemSchema: {
                            phaseTitle: { type: 'text', label: 'Phase Title' },
                            timeRange: { type: 'text', label: 'Time Range' },
                            description: { type: 'text', label: 'Description' }
                        }
                    }
                },
                defaultProps: {
                    items: [
                        { phaseTitle: "Month 1: Foundation", timeRange: "Days 0-30", description: "Identity verification. System setup. Template design. First batch of content (10-12 assets)." },
                        { phaseTitle: "Month 2: Calibration", timeRange: "Days 30-60", description: "Refining the voice. Testing format variations. Establishing the 'Hybrid' rhythm." },
                        { phaseTitle: "Month 3: Authority", timeRange: "Days 60+", description: "Consistent daily output. You spend <2 hours/week. Your brand grows on autopilot." }
                    ]
                }
            },
            {
                type: 'content_system_fit',
                label: 'Fit Filter (For/Not For)',
                category: 'content',
                component: FitFilter,
                schema: {
                    title: { type: 'text', label: 'Headline' },
                    forList: { type: 'repeater', label: 'Who Is This For?', itemSchema: { text: { type: 'text', label: 'Criteria' } } },
                    notForList: { type: 'repeater', label: 'Who Is This NOT For?', itemSchema: { text: { type: 'text', label: 'Criteria' } } }
                },
                defaultProps: {
                    title: "Is this for you?",
                    forList: [
                        { text: "Founders & CEOs who value their time." },
                        { text: "Experts with real knowledge to share." },
                        { text: "Brands ready to scale beyond 'random posting'." }
                    ],
                    notForList: [
                        { text: "You want viral entertainment content (dancing/trends)." },
                        { text: "You don't have a clear offer or expertise." },
                        { text: "You want the cheapest option available." }
                    ]
                }
            },
            {
                type: 'content_system_plans_bridge',
                label: 'Plans Bridge',
                category: 'marketing',
                component: PlansBridge,
                schema: {
                    title: { type: 'text', label: 'Headline' },
                    description: { type: 'text', label: 'Description' },
                    notes: { type: 'text', label: 'Footer Notes' }
                },
                defaultProps: {
                    title: "Simple, transparent pricing.",
                    description: "No long-term contracts. No hidden fees. Just a flat monthly rate for your content infrastructure.",
                    notes: "One-time setup fee applies for AI Twin creation."
                }
            },
            {
                type: 'content_system_soft_cta',
                label: 'Soft CTA',
                category: 'marketing',
                component: SoftCTA,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "Ready to build your system?" },
                    subtitle: { type: 'text', label: 'Subtitle', default: "Book a discovery call to fit your mode." },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA Label', default: "Book discovery call" },
                    ctaPrimaryLink: { type: 'text', label: 'Primary CTA Link', default: "/book-call" },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA Label', default: "Chat on WhatsApp" },
                    ctaSecondaryLink: { type: 'text', label: 'Secondary CTA Link', default: "https://wa.me/910000000000" }
                },
                defaultProps: {
                    title: "Ready to build your system?",
                    subtitle: "Book a discovery call to fit your mode.",
                    ctaPrimaryLabel: "Book discovery call",
                    ctaPrimaryLink: "/book-call",
                    ctaSecondaryLabel: "Chat on WhatsApp",
                    ctaSecondaryLink: "https://wa.me/910000000000"
                }
            },


            // --- LEAD TO MEET SYSTEM (LTM) ---
            {
                type: 'ltm_hero',
                label: 'LTM Hero (Conversations)',
                category: 'hero',
                component: LtmHero,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "Conversations.\nNot just leads." },
                    subtitle: { type: 'text', label: 'Subtitle', default: "Stop chasing ghost leads. Build a system that turns market demand into actual sales conversations." },
                    clarityLine: { type: 'text', label: 'Clarity Line', default: "No Hype • No Fluff • Just Systems" },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA Label', default: "Start your system" },
                    ctaPrimaryLink: { type: 'text', label: 'Primary CTA Link', default: "#contact" },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA Label', default: "See the map" },
                    ctaSecondaryLink: { type: 'text', label: 'Secondary CTA Link', default: "#" },
                    bgVisual: { type: 'image', label: 'Background Image' }
                },
                defaultProps: {
                    title: "Conversations.\nNot just leads.",
                    subtitle: "Stop chasing ghost leads. Build a system that turns market demand into actual sales conversations.",
                    clarityLine: "No Hype • No Fluff • Just Systems",
                    ctaPrimaryLabel: "Start your system",
                    ctaSecondaryLabel: "See the map"
                }
            },
            {
                type: 'ltm_problem',
                label: 'LTM Problem (Trap)',
                category: 'content',
                component: LtmProblem,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "The lead gen trap." },
                    painPoints: { type: 'repeater', label: 'Pain Points', itemSchema: { title: { type: 'text', label: 'Problem Title' }, description: { type: 'text', label: 'Problem Description' } } },
                    bridgeLine: { type: 'text', label: 'Bridge Line', default: "It's not a traffic problem. It's a conversion problem." }
                },
                defaultProps: {
                    title: "The lead gen trap.",
                    painPoints: [
                        { title: "You buy leads, but they don't answer.", description: "You spend thousands on ads or scraped lists, but 90% of them ghost you immediately." },
                        { title: "Your calendar is empty.", description: "You have a CRM full of names, but no actual qualified meetings booked." },
                        { title: "You chase bad fits.", description: "Your sales team wastes hours qualifying people who can't afford you or aren't ready." }
                    ],
                    bridgeLine: "It's not a traffic problem. It's a conversion problem."
                }
            },
            {
                type: 'ltm_reframe',
                label: 'LTM Reframe',
                category: 'content',
                component: LtmReframe,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "Stop paying for leads." },
                    explanation: { type: 'text', label: 'Explanation', default: "Start investing in conversations. The old way of dumping 1000 names into a csv doesn't work anymore." },
                    bullets: { type: 'repeater', label: 'Bullets', itemSchema: { text: { type: 'text', label: 'Bullet Text' } } }
                },
                defaultProps: {
                    title: "Stop paying for leads.",
                    explanation: "Start investing in conversations. The old way of dumping 1000 names into a csv and praying for a reply doesn't work anymore. You need a system that builds trust before you even say hello.",
                    bullets: [
                        { text: "Leads are raw data. Conversations are assets." },
                        { text: "Trust is the new currency. Spam is dead." },
                        { text: "Systems beat hustle. Every single time." }
                    ]
                }
            },
            {
                type: 'ltm_differentiation',
                label: 'LTM Differentiation',
                category: 'features',
                component: LtmDifferentiation,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "Execution. Not just leads." },
                    points: { type: 'repeater', label: 'Points', itemSchema: { title: { type: 'text', label: 'Point Title' }, description: { type: 'text', label: 'Point Description' } } },
                    supportingLine: { type: 'text', label: 'Supporting Line', default: "We build the machine. You close the deals." },
                    visual: { type: 'image', label: 'Visual Image' }
                },
                defaultProps: {
                    title: "Execution. Not just leads.",
                    points: [
                        { title: "We don't just scrape data.", description: "We build the entire outreach infrastructure, ensuring high deliverability." },
                        { title: "We don't just send emails.", description: "We manage the inbox, handle objections, and book the meeting for you." },
                        { title: "We don't just guess.", description: "We A/B test scripts daily to find the message that resonates best." }
                    ],
                    supportingLine: "We build the machine. You close the deals."
                }
            },
            {
                type: 'ltm_expectations',
                label: 'LTM Expectations',
                category: 'content',
                component: LtmExpectations,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "What to expect." },
                    getList: { type: 'repeater', label: 'What You Get', itemSchema: { text: { type: 'text', label: 'Item' } } },
                    dontList: { type: 'repeater', label: 'What You Dont Get', itemSchema: { text: { type: 'text', label: 'Item' } } },
                    footnote: { type: 'text', label: 'Footnote', default: "Transparency first." }
                },
                defaultProps: {
                    title: "What to expect.",
                    getList: [
                        { text: "Booked meetings on your calendar." },
                        { text: "Qualified prospects who know your offer." },
                        { text: "Daily reporting on campaign performance." },
                        { text: "A scalable system you own." }
                    ],
                    dontList: [
                        { text: "Raw lists of cold leads sent to you." },
                        { text: "Spammy, low-effort tactics." },
                        { text: "Magic bullets that work overnight." },
                        { text: "Vague promises of 'brand awareness'." }
                    ],
                    footnote: "Transparency first. No hidden fees. No long-term lock-ins."
                }
            },
            {
                type: 'ltm_comparison',
                label: 'LTM Comparison',
                category: 'content',
                component: LtmComparison,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "Free match vs. The system." },
                    freeMatchBullets: { type: 'repeater', label: 'Free Match Bullets', itemSchema: { text: { type: 'text', label: 'Bullet' } } },
                    systemBullets: { type: 'repeater', label: 'System Bullets', itemSchema: { text: { type: 'text', label: 'Bullet' } } },
                    clarification: { type: 'text', label: 'Clarification Text', default: "Both work. One scales." }
                },
                defaultProps: {
                    title: "Free match vs. The system.",
                    freeMatchBullets: [
                        { text: "Manual introductions" },
                        { text: "Unpredictable volume" },
                        { text: "Depends on my network" },
                        { text: "Good for starting out" }
                    ],
                    systemBullets: [
                        { text: "Predictable pipeline" },
                        { text: "Scalable volume" },
                        { text: "Depends on data & systems" },
                        { text: "Essential for growth" }
                    ],
                    clarification: "Both work. One scales. The System is for when you're ready to grow beyond referrals."
                }
            },
            {
                type: 'ltm_growth_journey',
                label: 'LTM Growth Journey',
                category: 'features',
                component: LtmGrowthJourney,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "From Content to Close." },
                    steps: { type: 'repeater', label: 'Journey Steps', itemSchema: { label: { type: 'text', label: 'Step Name' }, description: { type: 'text', label: 'Step Description' } } },
                    supportingLine: { type: 'text', label: 'Supporting Line', default: "A unified system." }
                },
                defaultProps: {
                    title: "From Content to Close.",
                    steps: [
                        { label: "Content System", description: "Builds authority & Trust." },
                        { label: "Lead System", description: "Captures intent & Attention." },
                        { label: "Sales System", description: "Closes deals & Revenue." }
                    ],
                    supportingLine: "A unified system. Each part amplifies the other."
                }
            },
            {
                type: 'ltm_fit_filter',
                label: 'LTM Fit Filter',
                category: 'content',
                component: LtmFitFilter,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "Is this system for you?" },
                    worksBestIf: { type: 'repeater', label: 'Works Best If', itemSchema: { text: { type: 'text', label: 'Criteria' } } },
                    notIdealIf: { type: 'repeater', label: 'Not Ideal If', itemSchema: { text: { type: 'text', label: 'Criteria' } } },
                    disclaimer: { type: 'text', label: 'Disclaimer', default: "We are selective." }
                },
                defaultProps: {
                    title: "Is this system for you?",
                    worksBestIf: [
                        { text: "You have a validated offer ($2k+ LTV)." },
                        { text: "You have case studies or proof of results." },
                        { text: "You have capacity to handle 10-20 new calls/month." }
                    ],
                    notIdealIf: [
                        { text: "You are just starting out (0 revenue)." },
                        { text: "You don't know who your customer is yet." },
                        { text: "You want a 'done-for-you' sales closer (we bring leads, you close)." }
                    ],
                    disclaimer: "We are selective. We only work with partners where we are confident we can get ROI."
                }
            },
            {
                type: 'ltm_pilot_scale',
                label: 'LTM Pilot Scale',
                category: 'content',
                component: LtmPilotScale,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "Pilot first. Then scale." },
                    explanation: { type: 'text', label: 'Explanation' },
                    bullets: { type: 'repeater', label: 'Phases', itemSchema: { title: { type: 'text', label: 'Phase Title' }, description: { type: 'text', label: 'Phase Description' } } }
                },
                defaultProps: {
                    title: "Pilot first. Then scale.",
                    explanation: "We don't believe in 12-month contracts for unproven campaigns. We start with a pilot.",
                    bullets: [
                        { title: "Phase 1: Pilot (90 Days)", description: "Validate the channel, dial in the messaging, and get initial wins." },
                        { title: "Phase 2: Scale", description: "Ramp up volume, add more channels, and optimize for CAC." },
                        { title: "Phase 3: Dominate", description: "Full market penetration and brand dominance." }
                    ]
                }
            },
            {
                type: 'ltm_reality_check',
                label: 'LTM Reality Check',
                category: 'content',
                component: LtmRealityCheck,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "Conversations. Not closed deals." },
                    explanation: { type: 'text', label: 'Explanation' },
                    responsibilityBullets: { type: 'repeater', label: 'Responsibilities', itemSchema: { title: { type: 'text', label: 'Title' }, description: { type: 'text', label: 'Description' } } }
                },
                defaultProps: {
                    title: "Conversations. Not closed deals.",
                    explanation: "We bring the horse to water. You must make it drink. We guarantee qualified meetings, but your sales process determines the close rate.",
                    responsibilityBullets: [
                        { title: "Our Job (Lead-to-Meet)", description: "Identify, Engage, Qualify, and Book the meeting." },
                        { title: "Your Job (Meet-to-Close)", description: "Show up, Build rapport, Demo/Pitch, and Close the deal." }
                    ]
                }
            },
            {
                type: 'ltm_final_cta',
                label: 'LTM Final CTA',
                category: 'marketing',
                component: LtmFinalCta,
                schema: {
                    title: { type: 'text', label: 'Headline', default: "Ready to fill your calendar?" },
                    subtitle: { type: 'text', label: 'Subtitle', default: "Stop relying on luck. Start running a system." },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA Label', default: "Start your system" },
                    ctaPrimaryLink: { type: 'text', label: 'Primary CTA Link', default: "#contact" },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA Label', default: "See the protocol" },
                    ctaSecondaryLink: { type: 'text', label: 'Secondary CTA Link', default: "#" },
                    microTrust: { type: 'text', label: 'Micro Trust Text', default: "No Lock-in Contracts" }
                },
                defaultProps: {
                    title: "Ready to fill your calendar?",
                    subtitle: "Stop relying on luck. Start running a system that delivers predictable revenue.",
                    ctaPrimaryLabel: "Start your system",
                    ctaSecondaryLabel: "See the protocol",
                    microTrust: "No Lock-in Contracts • 90 Day Pilot"
                }
            },

            // --- SERVICES SECTIONS ---
            {
                type: 'services_hero',
                label: 'Services Hero',
                category: 'hero',
                component: ServicesHeroSection,
                schema: {
                    badgeText: { type: 'text', label: 'Badge Text' },
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    heroImage: { type: 'image', label: 'Hero Abstract Visual', default: '/placeholders/hero-abstract.png' },
                    heroImageUrl: { type: 'text', label: 'Hero Image URL (Manual Override)' },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA' },
                    exploreLink: { type: 'text', label: 'Explore Link', default: '/services/content-system' },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA' },
                    ctaSecondaryLink: { type: 'text', label: 'Secondary CTA Link (WA)', default: '' },
                    footerNote: { type: 'text', label: 'Footer Note' }
                },
                defaultProps: {
                    badgeText: "Twin content system • Structured • Scalable",
                    title: "Twin content system",
                    subtitle: "A structured, approval-gated pipeline to turn your ideas into high-quality video content without the chaos.",
                    ctaPrimaryLabel: "Contact",
                    ctaSecondaryLabel: "WhatsApp",
                    ctaSecondaryLink: 'https://wa.me/910000000000',
                    footerNote: "Scripting • Editing • Thumbnails • Daily Approvals",
                    paddingY: 0
                }
            },

            {
                type: 'deep_engine',
                label: 'Deep Engine (Services)',
                category: 'features',
                component: DeepEngineSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    items: {
                        type: 'repeater',
                        label: 'Blocks',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Block Title' },
                            itemSubtitle: { type: 'text', label: 'Block Subtitle' },
                            itemIcon: { type: 'text', label: 'Icon (users/check)' },
                            itemItems: { type: 'repeater', label: 'List Items', itemSchema: { text: { type: 'text', label: 'Item Text' } } }
                        }
                    }
                },
                defaultProps: {
                    title: "The protocol",
                    subtitle: "Script → Record → Edit → Publish — built as a repeatable pipeline.",
                    items: [
                        {
                            itemTitle: "1. Strategy & scripting", itemIcon: "file-text",
                            itemItems: [{ text: "Topic research based on your niche" }, { text: "Hook creation & script structure" }, { text: "Approval gateway #1" }]
                        },
                        {
                            itemTitle: "2. Production (your mode)", itemIcon: "video",
                            itemItems: [{ text: "You record raw footage OR we generate AI video" }, { text: "Low-friction upload portal" }]
                        },
                        {
                            itemTitle: "3. Post-production", itemIcon: "scissors",
                            itemItems: [{ text: "Professional editing" }, { text: "Motion graphics & captions" }, { text: "Thumbnail design" }, { text: "Approval gateway #2" }]
                        },
                        {
                            itemTitle: "4. Distribution", itemIcon: "upload",
                            itemItems: [{ text: "Scheduling & posting" }, { text: "Performance tracking" }]
                        }
                    ]
                }
            },
            {
                type: 'minimal_strip',
                label: 'Minimal Strip',
                category: 'marketing',
                component: MinimalStripSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA Label' }
                },
                defaultProps: {
                    title: "Need custom development?",
                    subtitle: "We also build custom content management dashboards and tools.",
                    ctaPrimaryLabel: "Contact"
                }
            },

            // --- SERVICES V2 SECTIONS ---
            {
                type: 's_hero_orientation',
                label: 'Services Hero – System Orientation',
                category: 'hero',
                component: ServicesHeroOrientation,
                schema: {
                    badgeText: { type: 'text', label: 'Badge Text' },
                    title: { type: 'text', label: 'H1 Headline' },
                    subtitle: { type: 'text', label: 'Sub-headline' }
                },
                defaultProps: {
                    badgeText: "System Orientation",
                    title: "Don't just grow.\nBuild a system.",
                    subtitle: "Two distinct engines. One goal: Predictable revenue."
                }
            },
            {
                type: 's_problem_split',
                label: 'Problem Split – Visibility vs Conversations',
                category: 'features',
                component: ProblemSplit,
                schema: {
                    title: { type: 'text', label: 'Section Title' },
                    leftTitle: { type: 'text', label: 'Left Card Title' },
                    leftDescription: { type: 'text', label: 'Left Description' },
                    leftItems: { type: 'repeater', label: 'Left List', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    leftCtaLabel: { type: 'text', label: 'Left CTA Label' },
                    leftCtaLink: { type: 'text', label: 'Left CTA Link' },
                    rightTitle: { type: 'text', label: 'Right Card Title' },
                    rightDescription: { type: 'text', label: 'Right Description' },
                    rightItems: { type: 'repeater', label: 'Right List', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    rightCtaLabel: { type: 'text', label: 'Right CTA Label' },
                    rightCtaLink: { type: 'text', label: 'Right CTA Link' }
                },
                defaultProps: {
                    title: "Which problem are you solving?",
                    leftTitle: "I need visibility.",
                    leftDescription: "You have a great offer, but nobody knows who you are.",
                    leftItems: [{ text: "Inconsistent posting" }, { text: "Low brand authority" }, { text: "Referral dependency" }],
                    leftCtaLabel: "Start Content System",
                    leftCtaLink: "/services/content-system",
                    rightTitle: "I need conversations.",
                    rightDescription: "People know you, but they aren't booking calls.",
                    rightItems: [{ text: "Complex sales process" }, { text: "Leads not converting" }, { text: "Manual outreach burnout" }],
                    rightCtaLabel: "Start Lead System",
                    rightCtaLink: "/services/lead-to-meet-system"
                }
            },
            {
                type: 's_system_overview_content',
                label: 'System Overview – Content System',
                category: 'features',
                component: SystemOverviewContent,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Explanation' },
                    items: { type: 'repeater', label: 'Clarity Bullets', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    rightItems: { type: 'repeater', label: 'Delivery Bullets', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    ctaPrimaryLabel: { type: 'text', label: 'Prop: CTA Label' },
                    ctaPrimaryLink: { type: 'text', label: 'Prop: CTA Link' }
                },
                defaultProps: {
                    title: "The Content System",
                    subtitle: "A digital twin infrastructure that scales your authority without demanding your time.",
                    items: [{ text: "Structured approval gates" }, { text: "Strategy & Scripting included" }],
                    rightItems: [{ text: "Daily social output" }, { text: "Multi-platform distribution" }],
                    ctaPrimaryLabel: "Explore Content System",
                    ctaPrimaryLink: "/services/content-system"
                }
            },
            {
                type: 's_system_overview_ltm',
                label: 'System Overview – Lead-to-Meet',
                category: 'features',
                component: SystemOverviewLtm,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Explanation' },
                    items: { type: 'repeater', label: 'Positioning Bullets', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    rightItems: { type: 'repeater', label: 'Differentiation Bullets', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    ctaPrimaryLabel: { type: 'text', label: 'Prop: CTA Label' },
                    ctaPrimaryLink: { type: 'text', label: 'Prop: CTA Link' },
                    ctaSecondaryLabel: { type: 'text', label: 'Prop: Secondary Label' },
                    ctaSecondaryLink: { type: 'text', label: 'Prop: Secondary Link' }
                },
                defaultProps: {
                    title: "The Lead-to-Meet System",
                    subtitle: "We don't just generate leads. We guarantee qualified meetings on your calendar.",
                    items: [{ text: "Hyper-targeted lists" }, { text: "Personalized outreach" }],
                    rightItems: [{ text: "We handle the chase" }, { text: "You just take the call" }],
                    ctaPrimaryLabel: "Explore Lead System",
                    ctaPrimaryLink: "/services/lead-to-meet-system",
                    ctaSecondaryLabel: "Or try Free Match",
                    ctaSecondaryLink: "/services/free-match"
                }
            },
            {
                type: 's_free_match_bridge',
                label: 'Free Match – Bridge Explanation',
                category: 'marketing',
                component: FreeMatchBridge,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    items: { type: 'repeater', label: 'What it is', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    rightItems: { type: 'repeater', label: 'What it is NOT', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA Label' },
                    ctaPrimaryLink: { type: 'text', label: 'CTA Link' }
                },
                defaultProps: {
                    title: "Not ready for a system?",
                    subtitle: "Try our Free Match network. We connect you with vetted buyers directly, taking a success fee only if you close.",
                    items: [{ text: "Zero upfront cost" }, { text: "Pay only on success" }],
                    rightItems: [{ text: "No guaranteed volume" }, { text: "No dedicated scraping" }],
                    ctaPrimaryLabel: "Apply for Free Match",
                    ctaPrimaryLink: "/services/free-match"
                }
            },
            {
                type: 's_systems_flow',
                label: 'Systems Flow – How They Work Together',
                category: 'features',
                component: SystemsFlow,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: { type: 'repeater', label: 'Steps', itemSchema: { title: { type: 'text', label: 'Step Title' }, description: { type: 'text', label: 'Description' } } },
                    footerNote: { type: 'text', label: 'Footer Note' }
                },
                defaultProps: {
                    title: "How they work together",
                    items: [
                        { title: "1. Build Authority", description: "Use the Content System to become known." },
                        { title: "2. Capture Demand", description: "Use the Lead-to-Meet System to convert attention into calls." }
                    ],
                    footerNote: "You can start with either, depending on your bottleneck."
                }
            },
            {
                type: 's_decision_guide',
                label: 'Starting Point – Decision Guide',
                category: 'marketing',
                component: DecisionGuide,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    leftTitle: { type: 'text', label: 'Left Title' },
                    leftItems: { type: 'repeater', label: 'Left List', itemSchema: { text: { type: 'text', label: 'Condition' } } },
                    rightTitle: { type: 'text', label: 'Right Title' },
                    rightItems: { type: 'repeater', label: 'Right List', itemSchema: { text: { type: 'text', label: 'Condition' } } },
                    footerNote: { type: 'text', label: 'Footer Note' }
                },
                defaultProps: {
                    title: "Where should you start?",
                    leftTitle: "Start with Content if...",
                    leftItems: [{ text: "You have no online presence" }, { text: "Trust is your main barrier" }],
                    rightTitle: "Start with Leads if...",
                    rightItems: [{ text: "You have a proven offer" }, { text: "You need immediate revenue" }],
                    footerNote: "Still unsure? Apply for Free Match and we'll help you decide."
                }
            },
            {
                type: 's_final_cta',
                label: 'Services Final CTA',
                category: 'marketing',
                component: ServicesFinalCta,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    ctaPrimaryLabel: { type: 'text', label: 'Label 1' },
                    ctaPrimaryLink: { type: 'text', label: 'Link 1' },
                    ctaSecondaryLabel: { type: 'text', label: 'Label 2' },
                    ctaSecondaryLink: { type: 'text', label: 'Link 2' },
                    footerNote: { type: 'text', label: 'Footer Note' }
                },
                defaultProps: {
                    title: "Choose your system.",
                    ctaPrimaryLabel: "Content System",
                    ctaSecondaryLabel: "Lead-to-Meet System",
                    footerNote: "No lock-in contracts. 30-day pilots available."
                }
            },

            // --- LEGACY / ALIASES (For Compatibility) ---
            {
                type: 'services_split', // Alias for s_problem_split
                label: 'Problem Split (Legacy)',
                category: 'features',
                component: ProblemSplit,
                schema: {
                    title: { type: 'text', label: 'Section Title' },
                    leftTitle: { type: 'text', label: 'Left Card Title' },
                    leftDescription: { type: 'text', label: 'Left Description' },
                    leftItems: { type: 'repeater', label: 'Left List', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    leftCtaLabel: { type: 'text', label: 'Left CTA Label' },
                    leftCtaLink: { type: 'text', label: 'Left CTA Link' },
                    rightTitle: { type: 'text', label: 'Right Card Title' },
                    rightDescription: { type: 'text', label: 'Right Description' },
                    rightItems: { type: 'repeater', label: 'Right List', itemSchema: { text: { type: 'text', label: 'Point' } } },
                    rightCtaLabel: { type: 'text', label: 'Right CTA Label' },
                    rightCtaLink: { type: 'text', label: 'Right CTA Link' }
                },
                defaultProps: {
                    title: "Which problem are you solving?",
                    leftTitle: "I need visibility.",
                    leftDescription: "You have a great offer, but nobody knows who you are.",
                    leftItems: [{ text: "Inconsistent posting" }, { text: "Low brand authority" }, { text: "Referral dependency" }],
                    leftCtaLabel: "Start Content System",
                    leftCtaLink: "/services/content-system",
                    rightTitle: "I need conversations.",
                    rightDescription: "People know you, but they aren't booking calls.",
                    rightItems: [{ text: "Complex sales process" }, { text: "Leads not converting" }, { text: "Manual outreach burnout" }],
                    rightCtaLabel: "Start Lead System",
                    rightCtaLink: "/services/lead-to-meet-system"
                }
            },
            {
                type: 'ltm_decision_guide', // Alias for s_decision_guide
                label: 'Decision Guide (Legacy)',
                category: 'marketing',
                component: DecisionGuide,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    leftTitle: { type: 'text', label: 'Left Title' },
                    leftItems: { type: 'repeater', label: 'Left List', itemSchema: { text: { type: 'text', label: 'Condition' } } },
                    rightTitle: { type: 'text', label: 'Right Title' },
                    rightItems: { type: 'repeater', label: 'Right List', itemSchema: { text: { type: 'text', label: 'Condition' } } },
                    footerNote: { type: 'text', label: 'Footer Note' }
                },
                defaultProps: {
                    title: "Where should you start?",
                    leftTitle: "Start with Content if...",
                    leftItems: [{ text: "You have no online presence" }, { text: "Trust is your main barrier" }],
                    rightTitle: "Start with Leads if...",
                    rightItems: [{ text: "You have a proven offer" }, { text: "You need immediate revenue" }],
                    footerNote: "Still unsure? Apply for Free Match and we'll help you decide."
                }
            },

            // --- PRICING V2 SECTIONS ---
            {
                type: 'p_comparison_table',
                label: 'Pricing Comparison Table',
                category: 'pricing',
                component: PricingComparisonTable,
                schema: {
                    title: { type: 'text', label: 'Section Title' },
                    items: {
                        type: 'repeater',
                        label: 'Comparison Rows',
                        itemSchema: {
                            feature: { type: 'text', label: 'Feature Name' },
                            starter: { type: 'text', label: 'Starter Value' },
                            growth: { type: 'text', label: 'Growth Value' },
                            scale: { type: 'text', label: 'Scale Value' }
                        }
                    }
                },
                defaultProps: {
                    title: "Detailed Comparison",
                    items: [
                        { feature: "Videos per Month", starter: "4", growth: "8", scale: "12+" },
                        { feature: "Editing Quality", starter: "Standard", growth: "Advanced", scale: "Premium" },
                        { feature: "Platforms", starter: "1 (LinkedIn)", growth: "2 (LI + X)", scale: "All Platforms" },
                        { feature: "Support", starter: "Email", growth: "Priority Slack", scale: "Dedicated Manager" }
                    ]
                }
            },
            {
                type: 'p_setup_info',
                label: 'Pricing Setup & Recording Info',
                category: 'pricing',
                component: SetupRecordingInfo,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Info Blocks',
                        itemSchema: {
                            title: { type: 'text', label: 'Title' },
                            description: { type: 'text', label: 'Description' }
                        }
                    }
                },
                defaultProps: {
                    items: [
                        { title: "One-Time Setup", description: "$1,500 one-time fee to clone your voice, train your AI twin, and build your content infrastructure." },
                        { title: "Recording Options", description: "Record yourself (we provide scripts) OR use our Avatar Studio to generate video without cameras." },
                        { title: "Studio Access", description: "Studio recording sessions available in select cities for an additional day rate." }
                    ]
                }
            },
            {
                type: 'p_optional_addons',
                label: 'Pricing Optional Add-ons',
                category: 'pricing',
                component: OptionalAddonsGrid,
                schema: {
                    title: { type: 'text', label: 'Section Title' },
                    items: {
                        type: 'repeater',
                        label: 'Add-ons',
                        itemSchema: {
                            title: { type: 'text', label: 'Add-on Name' },
                            description: { type: 'text', label: 'Description' },
                            price: { type: 'text', label: 'Price' },
                            isActive: { type: 'boolean', label: 'Is Available?' }
                        }
                    }
                },
                defaultProps: {
                    title: "Optional Add-ons",
                    items: [
                        { title: "Posting-Only", description: "We handle scheduling and posting only.", price: "$500/mo", isActive: true },
                        { title: "Repurpose Pack", description: "Turn webinars into 10+ clips.", price: "$1,000/pack", isActive: true },
                        { title: "Thumbnail Pack", description: "Custom thumbnails for your videos.", price: "$300/mo", isActive: true }
                    ]
                }
            },
            {
                type: 'p_lead_redirect',
                label: 'Pricing Lead Redirect',
                category: 'pricing',
                component: LeadToMeetRedirect,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA' },
                    ctaPrimaryLink: { type: 'text', label: 'Primary Link' },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA' }
                },
                defaultProps: {
                    title: "Need Meetings Instead?",
                    subtitle: "If your primary goal is booked sales calls, our Lead-to-Meet System might be the better fit.",
                    ctaPrimaryLabel: "View Lead-to-Meet System",
                    ctaPrimaryLink: "/services/lead-to-meet-system",
                    ctaSecondaryLabel: "Talk on WhatsApp"
                }
            },

            // --- ABOUT SECTIONS ---
            {
                type: 'about_hero',
                label: 'About Hero',
                category: 'hero',
                component: AboutHeroSection,
                schema: {
                    badgeText: { type: 'text', label: 'Badge Text' },
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA' },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA' },
                    ctaSecondaryLink: { type: 'text', label: 'Secondary CTA Link (WA)', default: '' }
                },
                defaultProps: { paddingY: 0 }
            },
            {
                type: 'mission',
                label: 'Mission Grid',
                category: 'about',
                component: MissionSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    items: {
                        type: 'repeater',
                        label: 'Mission Items',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Title' },
                            itemSubtitle: { type: 'text', label: 'Subtitle' }
                        }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'founder',
                label: 'Founder Section',
                category: 'about',
                component: FounderSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: {
                        type: 'repeater',
                        label: 'Founder Profile',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Name' },
                            itemImage: { type: 'image', label: 'Founder Photo', default: '/placeholders/founder-placeholder.png' },
                            imageUrl: { type: 'text', label: 'Image URL (Manual Override)' },
                            itemSubtitle: { type: 'text', label: 'Bio' },
                            linkHref: { type: 'text', label: 'Link URL' },
                            itemItems: { type: 'repeater', label: 'Points', itemSchema: { text: { type: 'text' } } }
                        }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'team',
                label: 'Team Grid',
                category: 'about',
                component: TeamSection,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: {
                        type: 'repeater',
                        label: 'Team Members',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Name' },
                            itemImage: { type: 'image', label: 'Profile Photo', default: '/placeholders/team-placeholder.png' },
                            imageUrl: { type: 'text', label: 'Image URL (Manual Override)' },
                            itemMeta: { type: 'text', label: 'Role' },
                            itemSubtitle: { type: 'text', label: 'Description' },
                            linkHref: { type: 'text', label: 'Link URL' }
                        }
                    }
                },
                defaultProps: {}
            },

            // --- WORK / CASE STUDIES ---
            {
                type: 'case_studies_hero',
                label: 'Case Studies Hero',
                category: 'work',
                component: HeroCaseStudies,
                schema: {
                    badgeText: { type: 'text', label: 'Badge' },
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1' },
                    ctaPrimaryUrl: { type: 'text', label: 'CTA 1 Link' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2' },
                    ctaSecondaryUrl: { type: 'text', label: 'CTA 2 Link' },
                    ctaSecondaryLink: { type: 'text', label: 'CTA 2 Link (WA)', default: '' }
                },
                defaultProps: {
                    badgeText: 'Real Execution. Real Systems.',
                    title: 'Real Execution. Real Systems. Real Outcomes.',
                    subtitle: 'Selected case studies showing how structured systems outperform random acts of marketing.',
                    ctaPrimaryLabel: 'Start Your System',
                    ctaSecondaryLabel: 'WhatsApp',
                    ctaSecondaryLink: 'https://wa.me/910000000000'
                }
            },
            {
                type: 'lib_case_study_featured',
                label: 'Featured Case Study (Lib)',
                category: 'work',
                component: FeaturedCaseStudy,
                schema: {
                    title: { type: 'text', label: 'Headline', default: 'Deep Dive: Scaling without Burnout' },
                    clientName: { type: 'text', label: 'Client Name' },
                    clientNiche: { type: 'text', label: 'Niche' },
                    deliverables: {
                        type: 'repeater',
                        label: 'Deliverables',
                        itemSchema: { text: { type: 'text', label: 'Item' } }
                    },
                    workflowHighlights: {
                        type: 'repeater',
                        label: 'Workflow Highlights',
                        itemSchema: { text: { type: 'text', label: 'Item' } }
                    },
                    ctaLabel: { type: 'text', label: 'CTA Label' },
                    ctaUrl: { type: 'text', label: 'CTA URL' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_case_studies_grid',
                label: 'Case Studies Grid (Lib)',
                category: 'work',
                component: LibCaseStudiesGrid,
                schema: {
                    headline: { type: 'text', label: 'Headline', default: 'Our Work' },
                    subheadline: { type: 'text', label: 'Subheadline', default: 'Real results.' },
                    items: {
                        type: 'repeater',
                        label: 'Case Studies',
                        itemSchema: {
                            image: { type: 'image', label: 'Image (Upload/URL)', default: '/placeholders/case-study-placeholder.png' },
                            label: { type: 'text', label: 'Label/Sector', default: 'SaaS' },
                            title: { type: 'text', label: 'Title', default: 'Study Title' },
                            subtitle: { type: 'text', label: 'Subtitle/Description', default: 'Result description.' },
                            ctaText: { type: 'text', label: 'Button Label', default: 'View Case Study' },
                            ctaUrl: { type: 'text', label: 'Button URL', default: '/case-studies' },

                            // Legacy mapping
                            thumbnailImage: { type: 'image', label: 'Legacy Thumbnail' },
                            thumbnailUrl: { type: 'text', label: 'Legacy URL' },
                            client: { type: 'text', label: 'Legacy Client' },
                            sector: { type: 'text', label: 'Legacy Sector' },
                            itemTitle: { type: 'text', label: 'Legacy Title' },
                            itemSubtitle: { type: 'text', label: 'Legacy Desc' },
                            linkHref: { type: 'text', label: 'Legacy Link' }
                        }
                    }
                },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'case_study_grid', // Used for /work
                label: 'Case Study Grid',
                category: 'work',
                component: LibCaseStudiesGrid,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Our Work' },
                    items: {
                        type: 'repeater',
                        label: 'Case Studies',
                        itemSchema: {
                            label: { type: 'text', label: 'Label (e.g. SaaS)' },
                            title: { type: 'text', label: 'Client Name' },
                            subtitle: { type: 'text', label: 'Outcome/Subtitle' },
                            image: { type: 'image', label: 'Thumbnail' },
                            ctaText: { type: 'text', label: 'CTA Text' },
                            ctaUrl: { type: 'text', label: 'CTA URL' },
                            // Legacy mapping
                            thumbnailImage: { type: 'image', label: 'Legacy Thumbnail' },
                            itemTitle: { type: 'text', label: 'Legacy Title' },
                            itemSubtitle: { type: 'text', label: 'Legacy Desc' }
                        }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_case_studies_filter',
                label: 'Case Studies Filter (Lib)',
                category: 'work',
                component: CaseStudiesFilter,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Categories',
                        itemSchema: { itemTitle: { type: 'text', label: 'Category Name' } }
                    }
                },
                defaultProps: {
                    items: [
                        { itemTitle: 'All' },
                        { itemTitle: 'SaaS' },
                        { itemTitle: 'Marketing' },
                        { itemTitle: 'AI Automation' }
                    ],
                    paddingY: 8
                }
            },

            // --- HOME SECTIONS (New Lib Components) ---
            {
                type: 'lib_hero_home',
                label: 'Hero Home (Lib)',
                category: 'home',
                component: HeroHome,
                schema: {
                    title: { type: 'text', label: 'Headline', default: 'Build Systems. Not Noise.' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'We build automated content and lead systems for B2B businesses. No fluff. Just structure.' },
                    badgeText: { type: 'text', label: 'Badge Text', default: 'LIVE & ACTIVE' },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary CTA', default: 'Explore Services' },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary CTA', default: 'Chat on WhatsApp' },
                    videoUrl: { type: 'text', label: 'Video URL (Optional)', default: '' },
                    footerNote: { type: 'text', label: 'Footer Note', default: 'Verified business systems. Real infrastructure.' }
                },
                defaultProps: {
                    title: 'Build Systems. Not Noise.',
                    subtitle: 'We build automated content and lead systems for B2B businesses. No fluff. Just structure.',
                    badgeText: 'LIVE & ACTIVE',
                    ctaPrimaryLabel: 'Explore Services',
                    ctaSecondaryLabel: 'Chat on WhatsApp',
                    footerNote: 'Verified business systems. Real infrastructure.',
                    paddingY: 24
                }
            },
            {
                type: 'lib_system_flow',
                label: 'System Flow Diagram (Lib)',
                category: 'home',
                component: SystemFlow,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'How It Fits Together' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'A glimpse of the system flow. No operational detail.' }
                },
                defaultProps: {
                    title: 'How It Fits Together',
                    subtitle: 'Content System → Lead-to-Meet → Sales. We build the first two. You close the third.',
                    paddingY: 24
                }
            },
            {
                type: 'lib_free_match_bridge',
                label: 'Free Match Bridge (Lib)',
                category: 'home',
                component: FreeMatchBridgeHome,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Try Our Free MSME Match' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'Get one verified B2B lead match. No upsell, no follow-up.' },
                    ctaLabel: { type: 'text', label: 'CTA Label', default: 'Request Free Match' },
                    ctaUrl: { type: 'text', label: 'CTA URL', default: '/services/free-match' },
                    footerNote: { type: 'text', label: 'Footer Note (Optional)', default: '' }
                },
                defaultProps: {
                    title: 'Try Our Free MSME Match',
                    subtitle: 'Get one verified B2B lead match. No upsell, no follow-up. Just a clean introduction to see if our network fits your business.',
                    ctaLabel: 'Request Free Match',
                    ctaUrl: '/services/free-match',
                    paddingY: 20
                }
            },
            {
                type: 'lib_help_navigation',
                label: 'Help Navigation (Lib)',
                category: 'home',
                component: HelpNavigation,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Not sure where to go?' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'Take your time. Here are a few clear paths forward.' }
                },
                defaultProps: {
                    title: 'Not sure where to go?',
                    subtitle: 'Take your time. Here are a few clear paths forward.',
                    paddingY: 20
                }
            },

            // --- CONTACT PAGES ---
            {
                type: 'contact_form_page',
                label: 'Contact Page Content',
                category: 'form',
                component: ContactPageContent,
                schema: {
                    title: { type: 'text', label: 'Form Headline', default: 'Start Your Automation' }
                },
                defaultProps: {}
            },
            {
                type: 'contact_details_map',
                label: 'Contact Details + Map',
                category: 'contact',
                component: ContactDetailsMap,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Get in Touch' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'We are here to help.' },
                    items: {
                        type: 'repeater',
                        label: 'Contact Items',
                        itemSchema: {
                            label: { type: 'text', label: 'Label' },
                            value: { type: 'text', label: 'Display Value' },
                            type: {
                                type: 'select',
                                label: 'Type',
                                options: [
                                    { label: 'Email', value: 'email' },
                                    { label: 'Phone', value: 'phone' },
                                    { label: 'WhatsApp', value: 'whatsapp' },
                                    { label: 'Address', value: 'address' },
                                    { label: 'URL', value: 'url' },
                                    { label: 'Text', value: 'text' }
                                ]
                            },
                            href: { type: 'text', label: 'Custom Link (Optional)' },
                            prefillMessage: { type: 'text', label: 'WhatsApp Prefill (Optional)' },
                            openInNewTab: { type: 'boolean', label: 'Open in New Tab', default: false }
                        }
                    }
                },
                defaultProps: { paddingY: 16 }
            },
            {
                type: 'lib_hero_pricing',
                label: 'Pricing Hero (Lib)',
                category: 'pricing',
                component: HeroPricing,
                schema: {
                    badgeText: { type: 'text', label: 'Badge' },
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_pricing_table',
                label: 'Pricing Table (Lib)',
                category: 'pricing',
                component: PricingTable,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Plans',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Plan Name' },
                            itemValue: { type: 'text', label: 'Price' },
                            itemLink: { type: 'text', label: 'Button Text' },
                            linkUrl: { type: 'text', label: 'Button Link URL (Override)' },
                            itemItems: { type: 'repeater', label: 'Features', itemSchema: { text: { type: 'text' } } }
                        }
                    },
                    footerNote: { type: 'text', label: 'Footer Note' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_features_grid',
                label: 'Features Grid (Lib)',
                category: 'features',
                component: FeaturesGrid,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: {
                        type: 'repeater',
                        label: 'Items',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Title' },
                            itemSubtitle: { type: 'text', label: 'Subtitle' },
                            thumbnailImage: { type: 'image', label: 'Image' },
                            url: { type: 'text', label: 'Redirect URL' }
                        }
                    }
                },
                defaultProps: {}
            },

            // --- LEAD TO MEET SYSTEM ---
            {
                type: 'lib_hero_triple_cta',
                label: 'Hero (Triple CTA)',
                category: 'hero',
                component: HeroTripleCta,
                schema: {
                    badgeText: { type: 'text', label: 'Badge' },
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
                    ctaPrimaryUrl: { type: 'text', label: 'CTA 1 URL' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
                    ctaSecondaryUrl: { type: 'text', label: 'CTA 2 URL' },
                    ctaTertiaryLabel: { type: 'text', label: 'CTA 3 Label' },
                    ctaTertiaryUrl: { type: 'text', label: 'CTA 3 URL' },
                    microLine: { type: 'text', label: 'Micro Line' },
                    videoUrl: { type: 'text', label: 'Video URL' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_start_options',
                label: 'Start Options (Cards)',
                category: 'marketing',
                component: StartOptions,
                schema: {
                    heading: { type: 'text', label: 'Heading' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    cards: {
                        type: 'repeater',
                        label: 'Cards',
                        itemSchema: {
                            title: { type: 'text', label: 'Title' },
                            text: { type: 'text', label: 'Body Text' },
                            ctaText: { type: 'text', label: 'Button' },
                            ctaUrl: { type: 'text', label: 'URL' }
                        }
                    },
                    noteText: { type: 'text', label: 'Footer Note' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_text_list',
                label: 'Text List (Centered)',
                category: 'content',
                component: TextList,
                schema: {
                    heading: { type: 'text', label: 'Heading' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    items: {
                        type: 'repeater',
                        label: 'Items',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_cta_with_list',
                label: 'CTA with List (Teaser)',
                category: 'marketing',
                component: CtaWithList,
                schema: {
                    heading: { type: 'text', label: 'Heading' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    items: {
                        type: 'repeater',
                        label: 'Check Items',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    },
                    ctaText: { type: 'text', label: 'Button Label' },
                    ctaUrl: { type: 'text', label: 'Button URL' },
                    microNote: { type: 'text', label: 'Micro Note' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_comparison_columns',
                label: 'Comparison Columns',
                category: 'content',
                component: ComparisonColumns,
                schema: {
                    heading: { type: 'text', label: 'Heading' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    leftTitle: { type: 'text', label: 'Left Title' },
                    leftBullets: {
                        type: 'repeater',
                        label: 'Left Bullets',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    },
                    rightTitle: { type: 'text', label: 'Right Title' },
                    rightBullets: {
                        type: 'repeater',
                        label: 'Right Bullets',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_chips_list',
                label: 'Chips List',
                category: 'content',
                component: ChipsList,
                schema: {
                    heading: { type: 'text', label: 'Heading' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    chips: {
                        type: 'repeater',
                        label: 'Chips',
                        itemSchema: { text: { type: 'text', label: 'Text' } } // Actually component uses array of strings, but repeater usually gives objects. Need wrapper.
                        // Wait, ChipsList usage: chips?.map((chip: string)...
                        // Registry Repeater gives [{text: "val"}] usually.
                        // I should update ChipsList to handle object wrapper or string.
                        // Let's check ChipsList implementation.
                    },
                    microLine: { type: 'text', label: 'Micro Line' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_hero_lead_workflow',
                label: 'Hero (Lead Workflow)',
                category: 'hero',
                component: HeroLeadWorkflow,
                schema: {
                    badgeText: { type: 'text', label: 'Badge' },
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
                    ctaPrimaryUrl: { type: 'text', label: 'CTA 1 URL' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
                    ctaSecondaryUrl: { type: 'text', label: 'CTA 2 URL' },
                    ctaTertiaryLabel: { type: 'text', label: 'CTA 3 Label' },
                    ctaTertiaryUrl: { type: 'text', label: 'CTA 3 URL' },
                    microLine: { type: 'text', label: 'Micro Line' },
                    responseLine: { type: 'text', label: 'Response Line' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_diagnosis_selector',
                label: 'Diagnosis Selector',
                category: 'marketing',
                component: DiagnosisSelector,
                schema: {
                    heading: { type: 'text', label: 'Heading' },
                    options: {
                        type: 'repeater',
                        label: 'Options',
                        itemSchema: { text: { type: 'text', label: 'Option Text' } }
                    },
                    ctas: {
                        type: 'repeater',
                        label: 'Action Buttons',
                        itemSchema: { label: { type: 'text', label: 'Label' }, url: { type: 'text', label: 'URL' } }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_stepper_process',
                label: 'Process (Stepper)',
                category: 'content',
                component: StepperProcess,
                schema: {
                    heading: { type: 'text', label: 'Heading' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    steps: {
                        type: 'repeater',
                        label: 'Steps',
                        itemSchema: { title: { type: 'text', label: 'Step Title' }, text: { type: 'text', label: 'Step Description' } }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_handover_card',
                label: 'Handover Card',
                category: 'content',
                component: HandoverCard,
                schema: {
                    heading: { type: 'text', label: 'Heading' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    lines: {
                        type: 'repeater',
                        label: 'Lines',
                        itemSchema: { text: { type: 'text', label: 'Line Content' } }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_deliverables_grid',
                label: 'Deliverables Grid',
                category: 'content',
                component: DeliverablesGrid,
                schema: {
                    heading: { type: 'text', label: 'Heading' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    bullets: {
                        type: 'repeater',
                        label: 'Grid Items',
                        itemSchema: { text: { type: 'text', label: 'Item Text' } }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_faq_modern',
                label: 'FAQ Modern (Lib)',
                category: 'content',
                component: FaqModern,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: {
                        type: 'repeater',
                        label: 'FAQs',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Question' },
                            itemSubtitle: { type: 'text', label: 'Answer' }
                        }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_text_teaser',
                label: 'Text Teaser (Lib)',
                category: 'marketing',
                component: TextTeaser,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_cta_final',
                label: 'Final CTA (Lib)',
                category: 'marketing',
                component: FinalCta,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2' }
                },
                defaultProps: {}
            },
            {
                type: 'pricing_hero_restored', // Renamed to avoid conflict with lib_hero_pricing
                label: 'Pricing Hero (Restored)',
                category: 'pricing',
                component: PricingHeroSection,
                schema: {
                    badgeText: { type: 'text', label: 'Badge' },
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2' },
                    ctaSecondaryLink: { type: 'text', label: 'CTA 2 Link (WA)', default: '' }
                },
                defaultProps: {}
            },
            {
                type: 'setup_fee_strip',
                label: 'Setup Fee Strip',
                category: 'pricing',
                component: SetupFeeStrip,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: {
                        type: 'repeater',
                        label: 'Features',
                        itemSchema: { itemTitle: { type: 'text', label: 'Feature Name' } }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'pricing_table_restored',
                label: 'Pricing Table (Restored)',
                category: 'pricing',
                component: PricingTableSection,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Plans',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Plan Name' },
                            itemValue: { type: 'text', label: 'Price' },
                            itemLink: { type: 'text', label: 'Button Text' },
                            itemItems: { type: 'repeater', label: 'Features (Strings)', itemSchema: { text: { type: 'text' } } }
                        }
                    },
                    footerNote: { type: 'text', label: 'Footer Note' },
                    popularBadgeText: { type: 'text', label: 'Popular Badge Text', default: 'Most Popular' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_bento_grid',
                label: 'Bento Grid (Lib)',
                category: 'features',
                component: FeaturesGrid,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    items: {
                        type: 'repeater',
                        label: 'Items',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Title' },
                            itemSubtitle: { type: 'text', label: 'Description' },
                            thumbnailImage: { type: 'image', label: 'Image' }
                        }
                    }
                },
                defaultProps: {}
            },

            {
                type: 'lib_cta_boxed',
                label: 'Boxed CTA (Lib)',
                category: 'marketing',
                component: FinalCta,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'Primary Label' },
                    ctaSecondaryLabel: { type: 'text', label: 'Secondary Label' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_pricing_table',
                label: 'Pricing Table (Lib)',
                category: 'pricing',
                component: PricingTable,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    items: {
                        type: 'repeater',
                        label: 'Plans',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Plan Name' },
                            itemValue: { type: 'text', label: 'Price' },
                            itemLink: { type: 'text', label: 'Button' },
                            itemItems: { type: 'repeater', label: 'Features', itemSchema: { text: { type: 'text' } } }
                        }
                    },
                    footerNote: { type: 'text', label: 'Footer Note' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_minimal_strip',
                label: 'Minimal Strip (Lib)',
                category: 'marketing',
                component: MinimalStrip,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    subtitle: { type: 'text', label: 'Subtitle' },
                    ctaPrimaryLabel: { type: 'text', label: 'Button Label' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_faq_modern',
                label: 'FAQ Modern (Lib)',
                category: 'content',
                component: FaqModern,
                schema: {
                    title: { type: 'text', label: 'Title' },
                    items: {
                        type: 'repeater',
                        label: 'FAQs',
                        itemSchema: {
                            itemTitle: { type: 'text', label: 'Question' },
                            itemSubtitle: { type: 'text', label: 'Answer' }
                        }
                    }
                },
                defaultProps: {}
            }
        ];

        // --- Landing Page Sections ---
        const landingDefs: SectionDefinition[] = [
            {
                type: 'landing_hero',
                label: 'Landing Hero (Free Match)',
                category: 'landing',
                component: LandingHero,
                schema: {
                    badgeText: { type: 'text', label: 'Badge Text', default: '1 FREE MSME MATCH • VERIFIED • FIT-BASED' },
                    title: { type: 'text', label: 'Title', default: 'Get 1 free MSME match—based on what you offer and what you need.' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'Fill a short form. We manually verify your details and connect you with one relevant business where a real fit is available.' },
                    primaryCtaText: { type: 'text', label: 'Primary CTA Text', default: 'Start Free Match Form' },
                    primaryCtaUrl: { type: 'text', label: 'Primary CTA URL', default: '/forms/sales' },
                    microLine: { type: 'text', label: 'Micro Line', default: 'Takes 2–4 minutes • Manual verification • Match shared in 3–7 business days' },
                    secondaryLinkText: { type: 'text', label: 'Secondary Link Text', default: 'Prefer Done-for-You meetings? View Lead-to-Meet Service' },
                    secondaryLinkUrl: { type: 'text', label: 'Secondary Link URL', default: '/services/lead-to-meet-system' }
                },
                defaultProps: { paddingY: 0 }
            },
            {
                type: 'landing_trust_strip',
                label: 'Quick Trust Strip',
                category: 'landing',
                component: QuickTrustStrip,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Trust Items',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    }
                },
                defaultProps: { paddingY: 6 }
            },
            {
                type: 'landing_why_works',
                label: 'Why This Works',
                category: 'landing',
                component: WhyThisWorks,
                schema: {
                    heading: { type: 'text', label: 'Heading', default: 'Not random leads. Clean matching.' },
                    body: { type: 'text', label: 'Body', default: 'Most “lead databases” fail because they are random. This system works because it’s built on intent + relevance.' },
                    cards: {
                        type: 'repeater',
                        label: 'Cards',
                        itemSchema: {
                            title: { type: 'text', label: 'Title' },
                            text: { type: 'text', label: 'Text' }
                        }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'landing_outcome',
                label: 'What You Get',
                category: 'landing',
                component: OutcomeSection,
                schema: {
                    heading: { type: 'text', label: 'Heading', default: 'What you receive (free)' },
                    body: { type: 'text', label: 'Body', default: 'You don’t get a list. You get one match + a clean handover.' },
                    bullets: {
                        type: 'repeater',
                        label: 'Bullets',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    },
                    microNote: { type: 'text', label: 'Micro Note', default: 'Free match is subject to fit and availability.' }
                },
                defaultProps: {}
            },
            {
                type: 'landing_process',
                label: 'How It Works (Infographic)',
                category: 'landing',
                component: HowItWorks,
                schema: {
                    heading: { type: 'text', label: 'Heading', default: 'How the free match works' },
                    steps: {
                        type: 'repeater',
                        label: 'Steps',
                        itemSchema: {
                            title: { type: 'text', label: 'Title' },
                            text: { type: 'text', label: 'Text' }
                        }
                    },
                    noteText: { type: 'text', label: 'Note Text', default: 'Verification keeps the system spam-free and improves match quality.' }
                },
                defaultProps: {}
            },
            {
                type: 'landing_verification',
                label: 'Verification Trust',
                category: 'landing',
                component: VerificationTrust,
                schema: {
                    heading: { type: 'text', label: 'Heading', default: 'Why we verify every request' },
                    body: { type: 'text', label: 'Body', default: 'This is not an open database. It’s a verified MSME matching flow.' },
                    bullets: {
                        type: 'repeater',
                        label: 'Bullets',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    },
                    lineText: { type: 'text', label: 'Line Text', default: 'You’ll receive an update by email within 3–7 business days.' },
                    speedTip: { type: 'text', label: 'Speed Tip', default: 'Faster review if you add website / Google listing / GSTIN (optional).' }
                },
                defaultProps: {}
            },
            {
                type: 'landing_target_audience',
                label: 'Target Audience (Fit/Not Fit)',
                category: 'landing',
                component: TargetAudience,
                schema: {
                    heading: { type: 'text', label: 'Heading', default: 'This is for serious MSME owners' },
                    bestFitBullets: {
                        type: 'repeater',
                        label: 'Best Fit Bullets',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    },
                    notFitBullets: {
                        type: 'repeater',
                        label: 'Not Fit Bullets',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'landing_form_preview',
                label: 'Form Preview',
                category: 'landing',
                component: FormPreview,
                schema: {
                    heading: { type: 'text', label: 'Heading', default: 'What you’ll share in the form (2–4 mins)' },
                    body: { type: 'text', label: 'Body', default: 'We only ask what’s needed for accurate matching:' },
                    bullets: {
                        type: 'repeater',
                        label: 'Bullets',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    },
                    lineText: { type: 'text', label: 'Line Text', default: 'No unnecessary questions. Just what helps us match correctly.' }
                },
                defaultProps: {}
            },
            {
                type: 'landing_clean_rules',
                label: 'Clean Matching Rules',
                category: 'landing',
                component: CleanMatchingRules,
                schema: {
                    heading: { type: 'text', label: 'Heading', default: 'Clean matching standards' },
                    body: { type: 'text', label: 'Body', default: 'To keep this network valuable:' },
                    rules: {
                        type: 'repeater',
                        label: 'Rules',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    },
                    microLine: { type: 'text', label: 'Micro Line', default: 'Fit > volume. Clarity > noise.' }
                },
                defaultProps: {}
            },
            {
                type: 'landing_referral',
                label: 'Referral Angle',
                category: 'landing',
                component: ReferralAngle,
                schema: {
                    heading: { type: 'text', label: 'Heading', default: 'Build a stronger MSME network' },
                    bullets: {
                        type: 'repeater',
                        label: 'Bullets',
                        itemSchema: { text: { type: 'text', label: 'Text' } }
                    },
                    smallLine: { type: 'text', label: 'Small Line', default: 'One clean connection can convert better than 50 random leads.' }
                },
                defaultProps: {}
            },
            {
                type: 'landing_cta',
                label: 'Landing CTA Block',
                category: 'landing',
                component: LandingCta,
                schema: {
                    heading: { type: 'text', label: 'Heading', default: 'Ready to request your free match?' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'Start the form now. We’ll verify your details and email your update within 3–7 business days.' },
                    ctaText: { type: 'text', label: 'Primary CTA Text', default: 'Start Free Match Form' },
                    ctaUrl: { type: 'text', label: 'Primary CTA URL', default: '/forms/sales' },
                    linkText: { type: 'text', label: 'Link Text', default: 'Explore Done-for-You Lead-to-Meet Service' },
                    linkUrl: { type: 'text', label: 'Link URL', default: '/services/lead-to-meet-system' },
                    supportText: { type: 'text', label: 'Support Text', default: 'WhatsApp ShivAstra' },
                    supportUrl: { type: 'text', label: 'Support URL' }
                },
                defaultProps: {}
            },
            {
                type: 'landing_faqs',
                label: 'Mini FAQs',
                category: 'landing',
                component: MiniFaqs,
                schema: {
                    faqs: {
                        type: 'repeater',
                        label: 'FAQs',
                        itemSchema: {
                            q: { type: 'text', label: 'Question' },
                            a: { type: 'text', label: 'Answer' }
                        }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'landing_footer_note',
                label: 'Footer Note',
                category: 'landing',
                component: LandingFooterNote,
                schema: {
                    text: { type: 'text', label: 'Text', default: 'By submitting the form, you agree to share your business requirement summary only for matching purposes.' }
                },
                defaultProps: {}
            },
            {
                type: 'landing_sticky_cta',
                label: 'Sticky Mobile CTA',
                category: 'landing',
                component: StickyMobileCta,
                schema: {
                    enabled: { type: 'boolean', label: 'Enabled', default: true },
                    primaryCtaText: { type: 'text', label: 'Primary CTA Text', default: 'Start Free Match Form' },
                    primaryCtaUrl: { type: 'text', label: 'Primary CTA URL', default: '/forms/sales' },
                    secondaryCtaText: { type: 'text', label: 'Secondary CTA Text', default: 'WhatsApp' },
                    secondaryCtaUrl: { type: 'text', label: 'Secondary CTA URL' }
                },
                defaultProps: { paddingY: 0 }
            },
            {
                type: 'sales_form_multi_step',
                label: 'Sales Form (Multi Step)',
                category: 'forms',
                component: SalesFormMultiStep,
                schema: {
                    sidebarTitle: { type: 'text', label: 'Sidebar Title', default: 'ShivAstra' },
                    sidebarSubtitle: { type: 'text', label: 'Sidebar Subtitle', default: 'Sales Matching System' },
                    footerText: { type: 'text', label: 'Footer Text', default: '© 2026–27 ShivAstra' }
                },
                defaultProps: {
                    sidebarTitle: 'ShivAstra',
                    sidebarSubtitle: 'Sales Matching System',
                    footerText: '© 2026–27 ShivAstra'
                }
            }
        ];

        const workDefs: SectionDefinition[] = [
            {
                type: 'lib_hero_casestudies',
                label: 'Hero (Case Studies)',
                category: 'work',
                component: HeroCaseStudies,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Real Execution. Real Systems. Real Outcomes.' },
                    subtitle: { type: 'text', label: 'Subtitle', default: 'Selected case studies showing how structured systems outperform random acts of marketing.' },
                    badgeText: { type: 'text', label: 'Badge Text', default: 'Real Execution. Real Systems.' },
                    ctaPrimaryLabel: { type: 'text', label: 'CTA 1' },
                    primaryCtaUrl: { type: 'text', label: 'CTA 1 Link' },
                    ctaSecondaryLabel: { type: 'text', label: 'CTA 2' },
                    secondaryCtaUrl: { type: 'text', label: 'CTA 2 Link' },
                    ctaSecondaryLink: { type: 'text', label: 'CTA 2 Link (Legacy/WA)', default: '' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_case_studies_filter',
                label: 'Filter Bar (Case Studies)',
                category: 'work',
                component: CaseStudiesFilter,
                schema: {
                    items: {
                        type: 'repeater',
                        label: 'Filter Items',
                        itemSchema: { itemTitle: { type: 'text', label: 'Label' } }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_case_studies_grid',
                label: 'Grid (Case Studies)',
                category: 'work',
                component: LibCaseStudiesGrid,
                schema: {
                    title: { type: 'text', label: 'Title', default: 'Our Work' },
                    items: {
                        type: 'repeater',
                        label: 'Case Studies',
                        itemSchema: {
                            label: { type: 'text', label: 'Label (e.g. SaaS)' },
                            title: { type: 'text', label: 'Client Name' },
                            subtitle: { type: 'text', label: 'Outcome/Subtitle' },
                            image: { type: 'image', label: 'Thumbnail' },
                            ctaText: { type: 'text', label: 'CTA Text' },
                            ctaUrl: { type: 'text', label: 'CTA URL' }
                        }
                    }
                },
                defaultProps: {}
            },
            {
                type: 'lib_case_study_featured',
                label: 'Featured / Deep Dive',
                category: 'work',
                component: FeaturedCaseStudy,
                schema: {
                    title: { type: 'text', label: 'Headline', default: 'Deep Dive: Scaling without Burnout' },
                    clientName: { type: 'text', label: 'Client Name' },
                    clientNiche: { type: 'text', label: 'Niche' },
                    deliverables: {
                        type: 'repeater',
                        label: 'Deliverables',
                        itemSchema: { text: { type: 'text', label: 'Item' } }
                    },
                    workflowHighlights: {
                        type: 'repeater',
                        label: 'Workflow Highlights',
                        itemSchema: { text: { type: 'text', label: 'Item' } }
                    },
                    ctaLabel: { type: 'text', label: 'CTA Label' },
                    ctaUrl: { type: 'text', label: 'CTA URL' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_how_to_read',
                label: 'How To Read (User Guide)',
                category: 'work',
                component: HowToReadCaseStudies,
                schema: {
                    label: { type: 'text', label: 'Label', default: 'User Guide' },
                    headline: { type: 'text', label: 'Headline', default: 'How to read these case studies' },
                    point1: { type: 'text', label: 'Point 1' },
                    point2: { type: 'text', label: 'Point 2' }
                },
                defaultProps: {}
            },
            {
                type: 'lib_system_bridge',
                label: 'System Bridge (Selection)',
                category: 'work',
                component: SystemBridge,
                schema: {
                    headline: { type: 'text', label: 'Headline', default: 'Build your own execution engine.' },
                    subheadline: { type: 'text', label: 'Subheadline', default: 'Choose the system that matches your current bottleneck.' }
                },
                defaultProps: {}
            }
        ];

        [...defaultDefs, ...restoredHomeDefs, ...landingDefs, ...workDefs].forEach(def => this.register(def));

        // Legacy alias for home page compatibility
        this.register({
            type: 'trust',
            label: 'Trust Engineering (Legacy)',
            category: 'home',
            component: TrustEngineeringSection,
            schema: {
                title: { type: 'text', label: 'Title' },
                subtitle: { type: 'text', label: 'Subtitle' },
                badgeText: { type: 'text', label: 'Badge Text' },
                kycTitle: { type: 'text', label: 'KYC Title' },
                kycDescription: { type: 'text', label: 'KYC Description' },
                protocolsTitle: { type: 'text', label: 'Protocols Title' },
                items: {
                    type: 'repeater',
                    label: 'Safety Protocols',
                    itemSchema: { itemTitle: { type: 'text', label: 'Protocol' } }
                }
            },
            defaultProps: {}
        });
    }


}

export const SectionRegistry = new Registry();
