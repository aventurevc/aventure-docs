import { z } from "zod/v4";
declare const BillingIncentiveCreditSchemaDefinition: z.ZodObject<{
    amountCents: z.ZodNumber;
    connectedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    connectedClient: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodString;
    grantedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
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
    type: z.ZodUnion<readonly [z.ZodEnum<{
        AI_ASSISTANT: "AI_ASSISTANT";
        CLAUDE_CODE: "CLAUDE_CODE";
        VERIFIED_PHONE: "VERIFIED_PHONE";
    }>, z.ZodString]> & {
        enum: {
            AI_ASSISTANT: "AI_ASSISTANT";
            CLAUDE_CODE: "CLAUDE_CODE";
            VERIFIED_PHONE: "VERIFIED_PHONE";
        };
    };
}, z.core.$strip>;
type BillingIncentiveCreditDefinition = z.infer<typeof BillingIncentiveCreditSchemaDefinition>;
export interface BillingIncentiveCreditSchemaInput extends z.input<typeof BillingIncentiveCreditSchemaDefinition> {
}
/**
 * Status and confirmed grant details for one promotional credit incentive.
 *
 * @openapiSchema BillingIncentiveCredit
 * @contractShape billing.incentive-credit
 * @contractRole canonical
 */
export declare const BillingIncentiveCreditSchema: z.ZodType<BillingIncentiveCreditDefinition, BillingIncentiveCreditSchemaInput>;
export type BillingIncentiveCredit = z.infer<typeof BillingIncentiveCreditSchema>;
export {};
