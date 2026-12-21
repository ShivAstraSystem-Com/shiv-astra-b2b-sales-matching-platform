import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const templates = [
    {
        type: "hero_section",
        name: "Hero Section",
        category: "hero",
        defaultProps: {
            badgeText: "AI Automation Agency",
            headlinePart1: "Automate your",
            headlineHighlight: "Growth",
            headlinePart2: "Without the Grind.",
            subhead: "We build custom AI systems that handle your leads, content, and operations 24/7. No monthly retainers, just results.",
            ctaPrimaryText: "Get Started",
            ctaSecondaryText: "Watch Demo",
            ctaPrimaryLink: "#",
            ctaSecondaryLink: "#"
        },
        thumbnail: "/thumbnails/hero.png"
    },
    {
        type: "lead_problem_section",
        name: "Lead Problem Section",
        category: "problem",
        defaultProps: {
            heading: "Content & Ads — But No Meetings?",
            subheading: "You’re not alone. For most B2B finance advisors, the issue isn’t effort— it’s the missing system that converts attention into booked calendar meetings.",
            painPointsTitle: "What you’ve already tried",
            painPoints: [
                "Content strategy + regular posting (views, but no conversions)",
                "Paid ads / lead forms (inquiries, but low quality)",
                "Boosted posts + “DM for details” (no follow-through)",
                "Random outreach when time allows (inconsistent pipeline)"
            ],
            diagnosisTitle: "Why it doesn’t work",
            diagnosisPoints: [
                "Targeting is too broad (wrong decision-maker)",
                "No follow-up ladder (prospects go cold)",
                "No qualification flow (time wasted on non-buyers)",
                "No booking-first mechanism (interest doesn’t become a meeting)"
            ],
            ctaPrimaryText: "Book a Lead Strategy Call",
            ctaSecondaryText: "See How It Works"
        },
        thumbnail: "/thumbnails/problem.png"
    },
    {
        type: "process_section",
        name: "Process Section",
        category: "process",
        defaultProps: {
            heading: "The ShivAstra Protocol",
            subheading: "Simple, transparent, and effective."
        },
        thumbnail: "/thumbnails/process.png"
    },
    {
        type: "leads_engine_section",
        name: "Leads Engine Section",
        category: "leads",
        defaultProps: {
            heading: "Har month 3–4 qualified leads ka target — system se.",
            subheading: "Hum aapke niche ke hisaab se ek workflow banate hain jo data pick → target → follow-up → conversation start karta hai, aur final hot leads aapko share karta hai.",
            bulletPoints: [
                "Niche-based lead list + targeting",
                "AI follow-up + conversation start",
                "Client ko only qualified leads handover"
            ],
            ctaPrimaryText: "Book a Lead Strategy Call",
            ctaSecondaryText: "See How It Works",
            disclaimer: "We follow consent/opt-out rules and use business-safe outreach only.",
            steps: [
                { title: "Data + Target List", icon: "Database" },
                { title: "Outreach + Follow-up", icon: "Share2" },
                { title: "AI Conversation + Qualification", icon: "Bot" },
                { title: "Hot Lead Handover", icon: "Zap" }
            ],
            targetText: "Target: 3–4 leads/month",
            targetSubtext: "(results depend on offer + niche + response rate)"
        },
        thumbnail: "/thumbnails/engine.png"
    },
    {
        type: "pricing_section",
        name: "Pricing Section",
        category: "pricing",
        defaultProps: {
            heading: "Twin Digital Content Engine",
            subheading: "Choose the power level that fits your growth.",
            plans: [
                {
                    name: "Startup",
                    desc: "Starter content engine for consistent posting.",
                    feat: ["12 Shorts + 1 Long", "Edited + captions + scheduling", "Support in 24 hrs"],
                    id: "pricing-1"
                },
                {
                    name: "Growth",
                    desc: "More content + smarter niche targeting + basic handling.",
                    feat: ["20 Shorts + 2 Long", "Posting + basic social handling", "Support in 12 hrs"],
                    highlight: true,
                    tag: "Most Popular",
                    id: "pricing-2"
                },
                {
                    name: "Pro",
                    desc: "Complete content machine with full handling & priority support.",
                    feat: ["30 Shorts + 4 Long", "Full publishing + handling", "Support in 4 hrs"],
                    id: "pricing-3"
                }
            ]
        },
        thumbnail: "/thumbnails/pricing.png"
    },
    {
        type: "review_marquee",
        name: "Review Marquee",
        category: "reviews",
        defaultProps: {
            heading: "What Founders Say",
            rating: "4.9",
            showGoogleLink: true,
            // Reviews are handled by component defaults or fetch, but we can preset some if needed.
            // Leaving generic for now as the component has defaults.
        },
        thumbnail: "/thumbnails/reviews.png"
    },
    {
        type: "savings_calculator_section",
        name: "Savings Calculator Section",
        category: "calculator",
        defaultProps: {
            heading: "Time & Cost Saving Calculator",
            subheading: "See exactly how much manual work is costing you and what you could save.",
            roiLabel: "ROI Calculator",
            manualCostTitle: "Current Manual Cost",
            resultTitle: "Potential Savings",
            efficiencyLabel: "68% Efficiency Boost"
        },
        thumbnail: "/thumbnails/calculator.png"
    },
    {
        type: "time_breakdown_section",
        name: "Time Breakdown Section",
        category: "time",
        defaultProps: {
            problemTag: "The Problem",
            headingPrefix: "Your business spends",
            headingHighlight: "40+ HOURS",
            headingSuffix: "/ week",
            subheading: "on content work — planning, editing, posting, and endless follow-ups.",
            ctaText: "Calculate My Savings",
            breakdownCards: [
                { title: "Ideas + Research", hours: "8–10 hrs", color: "border-l-4 border-blue-400" },
                { title: "Script + Captions", hours: "6–8 hrs", color: "border-l-4 border-purple-400" },
                { title: "Editing + Revisions", hours: "12–15 hrs", color: "border-l-4 border-pink-400" },
                { title: "Posting + Scheduling", hours: "6–8 hrs", color: "border-l-4 border-orange-400" }
            ]
        },
        thumbnail: "/thumbnails/breakdown.png"
    }
];

async function main() {
    console.log(`Start seeding section templates...`);
    for (const t of templates) {
        // Upsert to avoid duplicates
        const template = await prisma.sectionTemplate.upsert({
            where: { type: t.type },
            update: {
                name: t.name,
                category: t.category,
                defaultProps: t.defaultProps,
                thumbnail: t.thumbnail
            },
            create: {
                type: t.type,
                name: t.name,
                category: t.category,
                defaultProps: t.defaultProps,
                thumbnail: t.thumbnail
            }
        });
        console.log(`Upserted template: ${template.name}`);
    }
    console.log(`Seeding finished.`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
