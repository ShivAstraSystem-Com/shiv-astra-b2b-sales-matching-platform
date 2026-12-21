
import { SectionRegistry } from "../registry";
import {
    HeroGeneric, HeroHome, QuickDiagnosis, FeaturesGrid, CoreEngines, ProcessSteps, TrustEngineering,
    TextTeaser, AgentTeaser, FaqModern, FinalCta, HeroServices, MinimalStrip,
    SetupFeeStrip, PricingTable, HeroPricing, HeroPayment, OrderSummary, PaymentQR,
    PaymentSteps, ProofUpload, ConfirmationStrip, RefundPolicy, HeroCaseStudies,
    CaseStudiesFilter, FeaturedCaseStudy, CaseStudiesGrid, ProofStrip, HeroAbout,
    MissionGrid, FounderSpotlight, TeamGrid, EngineDeepDive, SimpleHeader, PaymentOptions
} from "@/components/sections/lib";

// Lead-to-Meet Sections
import { LtmHero } from "@/components/sections/lead-to-meet/ltm_hero";
import { LtmFinalCta } from "@/components/sections/lead-to-meet/ltm_final_cta";
import { LtmDifferentiation } from "@/components/sections/lead-to-meet/ltm_differentiation";

// Existing Definitions (Examples)
import { contactFormDefinition } from "./contact-form";
import { blogGridDefinition } from "./blog-grid";

