import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

// Use relative path from the script location
const REGISTRY_PATH = path.join(process.cwd(), 'components/section-kit/registry.ts');

async function getRegisteredTypes(): Promise<string[]> {
    try {
        const content = fs.readFileSync(REGISTRY_PATH, 'utf-8');
        // Regex to find "type: 'some_string'"
        const typeRegex = /type:\s*['"]([^'"]+)['"]/g;
        const matches: string[] = [];
        let match;
        while ((match = typeRegex.exec(content)) !== null) {
            matches.push(match[1]);
        }

        // Also add legacy fallback types that might be manually handled in renderer
        // or just hardcode some known ones if parsing misses them
        const manualTypes = [
            'hero_section', 'logo_marquee', 'time_breakdown_section', 'how_it_works',
            'review_marquee', 'pricing_section', 'lead_problem_section',
            'savings_calculator_section', 'leads_engine_section', 'leads_engine_pricing',
            'particle_background', 'workflow_overlay',
            // Standard Kit from seed-pages
            'kit_hero', 'kit_logo_grid', 'kit_quick_stats', 'kit_services_grid',
            'kit_product_roadmap', 'kit_testimonials', 'kit_cta_banner', 'kit_faq',
            'kit_newsletter', 'kit_comparison_table', 'kit_features_list', 'kit_case_study_grid',
            'kit_two_column', 'kit_team_cards', 'kit_affiliate_showcase', 'contact_form',
            'kit_map_contact', 'blog_grid', 'kit_article_hero', 'kit_rich_text', 'kit_related_posts',
            // Lib Migration Sections (Legacy/Recovered)
            'lib_hero_pricing', 'lib_hero_payment', 'lib_quick_diagnosis', 'lib_engine_deep_dive',
            'lib_minimal_strip', 'lib_hero_services', 'lib_hero_generic', 'lib_features_grid',
            'lib_core_engines', 'lib_process_steps', 'lib_trust_engineering', 'lib_text_teaser',
            'lib_agent_teaser', 'lib_faq_modern', 'lib_cta_final', 'lib_setup_fee_strip',
            'lib_pricing_table', 'lib_order_summary', 'lib_payment_qr', 'lib_payment_steps',
            'lib_proof_upload', 'lib_confirmation_strip', 'lib_refund_policy', 'lib_hero_casestudies',
            'lib_case_studies_filter', 'lib_case_study_featured', 'lib_case_studies_grid',
            'lib_proof_strip', 'lib_hero_about', 'lib_mission_grid', 'lib_founder_spotlight',
            'lib_team_grid'
        ];

        return [...new Set([...matches, ...manualTypes])];
    } catch (error) {
        console.error("❌ Could not read registry file:", error);
        return [];
    }
}

async function main() {
    console.log("🔍 Starting Section Validation...");

    const registeredTypes = await getRegisteredTypes();
    console.log(`ℹ️  Found ${registeredTypes.length} valid section types in registry/whitelist.`);

    const sections = await prisma.section.findMany({
        include: {
            page: true
        }
    });

    console.log(`ℹ️  Scanning ${sections.length} active sections in database...`);
    console.log("---------------------------------------------------");

    let issues = 0;
    const unknownTypes = new Set<string>();

    for (const section of sections as any[]) {
        if (!registeredTypes.includes(section.type)) {
            issues++;
            unknownTypes.add(section.type);
            console.warn(`⚠️  Unknown Section Type: "${section.type}"`);
            console.warn(`    Page: "${section.page.title}" (${section.page.slug})`);
            console.warn(`    ID: ${section.id}`);
            console.warn("");
        }
    }

    if (issues === 0) {
        console.log("✅ All sections are valid and recognized!");
    } else {
        console.log("---------------------------------------------------");
        console.error(`🚨 Found ${issues} issues with unknown section types.`);
        console.error("Unique Unknown Types:", Array.from(unknownTypes));
        console.log("Tip: Check if 'components/section-kit/registry.ts' needs updating or if these are legacy sections.");
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
