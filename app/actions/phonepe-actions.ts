'use server';

import crypto from 'crypto';
import { isDemoMode } from '@/lib/demo-mode';

export async function initiatePhonePePayment(amount: number, mobileNumber: string = "0000000000") {
    try {
        if (isDemoMode()) {
            return {
                success: true,
                url: '/payment?demo=simulated',
                mode: 'demo',
            };
        }

        const merchantId = process.env.PHONEPE_MERCHANT_ID;
        const saltKey = process.env.PHONEPE_SALT_KEY;
        const saltIndex = process.env.PHONEPE_SALT_INDEX || "1";

        // Mock mode if no keys
        if (!merchantId || !saltKey) {
            console.warn("PhonePe keys missing. Returning mock URL.");
            return {
                success: true,
                url: "https://phonepe.com/mock-payment-success",
                mode: 'mock'
            };
        }

        const merchantTransactionId = "MT" + Date.now();
        const data = {
            merchantId: merchantId,
            merchantTransactionId: merchantTransactionId,
            merchantUserId: "MUID" + Date.now(),
            amount: amount * 100, // in paise
            redirectUrl: `http://localhost:3000/payment/status`, // Update with actual domain in prod
            redirectMode: "POST",
            callbackUrl: `http://localhost:3000/api/payment/callback`,
            mobileNumber: mobileNumber,
            paymentInstrument: {
                type: "PAY_PAGE"
            }
        };

        const payload = JSON.stringify(data);
        const payloadMain = Buffer.from(payload).toString('base64');
        const keyIndex = saltIndex;
        const stringToHash = payloadMain + "/pg/v1/pay" + saltKey;
        const sha256 = crypto.createHash('sha256').update(stringToHash).digest('hex');
        const checksum = sha256 + "###" + keyIndex;

        // PROD URL: https://api.phonepe.com/apis/hermes/pg/v1/pay
        // UAT URL: https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay
        // Using PROD by default as requested structure implies readiness
        const prodUrl = "https://api.phonepe.com/apis/hermes/pg/v1/pay";

        const response = await fetch(prodUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-VERIFY': checksum,
                'accept': 'application/json'
            },
            body: JSON.stringify({
                request: payloadMain
            })
        });

        const responseData = await response.json();

        if (responseData.success) {
            return {
                success: true,
                url: responseData.data.instrumentResponse.redirectInfo.url
            };
        } else {
            return {
                success: false,
                error: responseData.message || "Payment initiation failed"
            };
        }

    } catch (error) {
        console.error("PhonePe Init Error:", error);
        return { success: false, error: "Internal Server Error" };
    }
}
