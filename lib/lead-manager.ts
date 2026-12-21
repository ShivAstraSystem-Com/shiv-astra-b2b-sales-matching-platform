import { prisma } from "@/lib/prisma";

interface LeadInput {
    name?: string;
    email?: string;
    phone?: string;
    serviceInterest?: string;
    budgetMin?: number;
    budgetMax?: number;
    timeline?: string;
    description?: string;
    source?: string;
    qualificationScore?: number;
    isQualified?: boolean;
}

export async function createOrMergeLead(data: LeadInput) {
    // 1. Identify valid identifiers
    const email = data.email?.trim().toLowerCase();
    const phone = data.phone?.trim();

    // 2. Try to find existing lead
    let lead = null;

    if (email) {
        lead = await prisma.lead.findFirst({
            where: { email },
        });
    }

    if (!lead && phone) {
        lead = await prisma.lead.findFirst({
            where: { phone },
        });
    }

    // 3. Prepare data for update/create
    // We only update fields if the new data provides a value (non-null/non-empty)
    // or if we specifically want to overwrite.
    // For now, simpler merge: New non-empty values overwrite old ones (presumes newer is better),
    // EXCEPT for description which we might want to append.

    const payload: any = { ...data };
    if (email) payload.email = email;
    if (phone) payload.phone = phone;

    if (lead) {
        // Merge Strategy:
        // If new data has keys, update them. 
        // Special: Append description
        // Special: Append description with Timestamp
        let newDescription = lead.description || "";
        if (data.description && data.description !== lead.description) {
            const timestamp = new Date().toLocaleString();
            const separator = newDescription ? "\n\n----------------------------------------\n" : "";
            newDescription = `${newDescription}${separator}[${timestamp}]\n${data.description}`;
        }

        const updateData: any = {};

        if (data.name) updateData.name = data.name;
        if (data.serviceInterest) updateData.serviceInterest = data.serviceInterest;
        if (data.budgetMin) updateData.budgetMin = data.budgetMin;
        if (data.budgetMax) updateData.budgetMax = data.budgetMax;
        if (data.timeline) updateData.timeline = data.timeline;
        if (data.qualificationScore) updateData.qualificationScore = data.qualificationScore;
        if (data.isQualified !== undefined) updateData.isQualified = data.isQualified;

        // Always update source to latest interaction
        if (data.source) updateData.source = data.source;

        // Update description
        if (newDescription) updateData.description = newDescription;

        return await prisma.lead.update({
            where: { id: lead.id },
            data: updateData
        });
    } else {
        // Create New
        return await prisma.lead.create({
            data: {
                name: data.name || "Unknown",
                email: email || null,
                phone: phone || null,
                serviceInterest: data.serviceInterest,
                budgetMin: data.budgetMin,
                budgetMax: data.budgetMax,
                timeline: data.timeline,
                description: data.description,
                source: data.source || "contact_form",
                qualificationScore: data.qualificationScore || 0,
                isQualified: data.isQualified || false
            }
        });
    }
}
