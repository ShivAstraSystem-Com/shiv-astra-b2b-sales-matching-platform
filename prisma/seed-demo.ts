import 'dotenv/config';
import bcrypt from 'bcrypt';
import { PrismaClient } from '../lib/generated/prisma-client';
import { assertDemoModeAllowed, assertSafeDemoDatabaseUrl } from '../lib/demo-mode';

// Safety gates MUST execute before any database write
assertDemoModeAllowed();
assertSafeDemoDatabaseUrl(process.env.DATABASE_URL);

const prisma = new PrismaClient();

const DEMO_ADMIN_EMAIL = 'admin.demo@example.test';
const DEMO_ADMIN_PASSWORD = 'DemoAdmin-Local-Only-2026!';
const DEMO_MASTER_EMAIL = 'master.demo@example.test';
const DEMO_MASTER_PASSWORD = 'DemoMaster-Local-Only-2026!';
const DEMO_TEAM_USERNAME = 'sales.demo';
const DEMO_TEAM_PASSWORD = 'DemoTeam-Local-Only-2026!';

async function seed() {
    console.log('[seed-demo] Starting idempotent synthetic demo seed...');

    const [adminHash, masterHash, teamHash] = await Promise.all([
        bcrypt.hash(DEMO_ADMIN_PASSWORD, 10),
        bcrypt.hash(DEMO_MASTER_PASSWORD, 10),
        bcrypt.hash(DEMO_TEAM_PASSWORD, 10),
    ]);

    // 1. Demo Admin & Demo Master Admin users (hashed passwords only)
    const demoAdmin = await prisma.user.upsert({
        where: { email: DEMO_ADMIN_EMAIL },
        update: {
            name: 'Demo Admin',
            role: 'ADMIN',
            passwordHash: adminHash,
            isActive: true,
        },
        create: {
            email: DEMO_ADMIN_EMAIL,
            name: 'Demo Admin',
            role: 'ADMIN',
            passwordHash: adminHash,
            isActive: true,
        },
    });

    const demoMaster = await prisma.user.upsert({
        where: { email: DEMO_MASTER_EMAIL },
        update: {
            name: 'Demo Master Admin',
            role: 'SUPER_ADMIN',
            passwordHash: masterHash,
            isActive: true,
        },
        create: {
            email: DEMO_MASTER_EMAIL,
            name: 'Demo Master Admin',
            role: 'SUPER_ADMIN',
            passwordHash: masterHash,
            isActive: true,
        },
    });

    // 2. Demo Team User + module permissions
    const demoTeam = await prisma.teamUser.upsert({
        where: { username: DEMO_TEAM_USERNAME },
        update: {
            name: 'Demo Sales Reviewer',
            passwordHash: teamHash,
            isActive: true,
            loginAttempts: 0,
            lockoutUntil: null,
        },
        create: {
            username: DEMO_TEAM_USERNAME,
            name: 'Demo Sales Reviewer',
            passwordHash: teamHash,
            isActive: true,
        },
    });

    const moduleKeys = ['sales_match', 'forms_manager', 'leads', 'email_logs'];
    for (const moduleKey of moduleKeys) {
        await prisma.teamPermission.upsert({
            where: {
                teamUserId_moduleKey: { teamUserId: demoTeam.id, moduleKey },
            },
            update: {},
            create: { teamUserId: demoTeam.id, moduleKey },
        });
    }

    // 3. Core Platform Settings (all external integrations disabled & sanitized)
    await prisma.globalSettings.upsert({
        where: { id: 'global' },
        update: {},
        create: {
            id: 'global',
            siteName: 'ShivAstra Demo',
            businessName: 'ShivAstra B2B Matching (Local Demo)',
            contactEmail: 'contact@example.test',
            contactPhone: '+91 0000000000',
            address: '123 Business Park, Demo City - 000000',
            socialLinks: [],
        },
    });

    await prisma.themeSettings.upsert({
        where: { id: 'theme' },
        update: {},
        create: {
            id: 'theme',
            defaultTheme: 'light',
        },
    });

    await prisma.headerSettings.upsert({
        where: { id: 'header' },
        update: {},
        create: {
            id: 'header',
            companyNamePart1: 'Shiv',
            companyNamePart2: 'Astra',
            companyNamePart3: ' Demo',
            ctaText: 'Submit Requirement',
            ctaLinkType: 'internal',
            ctaLinkValue: '/forms/sales',
            menuItems: [
                { label: 'Home', url: '/' },
                { label: 'B2B Form', url: '/forms/sales' },
                { label: 'Services', url: '/services' },
                { label: 'Blog', url: '/blog' },
                { label: 'About', url: '/about' },
                { label: 'Contact', url: '/contact' },
            ],
        },
    });

    await prisma.footerSettings.upsert({
        where: { id: 'footer' },
        update: {},
        create: {
            id: 'footer',
            companyNamePart1: 'Shiv',
            companyNamePart2: 'Astra',
            description: 'B2B Sales Matching & Demand-Supply Platform (Local Synthetic Demo Environment).',
            contactEmail: 'contact@example.test',
            contactPhone: '+91 0000000000',
            contactAddress: '123 Business Park, Demo City - 000000',
            copyrightText: 'ShivAstra Local Demo Environment — Synthetic Data Only',
            column2Heading: 'Platform',
            column2Pages: [
                { label: 'Home', url: '/' },
                { label: 'Submit Requirement', url: '/forms/sales' },
                { label: 'Services', url: '/services' },
            ],
            column3Heading: 'Resources',
            column3Pages: [
                { label: 'Blog', url: '/blog' },
                { label: 'About', url: '/about' },
                { label: 'Contact', url: '/contact' },
            ],
            column4Heading: 'Portals',
            column4Pages: [
                { label: 'Admin Login', url: '/admin/login' },
                { label: 'Team Login', url: '/team/login' },
            ],
        },
    });

    await prisma.seoSettings.upsert({
        where: { id: 'seo' },
        update: {},
        create: {
            id: 'seo',
            defaultMetaTitle: 'ShivAstra — B2B Sales Matching Platform (Demo)',
            defaultMetaDescription: 'Local synthetic demo for exploring B2B demand-supply matching, CMS, and team workflows.',
            sitemapEnabled: true,
        },
    });

    await prisma.integrationSettings.upsert({
        where: { id: 'integrations' },
        update: {
            turnstileEnabled: false,
            n8nEnabled: false,
            telegramEnabled: false,
        },
        create: {
            id: 'integrations',
            waDefaultNumber: '+91 0000000000',
            waGlobalEnabled: true,
            turnstileEnabled: false,
            n8nEnabled: false,
            telegramEnabled: false,
        },
    });

    await prisma.paymentSettings.upsert({
        where: { id: 'payment' },
        update: {
            activeGateway: 'NONE',
            razorpayEnabled: false,
            cashfreeEnabled: false,
            stripeEnabled: false,
            phonepeEnabled: false,
        },
        create: {
            id: 'payment',
            activeGateway: 'NONE',
            defaultCurrency: 'INR',
            upiEnabled: false,
            bankEnabled: false,
            manualGatewayEnabled: false,
        },
    });

    await prisma.agentSettings.upsert({
        where: { id: 'agent_settings' },
        update: {},
        create: {
            id: 'agent_settings',
            activeAgent: 'NONE',
            widgetEnabled: true,
            widgetDefaultMode: 'guide',
            widgetWelcomeMessage: 'Welcome to ShivAstra Demo! Ask how B2B matching works (simulated locally).',
        },
    });

    await prisma.aiSettings.upsert({
        where: { id: 'default' },
        update: {},
        create: {
            id: 'default',
            enabled: false,
            generalProvider: 'openai',
            model: 'demo-mock',
            systemPrompt: 'Local demo assistant (simulated).',
        },
    });

    await prisma.notificationSettings.upsert({
        where: { id: 'notifications' },
        update: { emailEnabled: false, whatsappEnabled: false },
        create: {
            id: 'notifications',
            emailEnabled: false,
            whatsappEnabled: false,
            eventsConfig: {},
        },
    });

    // 4. Form settings
    await prisma.formSettings.upsert({
        where: { id: 'contact_form' },
        update: {},
        create: {
            id: 'contact_form',
            name: 'Main Contact Form',
            spamEnabled: false,
            autoReply: true,
            replySubject: 'Demo Auto-Reply: Thanks for contacting ShivAstra Demo',
            replyBody: 'Hello {{name}}, this is a simulated Demo Mode reply captured locally.',
            replyMode: 'TEXT',
        },
    });

    await prisma.formSettings.upsert({
        where: { id: 'lead_form' },
        update: {},
        create: {
            id: 'lead_form',
            name: 'Service Lead Form',
            spamEnabled: false,
            autoReply: false,
        },
    });

    // 5. Sales email templates
    const templates = [
        {
            templateKey: 'AUTO_REPLY',
            subject: '[DEMO] Requirement Received — {{BusinessName}}',
            bodyText: 'Hello {{Name}}, we received your B2B matching submission for {{BusinessName}} ({{City}}).',
        },
        {
            templateKey: 'VERIFIED',
            subject: '[DEMO] Profile Verified — {{BusinessName}}',
            bodyText: 'Hello {{Name}}, your business profile for {{BusinessName}} has been verified for matching.',
        },
        {
            templateKey: 'MATCH_SHARED',
            subject: '[DEMO] Complementary Match Found — {{MatchedBusinessName}}',
            bodyText: 'Hello {{Name}}, we identified a potential complementary match: {{MatchedBusinessName}}. Reason: {{FitReason}}.',
        },
        {
            templateKey: 'NO_MATCH',
            subject: '[DEMO] Matching Update — {{BusinessName}}',
            bodyText: 'Hello {{Name}}, no direct match is available yet for {{BusinessName}}. We will keep checking.',
        },
    ];

    for (const tpl of templates) {
        await prisma.salesFormEmailTemplate.upsert({
            where: { templateKey: tpl.templateKey },
            update: { subject: tpl.subject, bodyText: tpl.bodyText },
            create: {
                templateKey: tpl.templateKey,
                subject: tpl.subject,
                bodyText: tpl.bodyText,
                mode: 'TEXT',
                format: 'TEXT',
            },
        });
    }

    // 6. Synthetic B2B Sales Matching Submissions (3 complementary pairs = 6 companies)
    const demoSubmissions = [
        {
            id: 'demo-sub-northstar',
            applicantName: 'Aarav Demo',
            businessName: 'Northstar Accounting Services',
            city: 'Bengaluru',
            whatsapp: '+91 0000000101',
            email: 'northstar@example.test',
            status: 'MATCH_SHARED',
            priority: 'HIGH',
            verificationScore: 92,
            serviceArea: 'City-based: Bengaluru',
            bestTime: 'Morning',
            contentStatus: 'Inconsistent',
            contentBlocker: 'No time',
            assignedToUserId: demoAdmin.id,
            assignedToTeamUserId: demoTeam.id,
            formDataJson: {
                businessName: 'Northstar Accounting Services',
                city: 'Bengaluru',
                industryCategory: 'Services',
                yourName: 'Aarav Demo',
                role: 'Owner',
                whatsappNumber: '+91 0000000101',
                email: 'northstar@example.test',
                offerings: ['Accounting', 'Bookkeeping', 'GST Compliance'],
                targetCustomer: 'B2B',
                serviceArea: 'City-based: Bengaluru',
                requirementType: 'One-time',
                requirements: ['Computer Hardware', 'Office Laptops', 'Networking Setup'],
                oneTimeNeed: ['Computer Hardware', 'Office Laptops'],
                requirementSummary: 'Looking to source 15 business laptops and basic office networking hardware.',
                timeline: 'This month',
                budgetRange: 'Medium',
                vendorLocationPref: 'Same city',
                matchConsent: true,
                consentShare: true,
                consentVerify: true,
                consentProfessional: true,
                confirmCorrect: true,
                authorized: true,
            },
            matchDataJson: {
                matchedSubmissionId: 'demo-sub-pixelpoint',
                matchedBusinessName: 'PixelPoint Office Hardware',
                matchType: 'Two-Way Complementary Match (Curated Demo)',
                details: 'Northstar supplies Accounting/Bookkeeping and needs Computer Hardware; PixelPoint supplies Computer Hardware and needs Accounting/Bookkeeping.',
            },
        },
        {
            id: 'demo-sub-pixelpoint',
            applicantName: 'Meera Demo',
            businessName: 'PixelPoint Office Hardware',
            city: 'Bengaluru',
            whatsapp: '+91 0000000102',
            email: 'pixelpoint@example.test',
            status: 'MATCH_SHARED',
            priority: 'HIGH',
            verificationScore: 90,
            serviceArea: 'City-based: Bengaluru',
            bestTime: 'Afternoon',
            contentStatus: 'Posting regularly',
            contentBlocker: 'Editing',
            assignedToUserId: demoAdmin.id,
            assignedToTeamUserId: demoTeam.id,
            formDataJson: {
                businessName: 'PixelPoint Office Hardware',
                city: 'Bengaluru',
                industryCategory: 'Retail',
                yourName: 'Meera Demo',
                role: 'Partner',
                whatsappNumber: '+91 0000000102',
                email: 'pixelpoint@example.test',
                offerings: ['Computer Hardware', 'Office Laptops', 'Networking Setup'],
                targetCustomer: 'B2B',
                serviceArea: 'City-based: Bengaluru',
                requirementType: 'Recurring',
                requirements: ['Accounting', 'Bookkeeping', 'GST Compliance'],
                recurringNeed: ['Accounting', 'Bookkeeping'],
                requirementSummary: 'Seeking monthly bookkeeping, accounting, and GST filing partner for SME team.',
                frequency: 'Monthly',
                budgetRange: 'Medium',
                vendorLocationPref: 'Same city',
                matchConsent: true,
                consentShare: true,
                consentVerify: true,
                consentProfessional: true,
                confirmCorrect: true,
                authorized: true,
            },
            matchDataJson: {
                matchedSubmissionId: 'demo-sub-northstar',
                matchedBusinessName: 'Northstar Accounting Services',
                matchType: 'Two-Way Complementary Match (Curated Demo)',
                details: 'PixelPoint supplies Computer Hardware and needs Accounting/Bookkeeping; Northstar supplies Accounting/Bookkeeping and needs Computer Hardware.',
            },
        },
        {
            id: 'demo-sub-crestline',
            applicantName: 'Rohan Demo',
            businessName: 'Crestline Packaging Co.',
            city: 'Pune',
            whatsapp: '+91 0000000103',
            email: 'crestline@example.test',
            status: 'VERIFIED',
            priority: 'NORMAL',
            verificationScore: 84,
            serviceArea: 'Pan India',
            bestTime: 'Morning',
            assignedToTeamUserId: demoTeam.id,
            formDataJson: {
                businessName: 'Crestline Packaging Co.',
                city: 'Pune',
                industryCategory: 'Manufacturing',
                yourName: 'Rohan Demo',
                role: 'Owner',
                whatsappNumber: '+91 0000000103',
                email: 'crestline@example.test',
                offerings: ['Corrugated Boxes', 'Eco Packaging', 'Pallet Packaging'],
                targetCustomer: 'B2B',
                serviceArea: 'Pan India',
                requirementType: 'Recurring',
                requirements: ['Logistics', 'Regional Freight', 'Warehousing'],
                recurringNeed: ['Logistics', 'Regional Freight'],
                requirementSummary: 'Need reliable regional freight and warehousing partner across Maharashtra.',
                frequency: 'Monthly',
                budgetRange: 'High',
                vendorLocationPref: 'Same city',
                matchConsent: true,
                authorized: true,
            },
            matchDataJson: {
                details: 'Potential complementary partner in Pune: SwiftRoute Freight Solutions.',
            },
        },
        {
            id: 'demo-sub-swiftroute',
            applicantName: 'Kabir Demo',
            businessName: 'SwiftRoute Freight Solutions',
            city: 'Pune',
            whatsapp: '+91 0000000104',
            email: 'swiftroute@example.test',
            status: 'VERIFIED',
            priority: 'NORMAL',
            verificationScore: 82,
            serviceArea: 'Pan India',
            bestTime: 'Evening',
            assignedToTeamUserId: demoTeam.id,
            formDataJson: {
                businessName: 'SwiftRoute Freight Solutions',
                city: 'Pune',
                industryCategory: 'Logistics',
                yourName: 'Kabir Demo',
                role: 'Sales',
                whatsappNumber: '+91 0000000104',
                email: 'swiftroute@example.test',
                offerings: ['Logistics', 'Regional Freight', 'Warehousing'],
                targetCustomer: 'B2B',
                serviceArea: 'Pan India',
                requirementType: 'Both',
                requirements: ['Corrugated Boxes', 'Pallet Packaging'],
                oneTimeNeed: ['Pallet Packaging'],
                recurringNeed: ['Corrugated Boxes'],
                requirementSummary: 'Looking to procure sturdy corrugated shipping boxes and pallet packaging.',
                frequency: 'Quarterly',
                budgetRange: 'Medium',
                vendorLocationPref: 'Any city',
                matchConsent: true,
                authorized: true,
            },
            matchDataJson: {
                details: 'Potential complementary partner in Pune: Crestline Packaging Co.',
            },
        },
        {
            id: 'demo-sub-brightleaf',
            applicantName: 'Ananya Demo',
            businessName: 'BrightLeaf Digital Studio',
            city: 'Mumbai',
            whatsapp: '+91 0000000105',
            email: 'brightleaf@example.test',
            status: 'NEW',
            priority: 'NORMAL',
            verificationScore: 70,
            serviceArea: 'Pan India',
            bestTime: 'Afternoon',
            formDataJson: {
                businessName: 'BrightLeaf Digital Studio',
                city: 'Mumbai',
                industryCategory: 'Technology',
                yourName: 'Ananya Demo',
                role: 'Owner',
                whatsappNumber: '+91 0000000105',
                email: 'brightleaf@example.test',
                offerings: ['Social Media Content', 'Video Editing', 'SEO'],
                targetCustomer: 'B2B',
                serviceArea: 'Pan India',
                requirementType: 'Recurring',
                requirements: ['HR Recruitment', 'Payroll Management'],
                recurringNeed: ['HR Recruitment', 'Payroll Management'],
                requirementSummary: 'Growing agency looking for HR recruitment and payroll outsourcing.',
                frequency: 'Monthly',
                budgetRange: 'Medium',
                vendorLocationPref: 'Any city',
                matchConsent: true,
                authorized: true,
            },
        },
        {
            id: 'demo-sub-peoplebridge',
            applicantName: 'Vikram Demo',
            businessName: 'PeopleBridge Talent Partners',
            city: 'Mumbai',
            whatsapp: '+91 0000000106',
            email: 'peoplebridge@example.test',
            status: 'IN_REVIEW',
            priority: 'LOW',
            verificationScore: 68,
            serviceArea: 'City-based: Mumbai',
            bestTime: 'Morning',
            formDataJson: {
                businessName: 'PeopleBridge Talent Partners',
                city: 'Mumbai',
                industryCategory: 'Services',
                yourName: 'Vikram Demo',
                role: 'Partner',
                whatsappNumber: '+91 0000000106',
                email: 'peoplebridge@example.test',
                offerings: ['HR Recruitment', 'Payroll Management'],
                targetCustomer: 'B2B',
                serviceArea: 'City-based: Mumbai',
                requirementType: 'One-time',
                requirements: ['Social Media Content', 'Video Editing'],
                oneTimeNeed: ['Video Editing', 'Social Media Content'],
                requirementSummary: 'Need short-form video editing and LinkedIn content strategy.',
                timeline: 'This month',
                budgetRange: 'Low',
                vendorLocationPref: 'Same city',
                matchConsent: true,
                authorized: true,
            },
        },
    ];

    for (const sub of demoSubmissions) {
        await prisma.salesFormSubmission.upsert({
            where: { id: sub.id },
            update: {
                status: sub.status,
                priority: sub.priority,
                verificationScore: sub.verificationScore,
                formDataJson: sub.formDataJson,
                matchDataJson: sub.matchDataJson ?? undefined,
            },
            create: {
                ...sub,
                matchDataJson: sub.matchDataJson ?? undefined,
            },
        });
    }

    // Seed synthetic activity logs
    const activities = [
        {
            id: 'demo-act-1',
            salesMatchId: 'demo-sub-northstar',
            actorUserId: demoTeam.id,
            actorRole: 'TEAM',
            type: 'MATCH_VERIFIED',
            message: 'Verified Northstar Accounting Services supply (Accounting) & demand (Computer Hardware).',
        },
        {
            id: 'demo-act-2',
            salesMatchId: 'demo-sub-northstar',
            actorUserId: demoAdmin.id,
            actorRole: 'ADMIN',
            type: 'MATCH_SHARED',
            message: 'Shared complementary demo match: PixelPoint Office Hardware.',
        },
        {
            id: 'demo-act-3',
            salesMatchId: 'demo-sub-pixelpoint',
            actorUserId: demoAdmin.id,
            actorRole: 'ADMIN',
            type: 'MATCH_SHARED',
            message: 'Shared complementary demo match: Northstar Accounting Services.',
        },
    ];

    for (const act of activities) {
        await prisma.salesMatchActivity.upsert({
            where: { id: act.id },
            update: {},
            create: act,
        });
    }

    // Seed synthetic email log
    await prisma.salesFormEmailLog.upsert({
        where: { id: 'demo-emaillog-1' },
        update: {},
        create: {
            id: 'demo-emaillog-1',
            submissionId: 'demo-sub-northstar',
            templateKey: 'MATCH_SHARED',
            sentTo: 'northstar@example.test',
            status: 'SENT (DEMO)',
            actorRole: 'ADMIN',
            actorUserId: demoAdmin.id,
            metadataJson: { demo: true, note: 'No real email transmitted.' },
        },
    });

    // 7. Synthetic Leads
    const leads = [
        {
            id: 'demo-lead-1',
            name: 'Priya Demo',
            email: 'priya.demo@example.test',
            phone: '+91 0000000201',
            serviceInterest: 'B2B Sales Matching',
            description: 'Interested in connecting our manufacturing unit with regional distributors.',
            source: 'contact_form',
            status: 'new',
            qualificationScore: 80,
            isQualified: true,
        },
        {
            id: 'demo-lead-2',
            name: 'Arjun Demo',
            email: 'arjun.demo@example.test',
            phone: '+91 0000000202',
            serviceInterest: 'Content System',
            description: 'Exploring structured workflow tools for SME marketing consistency.',
            source: 'lead_form',
            status: 'contacted',
            qualificationScore: 65,
            isQualified: true,
        },
    ];

    for (const lead of leads) {
        await prisma.lead.upsert({
            where: { id: lead.id },
            update: {},
            create: lead,
        });
    }

    // 8. CMS Pages (generic synthetic demo pages)
    const pages = [
        {
            id: 'demo-page-home',
            slug: '/',
            title: 'Home — ShivAstra B2B Matching Demo',
            status: 'published',
            menuOrder: 0,
            metaTitle: 'ShivAstra — B2B Sales Matching Platform',
            metaDescription: 'Discover complementary B2B demand and supply requirements with a full CMS and team workflow portal.',
            sections: [
                {
                    id: 'demo-sec-home-hero',
                    type: 'hero',
                    sortOrder: 0,
                    content: {
                        props: {
                            badgeText: 'LOCAL DEMO · B2B SALES MATCHING',
                            title: 'Connect Business Demand with Complementary Supply.',
                            subtitle: 'Submit what your business sells and what you need to source. Explore verified manual B2B matching workflows, Team Portal RBAC, and the built-in CMS.',
                            ctaPrimaryLabel: 'Submit B2B Requirement',
                            ctaSecondaryLabel: 'Open Admin Login',
                            ctaSecondaryLink: '/admin/login',
                            footerNote: 'Synthetic demo dataset · Zero real API keys required',
                        },
                    },
                },
                {
                    id: 'demo-sec-home-process',
                    type: 'process',
                    sortOrder: 1,
                    content: {
                        props: {
                            title: 'How the Two-Way Matching Workflow Works',
                            subtitle: 'A transparent example using synthetic companies.',
                            items: [
                                {
                                    itemValue: '01',
                                    itemTitle: 'Northstar Accounting Services',
                                    itemSubtitle: 'Supplies accounting & bookkeeping. Needs computer hardware & laptops.',
                                },
                                {
                                    itemValue: '02',
                                    itemTitle: 'PixelPoint Office Hardware',
                                    itemSubtitle: 'Supplies computer hardware & laptops. Needs accounting & bookkeeping.',
                                },
                                {
                                    itemValue: '03',
                                    itemTitle: 'Review & Match Sharing',
                                    itemSubtitle: 'Admins verify both profiles in /admin/sales-forms, search complementary records, and record match activity.',
                                },
                            ],
                        },
                    },
                },
                {
                    id: 'demo-sec-home-faq',
                    type: 'faq',
                    sortOrder: 2,
                    content: {
                        props: {
                            title: 'Demo FAQ',
                            items: [
                                {
                                    itemTitle: 'Does this demo require OpenAI, Stripe, or SMTP keys?',
                                    itemSubtitle: 'No. External integrations, payments, and outbound emails are safely disabled or simulated in DEMO_MODE.',
                                },
                                {
                                    itemTitle: 'Where do I test the B2B Matching Portal?',
                                    itemSubtitle: 'Submit a new business profile at /forms/sales, then review it inside /admin/sales-forms or /team/sales-match.',
                                },
                            ],
                        },
                    },
                },
            ],
        },
        {
            id: 'demo-page-about',
            slug: 'about',
            title: 'About ShivAstra Demo',
            status: 'published',
            menuOrder: 1,
            metaTitle: 'About | ShivAstra Demo',
            metaDescription: 'Learn how the ShivAstra Public Developer Edition is structured.',
            sections: [
                {
                    id: 'demo-sec-about-header',
                    type: 'lib_simple_header',
                    sortOrder: 0,
                    content: {
                        props: {
                            title: 'About This Platform',
                            subtitle: 'A developer-friendly B2B Sales Matching SaaS built with Next.js, TypeScript, Prisma, and PostgreSQL.',
                        },
                    },
                },
            ],
        },
        {
            id: 'demo-page-services',
            slug: 'services',
            title: 'Services',
            status: 'published',
            menuOrder: 2,
            metaTitle: 'Services | ShivAstra Demo',
            metaDescription: 'Overview of B2B Sales Matching and Supporting Content Systems.',
            sections: [
                {
                    id: 'demo-sec-services-header',
                    type: 'lib_simple_header',
                    sortOrder: 0,
                    content: {
                        props: {
                            title: 'Platform Capabilities',
                            subtitle: 'Core B2B demand-supply matching workflows paired with reusable CMS, Page Builder, Blog, and SEO modules.',
                        },
                    },
                },
            ],
        },
    ];

    for (const p of pages) {
        await prisma.page.upsert({
            where: { slug: p.slug },
            update: { title: p.title, status: p.status },
            create: {
                id: p.id,
                slug: p.slug,
                title: p.title,
                status: p.status,
                menuOrder: p.menuOrder,
                metaTitle: p.metaTitle,
                metaDescription: p.metaDescription,
            },
        });

        for (const s of p.sections) {
            await prisma.section.upsert({
                where: { id: s.id },
                update: { type: s.type, sortOrder: s.sortOrder, content: s.content },
                create: {
                    id: s.id,
                    pageId: p.id,
                    type: s.type,
                    sortOrder: s.sortOrder,
                    content: s.content,
                },
            });
        }

        await prisma.searchIndex.deleteMany({ where: { pageId: p.id } });
        await prisma.searchIndex.create({
            data: {
                pageId: p.id,
                content: `${p.title} ${p.metaDescription || ''}`,
                tokens: `${p.title} ${p.metaDescription || ''}`.toLowerCase(),
                url: p.slug === '/' ? '/' : `/${p.slug}`,
            },
        });
    }

    // 9. Blog Author, Topic, and Synthetic Articles
    const author = await prisma.author.upsert({
        where: { slug: 'demo-editor' },
        update: {},
        create: {
            name: 'ShivAstra Demo Editorial',
            slug: 'demo-editor',
            role: 'Synthetic Demo Author',
            bio: 'Fictional editorial profile created for the local public developer demo.',
            isActive: true,
        },
    });

    const topic = await prisma.topic.upsert({
        where: { slug: 'b2b-matching' },
        update: {},
        create: {
            name: 'B2B Matching',
            slug: 'b2b-matching',
            description: 'Guides on structured demand-supply discovery and B2B requirement workflows.',
            isPillar: true,
        },
    });

    const posts = [
        {
            slug: 'understanding-two-way-b2b-sales-matching',
            title: 'Understanding Two-Way B2B Sales Matching',
            excerpt: 'How businesses pair complementary offerings and sourcing requirements using a structured intake workflow.',
            content:
                '## Why Complementary Matching Matters\n\nConsider two fictional SMEs:\n\n- **Northstar Accounting Services** supplies accounting and needs computer hardware.\n- **PixelPoint Office Hardware** supplies computer hardware and needs accounting.\n\nStructured intake forms capture both **what a business sells** and **what it needs to buy**, allowing teams to review and connect mutually beneficial partners.',
            primaryService: 'lead-to-meet',
        },
        {
            slug: 'running-shivastra-in-local-demo-mode',
            title: 'Exploring ShivAstra in Local Demo Mode',
            excerpt: 'A walkthrough of synthetic records, RBAC portals, and the built-in CMS with zero external API keys.',
            content:
                '## Zero External Keys Required\n\nLocal Demo Mode disables real emails, payment charges, webhooks, and paid AI APIs while letting you explore `/forms/sales`, `/admin`, `/team`, and the dynamic CMS.',
            primaryService: 'content-system',
        },
    ];

    for (const post of posts) {
        await prisma.blogPost.upsert({
            where: { slug: post.slug },
            update: {},
            create: {
                ...post,
                status: 'published',
                editorialStatus: 'published',
                publishedAt: new Date(),
                authorId: author.id,
                topicId: topic.id,
                showCta: true,
            },
        });
    }

    // 10. System Log marker
    await prisma.systemLog.create({
        data: {
            level: 'INFO',
            category: 'SYSTEM',
            message: 'Demo database seeded successfully (synthetic data only).',
            details: {
                demoAdmin: DEMO_ADMIN_EMAIL,
                demoMaster: DEMO_MASTER_EMAIL,
                demoTeam: DEMO_TEAM_USERNAME,
                companies: demoSubmissions.length,
            },
        },
    });

    console.log('[seed-demo] DONE! Seeded synthetic users, 6 B2B companies, 2 leads, 3 CMS pages, and 2 blog posts.');
    console.log(`[seed-demo] Demo Admin:        ${DEMO_ADMIN_EMAIL} / ${DEMO_ADMIN_PASSWORD}`);
    console.log(`[seed-demo] Demo Master Admin: ${DEMO_MASTER_EMAIL} / ${DEMO_MASTER_PASSWORD}`);
    console.log(`[seed-demo] Demo Team User:    ${DEMO_TEAM_USERNAME} / ${DEMO_TEAM_PASSWORD}`);
}

seed()
    .catch((err) => {
        console.error('[seed-demo] FAILED:', err);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
