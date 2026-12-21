import React from 'react';
import PaymentRestored from '@/components/sections/restored/PaymentRestored';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

async function getPaymentSections() {
    const settings = await prisma.paymentSettings.findUnique({
        where: { id: 'payment' }
    });

    const sections: any[] = [
        {
            id: "payment_1_01_hero_thank_you", sectionType: "payment_hero",
            content: {
                title: "Payment Options",
                subtitle: "Complete payment and share proof to activate your service.",
                footerNote: "Activation typically happens after payment proof is received."
            }
        },
        {
            id: "payment_1_02_order_summary_card", sectionType: "order_summary",
            content: {
                items: [
                    {
                        itemTitle: "Selected Plan",
                        itemItems: [
                            "Plan: Custom/Selected",
                            `Payable now: ${settings?.defaultCurrency || 'INR'} (Refer to pricing)`
                        ]
                    }
                ]
            }
        }
    ];

    // Add UPI Section if Enabled
    if (settings?.upiEnabled) {
        sections.push({
            id: "payment_1_03_payment_qr_block", sectionType: "payment_qr",
            content: {
                title: settings.upiLabel || "Scan to Pay",
                subtitle: "Use any UPI app to scan the QR code.",
                items: [
                    { itemTitle: settings.upiDeepLink || settings.upiQrValue || "shivastra@upi" }
                ]
            }
        });
    }

    // Add Bank Details if Enabled (using a generic card or appending to summary? 
    // The current PaymentRestored doesn't have a specific 'Bank Transfer' section style, 
    // so I'll skip adding it strictly to 'qr' block to avoid breaking UI, 
    // unless I repurpose the QR block. For now, let's stick to UPI as primary.)

    // Add Steps
    sections.push({
        id: "payment_1_04_steps_123_cta", sectionType: "payment_steps",
        content: {
            items: [
                { itemTitle: "Step 1", itemSubtitle: "Scan and complete the payment" },
                { itemTitle: "Step 2", itemSubtitle: "Take a screenshot of payment confirmation" },
                { itemTitle: "Step 3", itemSubtitle: "Share screenshot to activate service" }
            ]
        }
    });

    // Add Proof Upload
    sections.push({
        id: "payment_1_05_proof_upload_optional", sectionType: "proof_upload",
        content: {
            title: "Upload Payment Proof (Optional)"
        }
    });

    // Add Confirmation
    sections.push({
        id: "payment_1_06_confirmation_strip", sectionType: "confirmation_strip",
        content: {
            title: "What happens next?",
            subtitle: "After confirmation, you will receive onboarding steps on WhatsApp/email."
        }
    });

    // Add Refund Policy
    sections.push({
        id: "payment_1_07_refund_policy_short", sectionType: "refund_policy",
        content: {
            title: "Refund Policy",
            subtitle: "Payments are non-refundable once work has started or delivery has been initiated."
        }
    });

    return sections;
}

export default async function PaymentOptionsPage() {
    const sections = await getPaymentSections();

    return (
        <div className="min-h-screen">
            <PaymentRestored sections={sections} />
        </div>
    );
}
