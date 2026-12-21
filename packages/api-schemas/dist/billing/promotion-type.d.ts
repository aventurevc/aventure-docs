import { z } from "zod/v4";
/**
 * Promotional credit incentive type.
 *
 * @openapiSchema BillingPromotionType
 * @contractShape billing.promotion-type
 * @contractRole canonical
 */
export declare const BillingPromotionTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type BillingPromotionType = z.infer<typeof BillingPromotionTypeSchema>;
