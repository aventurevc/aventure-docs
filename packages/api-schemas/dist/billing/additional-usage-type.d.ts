import { z } from "zod/v4";
/**
 * One metered allowance an eligible account may fund past its included cap.
 *
 * @openapiSchema BillingAdditionalUsageType
 * @contractShape billing.additional-usage-type
 * @contractRole canonical
 */
export declare const BillingAdditionalUsageTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    AI_CREDIT: "AI_CREDIT";
    COMPANY: "COMPANY";
    ENTITY_BRAND: "ENTITY_BRAND";
    ENTITY_VIEW: "ENTITY_VIEW";
    PERSON: "PERSON";
    PERSON_VIEW: "PERSON_VIEW";
    WEB_SEARCH: "WEB_SEARCH";
}>, z.ZodString]> & {
    enum: {
        AI_CREDIT: "AI_CREDIT";
        COMPANY: "COMPANY";
        ENTITY_BRAND: "ENTITY_BRAND";
        ENTITY_VIEW: "ENTITY_VIEW";
        PERSON: "PERSON";
        PERSON_VIEW: "PERSON_VIEW";
        WEB_SEARCH: "WEB_SEARCH";
    };
};
export type BillingAdditionalUsageType = z.infer<typeof BillingAdditionalUsageTypeSchema>;
