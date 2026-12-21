"use client";

import React from "react";
import {
    PaymentHeroSection,
    OrderSummarySection,
    PaymentQRSection,
    PaymentStepsSection,
    ProofUploadSection,
    ConfirmationStripSection,
    RefundPolicySection
} from "@/components/sections/restored/payment-sections";

// Data from temp_templates/0/components/HomePageContent.tsx (PAYMENT PACK)
const PAYMENT_DATA = [
    // 1) Hero / Thank You
    {
        id: "payment_1_01_hero_thank_you", sectionType: "payment_hero",
        title: "Thank you for choosing your Plan",
        subtitle: "Complete payment and share proof to activate your service.",
        footerNote: "Activation typically happens after payment proof is received."
    },
    // 2) Order Summary
    {
        id: "payment_1_02_order_summary_card", sectionType: "order_summary",
        items: [
            {
                itemTitle: "Growth Plan", // Placeholder plan name
                itemItems: [
                    "Plan: Growth",
                    "Monthly: ₹20,000 / month",
                    "Setup (one-time): ₹5,000",
                    "Payable now: ₹25,000"
                ]
            }
        ]
    },
    // 3) Payment QR/Barcode Block
    {
        id: "payment_1_03_payment_qr_block", sectionType: "payment_qr",
        title: "Scan to Pay",
        subtitle: "Use any UPI app to scan the QR code.",
        items: [
            { itemTitle: "shivastra@upi" } // Placeholder UPI
        ]
    },
    // 4) Steps (Visual, 1-2-3)
    {
        id: "payment_1_04_steps_123_cta", sectionType: "payment_steps",
        items: [
            { itemTitle: "Step 1", itemSubtitle: "Scan and complete the payment" },
            { itemTitle: "Step 2", itemSubtitle: "Take a screenshot of payment confirmation" },
            { itemTitle: "Step 3", itemSubtitle: "Share screenshot to activate service" }
        ]
    },
    // 5) Proof Upload (Optional)
    {
        id: "payment_1_05_proof_upload_optional", sectionType: "proof_upload",
        title: "Upload Payment Proof (Optional)"
    },
    // 6) Confirmation Info
    {
        id: "payment_1_06_confirmation_strip", sectionType: "confirmation_strip",
        title: "What happens next?",
        subtitle: "After confirmation, you will receive onboarding steps on WhatsApp/email. If you don’t hear back, message us on WhatsApp."
    },
    // 7) Refund Policy
    {
        id: "payment_1_07_refund_policy_short", sectionType: "refund_policy",
        title: "Refund Policy",
        subtitle: "Payments are non-refundable once work has started or delivery has been initiated. If you request a refund before work begins, it will be reviewed on a case-by-case basis. For billing issues or duplicate payments, contact us on WhatsApp/email within 48 hours."
    }
];

export default function PaymentPreviewPage() {
    const [isContactOpen, setIsContactOpen] = React.useState(false);

    const getComponent = (section: any) => {
        const commonProps = {
            ...section,
            onContactClick: () => setIsContactOpen(true)
        };

        switch (section.sectionType) {
            case 'payment_hero': return <PaymentHeroSection {...commonProps} />;
            case 'order_summary': return <OrderSummarySection {...commonProps} />;
            case 'payment_qr': return <PaymentQRSection {...commonProps} />;
            case 'payment_steps': return <PaymentStepsSection {...commonProps} />;
            case 'proof_upload': return <ProofUploadSection {...commonProps} />;
            case 'confirmation_strip': return <ConfirmationStripSection {...commonProps} />;
            case 'refund_policy': return <RefundPolicySection {...commonProps} />;
            default: return null;
        }
    };

    return (
        <div className="bg-white dark:bg-slate-950 min-h-screen">
            <div className="bg-amber-100 p-2 text-center text-amber-800 font-bold border-b border-amber-200">
                PREVIEW MODE: PAYMENT
            </div>
            {PAYMENT_DATA.map(section => (
                <React.Fragment key={section.id}>
                    {getComponent(section)}
                </React.Fragment>
            ))}
        </div>
    );
}