export function registerAllSections() {
    // 1. Register Full Schemas (Existing)
    SectionRegistry.register(blogGridDefinition)
    SectionRegistry.register(contactFormDefinition)

    // 2. Register Lib Components with Rich Defaults
    const register = (type: string, label: string, category: string, component: any, defaultProps: any = {}, schema: any = {}) => {
        SectionRegistry.register({
            type,
            label,
            category,
            component,
            schema: Object.keys(schema).length > 0 ? schema : {}, // Use provided schema or empty
            defaultProps: {
                paddingY: 16,
                ...defaultProps
            }
        });
    };


    // --- HOME SECTIONS ---

    // 1. Home Hero (Specific Visuals)
    register('hero', 'Home Hero', 'hero', HeroHome, {
        badgeText: "CONSENT-FIRST • APPROVAL-GATED • SYSTEMS",
        title: "Structured systems for consistent output and booked meetings.",
        subtitle: "Already creating content? Great. We build the pipeline behind it—approvals, handoffs, follow-up, and clarity—so execution stays calm and reliable.",
        ctaPrimaryLabel: "Contact", ctaSecondaryLabel: "WhatsApp",
        primaryCtaUrl: "", secondaryCtaUrl: "",
        videoUrl: "",
        footerNote: "Consent-first AI • Daily approvals • KYC + signed consent for AI twin"
    }, {
        badgeText: { type: 'text', label: 'Badge Text' },
        title: { type: 'text', label: 'Headline' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
        primaryCtaUrl: { type: 'text', label: 'CTA 1 URL (Optional)' },
        ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
        secondaryCtaUrl: { type: 'text', label: 'CTA 2 URL (Optional)' },
        videoUrl: { type: 'text', label: 'Video URL (MP4/WebM)' },
        footerNote: { type: 'text', label: 'Footer Note' }
    });

    // 2. Generic Hero (Library)
    register('lib_hero_generic', 'Hero Generic', 'hero', HeroGeneric, {
        badgeText: "CONSENT-FIRST • APPROVAL-GATED • SYSTEMS",
        title: "Structured systems for consistent output and booked meetings.",
        subtitle: "We replace chaotic marketing activity with two disciplined engines: Twin Content System for brand-safe video, and Lead-to-Meet System for qualified appointments.",
        ctaPrimaryLabel: "Contact", ctaSecondaryLabel: "WhatsApp",
        primaryCtaUrl: "", secondaryCtaUrl: "",
        videoUrl: "https://res.cloudinary.com/dgnb1m10h/video/upload/v1735391263/earth-spin_w7d8gq.webm",
        footerNote: "Trusted by 50+ founders for systemized growth."
    }, {
        badgeText: { type: 'text', label: 'Badge Text' },
        title: { type: 'text', label: 'Current Headline' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
        primaryCtaUrl: { type: 'text', label: 'CTA 1 URL (Optional)' },
        ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
        secondaryCtaUrl: { type: 'text', label: 'CTA 2 URL (Optional)' },
        videoUrl: { type: 'text', label: 'Video URL' },
        footerNote: { type: 'text', label: 'Footer Note' }
    });

    register('lib_quick_diagnosis', 'Quick Diagnosis', 'features', QuickDiagnosis, {
        title: "Which problem are you solving?",
        leftTitle: "Need consistent, brand-safe content without manual chaos?",
        rightTitle: "Need qualified meetings without spamming?"
    });
    // Alias for builder
    register('diagnosis', 'Quick Diagnosis', 'features', QuickDiagnosis, {
        title: "Which problem are you solving?",
        leftTitle: "Need consistent, brand-safe content without manual chaos?",
        rightTitle: "Need qualified meetings without spamming?"
    });

    // Register FeaturesGrid with explicit schema for images
    register('lib_features_grid', 'Features Grid', 'features', FeaturesGrid, {
        title: "What you get",
        subtitle: "No hourly billing. No random acts of marketing. Just installed systems.",
        items: [
            { itemTitle: "Structure", itemSubtitle: "Workflows, not just tasks." },
            { itemTitle: "Consistency", itemSubtitle: "Outputs delivered on schedule." },
            { itemTitle: "Clarity", itemSubtitle: "Transparent reporting & logs." }
        ]
    }, {
        title: { type: 'text', label: 'Title' },
        subtitle: { type: 'text', label: 'Subtitle' },
        items: {
            type: 'repeater',
            label: 'Features',
            itemSchema: {
                itemTitle: { type: 'text', label: 'Title' },
                itemSubtitle: { type: 'text', label: 'Subtitle' },
                itemImage: { type: 'image', label: 'Icon/Image', default: '' } // Added image field
            }
        }
    });
    // Alias with same schema
    register('features_grid', 'Features Grid', 'features', FeaturesGrid, {}, {
        title: { type: 'text', label: 'Title' },
        subtitle: { type: 'text', label: 'Subtitle' },
        items: {
            type: 'repeater',
            label: 'Features',
            itemSchema: {
                itemTitle: { type: 'text', label: 'Title' },
                itemSubtitle: { type: 'text', label: 'Subtitle' },
                itemImage: { type: 'image', label: 'Icon/Image', default: '' }
            }
        }
    });

    register('lib_core_engines', 'Core Engines', 'features', CoreEngines, {
        footerNote: "Both engines run on our ShivAstra Operating System for maximum reliability.",
        items: [
            { itemTitle: "Twin Content System", itemItems: ["AI Twin Creation (Voice/Face)", "Scripting & topics", "Editing & Packaging", "Daily Approval Gate"] },
            { itemTitle: "Lead-to-Meet System", itemItems: ["Lead Syllabus & list building", "Value-first outreach", "Follow-up workflows", "Handover to your calendar"] }
        ]
    });
    // Alias
    register('engines', 'Core Engines', 'features', CoreEngines, {});

    register('lib_process_steps', 'Process Steps', 'features', ProcessSteps, {
        title: "Built for execution speed",
        items: [
            { itemValue: 1, itemTitle: "Scope", itemSubtitle: "Define niche & offer." },
            { itemValue: 2, itemTitle: "Setup", itemSubtitle: "Install workflows." },
            { itemValue: 3, itemTitle: "Launch", itemSubtitle: "Live within 7 days." },
            { itemValue: 4, itemTitle: "Scale", itemSubtitle: "Optimize based on data." }
        ]
    });
    // Alias
    register('process', 'Process Steps', 'features', ProcessSteps, {});

    register('lib_trust_engineering', 'Trust Engineering', 'features', TrustEngineering, {
        title: "Trust Engineering",
        subtitle: "We prioritize safety and consent in every AI workflow.",
        items: [
            { itemTitle: "Written Consent for AI Twins" },
            { itemTitle: "Strict Approval Gates (Nothing posts without you)" },
            { itemTitle: "Data Privacy & 30-day retention" },
            { itemTitle: "No cross-client training" }
        ]
    });
    // Alias
    register('trust', 'Trust Engineering', 'features', TrustEngineering, {});

    register('lib_text_teaser', 'Text Teaser', 'content', TextTeaser, {
        title: "Simple, flat-fee pricing.",
        subtitle: "No hidden costs. Pause or cancel with notice.",
        ctaPrimaryLabel: "View Pricing",
        primaryCtaUrl: "/pricing"
    }, {
        title: { type: 'text', label: 'Headline' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'Button Label' },
        primaryCtaUrl: { type: 'text', label: 'Button URL' }
    });
    // Alias
    register('text_teaser', 'Text Teaser', 'content', TextTeaser, {});

    register('lib_agent_teaser', 'Agent Teaser', 'content', AgentTeaser, {
        title: "Have questions? Ask our Agent.",
        items: [
            { itemTitle: "What is the Setup Fee?" },
            { itemTitle: "Do you offer refunds?" },
            { itemTitle: "How does the approval gate work?" }
        ]
    });
    // Alias
    register('agent', 'Agent Teaser', 'content', AgentTeaser, {});

    register('lib_simple_header', 'Simple Header (Agent Style)', 'content', SimpleHeader, {
        title: "Section Title",
        subtitle: "Subtitle goes here."
    });
    // Alias
    register('simple_header', 'Simple Header (Agent Style)', 'content', SimpleHeader, {});

    register('lib_faq_modern', 'FAQ Modern', 'content', FaqModern, {
        title: "Common Questions",
        items: [
            { itemTitle: "Is this an agency?", itemSubtitle: "We are a systems integrator. We install workflows and manage them, rather than just 'doing marketing'." },
            { itemTitle: "How fast can we start?", itemSubtitle: "Typically onboarding takes 3-5 days." },
            { itemTitle: "Do I need to be on camera?", itemSubtitle: "For Twin Engine, yes initially to train the twin. Then minimal." }
        ]
    });
    // Alias
    register('faq', 'FAQ Modern', 'content', FaqModern, {});

    register('lib_cta_final', 'Final CTA', 'cta', FinalCta, {
        title: "Ready to systemize?",
        subtitle: "Stop guessing. Start executing.",
        ctaPrimaryLabel: "Contact", ctaSecondaryLabel: "WhatsApp",
        primaryCtaUrl: "", secondaryCtaUrl: ""
    }, {
        title: { type: 'text', label: 'Headline' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
        primaryCtaUrl: { type: 'text', label: 'CTA 1 URL (Optional)' },
        ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
        secondaryCtaUrl: { type: 'text', label: 'CTA 2 URL (Optional)' }
    });
    // Alias
    register('final_cta', 'Final CTA', 'cta', FinalCta, {});

    // --- SERVICES SECTIONS ---
    register('lib_hero_services', 'Hero Services', 'hero', HeroServices, {
        badgeText: "STRUCTURED • SCALABLE • ENGINES",
        title: "Two engines. One outcome.<br/>Consistent Growth.",
        subtitle: "We don't offer a menu of 100 random services. We install two specific engines designed to solve the two biggest problems: getting attention (Content) and getting meetings (Sales).",
        ctaPrimaryLabel: "View Pricing",
        primaryCtaUrl: "/pricing",
        ctaSecondaryLabel: "WhatsApp",
        secondaryCtaUrl: "",
        footerNote: "Modular installation. Meaning you can start with one and add the other."
    }, {
        badgeText: { type: 'text', label: 'Badge Text' },
        title: { type: 'text', label: 'Headline' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
        primaryCtaUrl: { type: 'text', label: 'CTA 1 URL' },
        ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
        secondaryCtaUrl: { type: 'text', label: 'CTA 2 URL' },
        footerNote: { type: 'text', label: 'Footer Note' }
    });
    // Alias
    register('services_hero', 'Hero Services', 'hero', HeroServices, {});

    register('lib_engine_deep_dive', 'Engine Deep Dive', 'features', EngineDeepDive, {
        title: "Twin Content System",
        subtitle: "A complete pipeline to clone your presence and publish high-quality video content at scale.",
        items: [
            { itemTitle: "Input", itemIcon: "users", itemItems: ["60-min initial capture session", "Brand voice calibration"] },
            { itemTitle: "System", itemIcon: "check", itemItems: ["Topic research & scripting", "AI Video Generation"] },
            { itemTitle: "Deliverables", itemItems: ["12-30 Shorts / month", "4 Long-form videos / month"] },
            { itemTitle: "Safeguards", itemItems: ["Daily WhatsApp Approval Gate", "Strict brand guidelines"] }
        ]
    });
    // Alias
    register('deep_engine', 'Engine Deep Dive', 'features', EngineDeepDive, {});

    register('lib_minimal_strip', 'Minimal Strip', 'content', MinimalStrip, {
        title: "Need something smaller?",
        subtitle: "We can do a 'Posting Only' or 'Editing Only' custom plan if you already have the content.",
        ctaPrimaryLabel: "Contact Us",
        primaryCtaUrl: ""
    }, {
        title: { type: 'text', label: 'Headline' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'Button Label' },
        primaryCtaUrl: { type: 'text', label: 'Button URL (Optional)' }
    });
    // Alias
    register('minimal_strip', 'Minimal Strip', 'content', MinimalStrip, {});

    // --- PRICING SECTIONS ---
    register('lib_hero_pricing', 'Hero Pricing', 'hero', HeroPricing, {
        badgeText: "TRANSPARENT PRICING • TWIN CONTENT SYSTEM",
        title: "Choose your content tier.",
        subtitle: "Clear deliverables. Approval-gated workflow. Brand-safe output—without manual chaos.",
        ctaPrimaryLabel: "Contact", ctaSecondaryLabel: "WhatsApp",
        primaryCtaUrl: "", secondaryCtaUrl: ""
    }, {
        badgeText: { type: 'text', label: 'Badge Text' },
        title: { type: 'text', label: 'Headline' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
        primaryCtaUrl: { type: 'text', label: 'CTA 1 URL (Optional)' },
        ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
        secondaryCtaUrl: { type: 'text', label: 'CTA 2 URL (Optional)' }
    });
    // Alias
    register('pricing_hero', 'Hero Pricing', 'hero', HeroPricing, {});

    register('lib_setup_fee_strip', 'Setup Fee Strip', 'pricing', SetupFeeStrip, {
        title: "One-time setup (₹5,000 – ₹20,000)",
        items: [
            { itemTitle: "Content pipeline setup (workflow + approvals)" },
            { itemTitle: "Brand alignment (tone, topics)" },
            { itemTitle: "Posting-ready system structure" }
        ]
    });
    // Alias
    register('setup_fee', 'Setup Fee Strip', 'pricing', SetupFeeStrip, {});

    register('lib_pricing_table', 'Pricing Table', 'pricing', PricingTable, {
        footerNote: "Choose a plan → you’ll get the payment QR page.",
        items: [
            {
                itemTitle: "Starter", itemValue: "₹12k/mo", itemLink: "Choose Starter",
                itemItems: ["**Monthly Output**", "12 Shorts/mo", "1 Long video/mo", "Basic Topic Direction"]
            },
            {
                itemTitle: "Growth", itemValue: "₹20k/mo", itemLink: "Choose Growth",
                itemItems: ["**Monthly Output**", "20 Shorts/mo", "2 Long videos/mo", "Better Topic Direction"]
            },
            {
                itemTitle: "Scale", itemValue: "Talk to us", itemLink: "Talk to us",
                itemItems: ["**Monthly Output**", "30 Shorts/mo", "4 Long videos/mo", "Priority Topic Direction"]
            }
        ]
    });
    // Alias
    register('pricing_table', 'Pricing Table', 'pricing', PricingTable, {});

    // --- PAYMENT SECTIONS ---
    register('lib_hero_payment', 'Hero Payment', 'hero', HeroPayment, {
        title: "Thank you for choosing your Plan",
        subtitle: "Complete payment and share proof to activate your service.",
        footerNote: "Activation typically happens after payment proof is received."
    });
    // Alias
    register('payment_hero', 'Hero Payment', 'hero', HeroPayment, {});

    register('lib_order_summary', 'Order Summary', 'payment', OrderSummary, {
        items: [
            {
                itemTitle: "Starter",
                itemItems: ["Plan: Starter", "Monthly: ₹12,000 / month", "Setup (one-time): ₹5,000", "Payable now: ₹17,000"]
            }
        ]
    });
    // Alias
    register('order_summary', 'Order Summary', 'payment', OrderSummary, {});

    register('lib_payment_qr', 'Payment QR', 'payment', PaymentQR, {
        title: "Scan to Pay",
        subtitle: "Use any UPI app to scan the QR code.",
        items: [{ itemTitle: "shivastra@upi" }]
    });
    // Alias
    register('payment_qr', 'Payment QR', 'payment', PaymentQR, {});

    register('lib_payment_options', 'Payment Options Blocks', 'payment', PaymentOptions, {
        title: "Payment Options",
        subtitle: "Choose your preferred method to complete the transaction."
    });
    // Alias
    register('payment_options', 'Payment Options Blocks', 'payment', PaymentOptions, {});

    register('lib_payment_steps', 'Payment Steps', 'payment', PaymentSteps, {
        items: [
            { itemTitle: "Step 1", itemSubtitle: "Scan and complete the payment" },
            { itemTitle: "Step 2", itemSubtitle: "Take a screenshot of payment confirmation" },
            { itemTitle: "Step 3", itemSubtitle: "Share screenshot to activate service" }
        ]
    });
    // Alias
    register('payment_steps', 'Payment Steps', 'payment', PaymentSteps, {});

    register('lib_proof_upload', 'Proof Upload', 'payment', ProofUpload, {
        title: "Upload Payment Proof (Optional)"
    });
    // Alias
    register('proof_upload', 'Proof Upload', 'payment', ProofUpload, {});

    register('lib_confirmation_strip', 'Confirmation Strip', 'payment', ConfirmationStrip, {
        title: "What happens next?",
        subtitle: "After confirmation, you will receive onboarding steps on WhatsApp/email."
    });
    // Alias
    register('confirmation_strip', 'Confirmation Strip', 'payment', ConfirmationStrip, {});

    register('lib_refund_policy', 'Refund Policy', 'payment', RefundPolicy, {
        title: "Refund Policy",
        subtitle: "Payments are non-refundable once work has started or delivery has been initiated."
    });
    // Alias
    register('refund_policy', 'Refund Policy', 'payment', RefundPolicy, {});

    // --- CASE STUDIES SECTIONS ---
    register('lib_hero_casestudies', 'Hero Case Studies', 'hero', HeroCaseStudies, {
        badgeText: "CASE STUDIES • CONTENT SYSTEM",
        title: "See the work. Understand the system.",
        subtitle: "We’re building a library of real outputs.",
        ctaPrimaryLabel: "Contact", ctaSecondaryLabel: "WhatsApp",
        primaryCtaUrl: "", secondaryCtaUrl: ""
    }, {
        badgeText: { type: 'text', label: 'Badge Text' },
        title: { type: 'text', label: 'Headline' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
        primaryCtaUrl: { type: 'text', label: 'CTA 1 URL (Optional)' },
        ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
        secondaryCtaUrl: { type: 'text', label: 'CTA 2 URL (Optional)' }
    });
    // Alias
    register('case_studies_hero', 'Hero Case Studies', 'hero', HeroCaseStudies, {});

    register('lib_case_studies_filter', 'Case Studies Filter', 'features', CaseStudiesFilter, {
        items: [{ itemTitle: "All Niches" }, { itemTitle: "Finance" }, { itemTitle: "Coaching" }]
    });
    // Alias
    register('case_studies_filters', 'Case Studies Filter', 'features', CaseStudiesFilter, {});

    register('lib_case_study_featured', 'Featured Case Study', 'features', FeaturedCaseStudy, {
        title: "Featured Case Study",
        // Default Props matching the schema structure
        clientName: "Finance Creator",
        clientNiche: "Personal Finance Niche",
        videoPreviewUrl: "/placeholders/video-placeholder.png",
        clientAvatar: "/placeholders/avatar-placeholder.png",
        socialWebsite: "",
        socialYoutube: "https://youtube.com",
        socialInsta: "https://instagram.com",
        socialLinkedin: "https://linkedin.com",
        deliverables: [{ text: "End-to-end content pipeline" }, { text: "Daily approval gate" }],
        workflowHighlights: [{ text: "Daily approval gate (brand-safe)" }, { text: "Structured execution, no chaos" }],
        ctaLabel: "Want this setup?",
        ctaUrl: "https://wa.me/910000000000",
        showWhatsappIcon: true
    }, {
        title: { type: 'text', label: 'Section Title' },
        videoPreviewUrl: { type: 'image', label: 'Video Preview Image (1920x1080)', default: '/placeholders/video-placeholder.png' },
        videoEmbedUrl: { type: 'text', label: 'Video Embed URL (YouTube/Vimeo)' },
        clientName: { type: 'text', label: 'Client Name' },
        clientNiche: { type: 'text', label: 'Client Niche' },
        clientAvatar: { type: 'image', label: 'Client Avatar (512x512)', default: '/placeholders/avatar-placeholder.png' },
        socialWebsite: { type: 'text', label: 'Website URL' },
        socialYoutube: { type: 'text', label: 'YouTube URL' },
        socialInsta: { type: 'text', label: 'Instagram URL' },
        socialLinkedin: { type: 'text', label: 'LinkedIn URL' },
        deliverables: {
            type: 'repeater',
            label: 'Deliverables List',
            itemSchema: { text: { type: 'text', label: 'Point' } }
        },
        workflowHighlights: {
            type: 'repeater',
            label: 'Workflow Highlights',
            itemSchema: { text: { type: 'text', label: 'Highlight' } }
        },
        ctaLabel: { type: 'text', label: 'CTA Label', default: 'Want this setup?' },
        ctaUrl: { type: 'text', label: 'CTA URL', default: 'https://wa.me/910000000000' },
        showWhatsappIcon: { type: 'boolean', label: 'Show WhatsApp Icon', default: true }
    });
    // Alias
    register('featured_case_study', 'Featured Case Study', 'features', FeaturedCaseStudy, {});

    register('lib_case_studies_grid', 'Case Studies Grid', 'features', CaseStudiesGrid, {
        headline: 'Our Work',
        subheadline: 'Real results.',
        items: [
            { itemTitle: "Shorts Pipeline", itemSubtitle: "Finance Creator • Consistent short-form output.", ctaText: "View Case Study" },
            { itemTitle: "Content System", itemSubtitle: "Coach Brand • Topics, scripts, thumbnails.", ctaText: "View Case Study" },
            { itemTitle: "Long + Shorts", itemSubtitle: "Teacher • Repurposing long video into clips.", ctaText: "View Case Study" }
        ]
    }, {
        headline: { type: 'text', label: 'Headline', default: 'Our Work' },
        subheadline: { type: 'text', label: 'Subheadline', default: 'Real results.' },
        items: { // Renamed from 'studies' to 'items' to match Component Props
            type: 'repeater',
            label: 'Case Studies',
            itemSchema: {
                client: { type: 'text', label: 'Client Name' },
                sector: { type: 'text', label: 'Sector' },
                itemTitle: { type: 'text', label: 'Study Title' }, // Renamed to match component usage
                itemSubtitle: { type: 'text', label: 'Subtitle/Description' }, // Added missing field
                itemImage: { type: 'image', label: 'Thumbnail (1280x720)', default: '/placeholders/case-study-placeholder.png' },
                ctaText: { type: 'text', label: 'Button Label', default: 'View Case Study' },
                ctaUrl: { type: 'text', label: 'Button URL', default: '/case-studies' },
                metric1Label: { type: 'text', label: 'Metric 1 Label' },
                metric1Value: { type: 'text', label: 'Metric 1 Value' },
                metric2Label: { type: 'text', label: 'Metric 2 Label' },
                metric2Value: { type: 'text', label: 'Metric 2 Value' }
            }
        }
    });
    // Alias
    // Alias removed (defined in registry.ts as case_study_grid)
    // register('case_studies_grid', 'Case Studies Grid', 'features', CaseStudiesGrid, {});

    register('lib_proof_strip', 'Proof Strip', 'features', ProofStrip, {
        title: "More approved case studies are being added.",
        subtitle: "We only publish proofs with proper consent and verified links."
    });
    // Alias
    register('proof_strip', 'Proof Strip', 'features', ProofStrip, {});

    // --- ABOUT SECTIONS ---
    register('lib_hero_about', 'Hero About', 'hero', HeroAbout, {
        badgeText: "ABOUT • TRUST-FIRST • SYSTEMS",
        title: "Built for disciplined execution.",
        subtitle: "ShivAstra System helps founders and teams turn messy execution into structured pipelines.",
        ctaPrimaryLabel: "Contact", ctaSecondaryLabel: "WhatsApp",
        primaryCtaUrl: "", secondaryCtaUrl: ""
    }, {
        badgeText: { type: 'text', label: 'Badge text' },
        title: { type: 'text', label: 'Headline' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
        primaryCtaUrl: { type: 'text', label: 'CTA 1 URL (Optional)' },
        ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
        secondaryCtaUrl: { type: 'text', label: 'CTA 2 URL (Optional)' }
    });
    // Alias
    // Alias removed (defined in registry.ts)
    // register('about_hero', 'Hero About', 'hero', HeroAbout, {});

    register('lib_mission_grid', 'Mission Grid', 'features', MissionGrid, {
        title: "Our mission",
        subtitle: "We build systems that make execution predictable—without noise, hype, or manual chaos.",
        items: [{ itemTitle: "Structure first", itemSubtitle: "Workflows that hold under pressure" }, { itemTitle: "Trust first", itemSubtitle: "Consent, clarity, and safeguards" }, { itemTitle: "Evidence first", itemSubtitle: "Reviews, logs, and continuous improvement" }]
    });
    // Alias
    // Alias removed (defined in registry.ts)
    // register('mission', 'Mission Grid', 'features', MissionGrid, {});

    register('lib_founder_spotlight', 'Founder Spotlight', 'features', FounderSpotlight, {
        title: "Founder",
        items: [{ itemTitle: "Ashish", itemSubtitle: "Ashish leads ShivAstra System with a focus on disciplined systems.", itemItems: ["Keep it structured", "Make outcomes clear", "Protect trust"] }]
    }, {
        title: { type: 'text', label: 'Title' },
        items: {
            type: 'repeater',
            label: 'Founder Profile',
            itemSchema: {
                itemTitle: { type: 'text', label: 'Name' },
                itemImage: { type: 'image', label: 'Founder Photo', default: '/placeholders/founder-placeholder.png' },
                itemSubtitle: { type: 'text', label: 'Bio' },
                itemItems: { type: 'repeater', label: 'Points', itemSchema: { text: { type: 'text' } } }
            }
        }
    });
    // Alias
    // Alias removed (defined in registry.ts)
    // register('founder', 'Founder Spotlight', 'features', FounderSpotlight, {});

    register('lib_team_grid', 'Team Grid', 'features', TeamGrid, {
        title: "Team",
        items: [
            { itemTitle: "Lav", itemMeta: "Operations & Delivery", itemSubtitle: "Keeps execution clean." },
            { itemTitle: "Ankit", itemMeta: "Development & Systems", itemSubtitle: "Builds structured implementations." },
            { itemTitle: "Vipin", itemMeta: "Strategy & Quality", itemSubtitle: "Ensures clarity and tone." }
        ]
    }, {
        title: { type: 'text', label: 'Title' },
        items: {
            type: 'repeater',
            label: 'Team Members',
            itemSchema: {
                itemTitle: { type: 'text', label: 'Name' },
                itemImage: { type: 'image', label: 'Profile Photo', default: '/placeholders/team-placeholder.png' },
                itemMeta: { type: 'text', label: 'Role' },
                itemSubtitle: { type: 'text', label: 'Description' }
            }
        }
    });
    // Alias
    // Alias removed (defined in registry.ts)
    // register('team', 'Team Grid', 'features', TeamGrid, {});

    // --- LEAD-TO-MEET SECTIONS ---

    register('ltm_hero', 'LTM Hero', 'hero', LtmHero, {
        title: "Conversations.\nNot just leads.",
        subtitle: "Stop chasing ghost leads. Build a system that turns market demand into actual sales conversations.",
        clarityLine: "",
        ctaPrimaryLabel: "Start your system",
        ctaPrimaryLink: "#contact",
        ctaSecondaryLabel: "See the map",
        ctaSecondaryLink: "#",
        bgVisual: ""
    }, {
        title: { type: 'text', label: 'Title' },
        subtitle: { type: 'text', label: 'Subtitle' },
        clarityLine: { type: 'text', label: 'Clarity Line (Optional)' },
        ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
        ctaPrimaryLink: { type: 'text', label: 'CTA 1 URL' },
        ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
        ctaSecondaryLink: { type: 'text', label: 'CTA 2 URL' },
        bgVisual: { type: 'image', label: 'Background Visual (Optional - shows abstract pattern if empty)' }
    });

    register('ltm_differentiation', 'LTM Differentiation', 'features', LtmDifferentiation, {
        title: "Execution. Not just leads.",
        points: [
            { title: "We don't just scrape data", description: "We verify market fit first." },
            { title: "We don't just send emails", description: "We build approval gates." },
            { title: "We don't just guess", description: "We track every step." }
        ],
        supportingLine: "",
        visual: ""
    }, {
        title: { type: 'text', label: 'Title' },
        points: {
            type: 'repeater',
            label: 'Differentiators',
            itemSchema: {
                title: { type: 'text', label: 'Point Title' },
                description: { type: 'text', label: 'Description' }
            }
        },
        supportingLine: { type: 'text', label: 'Supporting Line (Optional)' },
        visual: { type: 'image', label: 'Visual (Optional - shows abstract pattern if empty)' }
    });

    register('ltm_final_cta', 'LTM Final CTA', 'cta', LtmFinalCta, {
        title: "Ready to fill your calendar?",
        subtitle: "Stop chasing leads. Start booking conversations.",
        ctaPrimaryLabel: "Start your system",
        ctaPrimaryLink: "#contact",
        ctaSecondaryLabel: "See pricing",
        ctaSecondaryLink: "#"
    }, {
        title: { type: 'text', label: 'Title' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ctaPrimaryLabel: { type: 'text', label: 'CTA 1 Label' },
        ctaPrimaryLink: { type: 'text', label: 'CTA 1 URL' },
        ctaSecondaryLabel: { type: 'text', label: 'CTA 2 Label' },
        ctaSecondaryLink: { type: 'text', label: 'CTA 2 URL' }
    });
}

// EXECUTE REGISTRATION IMMEDIATELY
registerAllSections();
