import { z } from "zod/v4";
declare const BillingOnboardingCreditSchemaDefinition: z.ZodObject<{
    amountCents: z.ZodNumber;
    currency: z.ZodString;
    grantedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    incentive: z.ZodOptional<z.ZodArray<z.ZodType<{
        amountCents: number;
        connectedAt?: string | null | undefined;
        connectedClient?: string | null | undefined;
        currency: string;
        grantedAt?: string | null | undefined;
        status: string;
        type: string;
    }, import("./incentive-credit.ts").BillingIncentiveCreditSchemaInput, z.core.$ZodTypeInternals<{
        amountCents: number;
        connectedAt?: string | null | undefined;
        connectedClient?: string | null | undefined;
        currency: string;
        grantedAt?: string | null | undefined;
        status: string;
        type: string;
    }, import("./incentive-credit.ts").BillingIncentiveCreditSchemaInput>>>>;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        ALREADY_REDEEMED: "ALREADY_REDEEMED";
        CARD_REQUIRED: "CARD_REQUIRED";
        CONNECTION_REQUIRED: "CONNECTION_REQUIRED";
        ELIGIBLE: "ELIGIBLE";
        GRANTED: "GRANTED";
        INELIGIBLE: "INELIGIBLE";
        PENDING: "PENDING";
        PHONE_REQUIRED: "PHONE_REQUIRED";
    }>, z.ZodString]> & {
        enum: {
            ALREADY_REDEEMED: "ALREADY_REDEEMED";
            CARD_REQUIRED: "CARD_REQUIRED";
            CONNECTION_REQUIRED: "CONNECTION_REQUIRED";
            ELIGIBLE: "ELIGIBLE";
            GRANTED: "GRANTED";
            INELIGIBLE: "INELIGIBLE";
            PENDING: "PENDING";
            PHONE_REQUIRED: "PHONE_REQUIRED";
        };
    };
}, z.core.$strip>;
type BillingOnboardingCreditDefinition = z.infer<typeof BillingOnboardingCreditSchemaDefinition>;
export interface BillingOnboardingCreditSchemaInput extends z.input<typeof BillingOnboardingCreditSchemaDefinition> {
}
/**
 * Current verified-phone credit eligibility, confirmed grant, and connector credit incentives.
 *
 * @openapiSchema BillingOnboardingCredit
 * @contractShape billing.onboarding-credit
 * @contractRole canonical
 */
export declare const BillingOnboardingCreditSchema: z.ZodType<BillingOnboardingCreditDefinition, BillingOnboardingCreditSchemaInput>;
export type BillingOnboardingCredit = z.infer<typeof BillingOnboardingCreditSchema>;
export {};
