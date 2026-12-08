import { z } from "zod/v4";
declare const BillingRouteOfferVariantSchemaDefinition: z.ZodObject<{
    defaultPlan: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        PLUS_MONTHLY: "PLUS_MONTHLY";
        PLUS_YEARLY: "PLUS_YEARLY";
        PRO_MONTHLY: "PRO_MONTHLY";
        PRO_YEARLY: "PRO_YEARLY";
        PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
        STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
        UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
    }>, z.ZodString]> & {
        enum: {
            PLUS_MONTHLY: "PLUS_MONTHLY";
            PLUS_YEARLY: "PLUS_YEARLY";
            PRO_MONTHLY: "PRO_MONTHLY";
            PRO_YEARLY: "PRO_YEARLY";
            PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
            STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
            UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
        };
    }>>;
    key: z.ZodString;
    plan: z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        PLUS_MONTHLY: "PLUS_MONTHLY";
        PLUS_YEARLY: "PLUS_YEARLY";
        PRO_MONTHLY: "PRO_MONTHLY";
        PRO_YEARLY: "PRO_YEARLY";
        PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
        STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
        UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
    }>, z.ZodString]> & {
        enum: {
            PLUS_MONTHLY: "PLUS_MONTHLY";
            PLUS_YEARLY: "PLUS_YEARLY";
            PRO_MONTHLY: "PRO_MONTHLY";
            PRO_YEARLY: "PRO_YEARLY";
            PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
            STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
            UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
        };
    }>;
    trialDays: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
type BillingRouteOfferVariantDefinition = z.infer<typeof BillingRouteOfferVariantSchemaDefinition>;
export interface BillingRouteOfferVariantSchemaInput extends z.input<typeof BillingRouteOfferVariantSchemaDefinition> {
}
/**
 * Named pricing experiment variant bound to a marketing route.
 *
 * @openapiSchema BillingRouteOfferVariant
 * @endpoint GET /v1/billing/plans
 * @usedBySchema BillingRouteOfferSchema
 * @contractShape billing.route-offer-variant
 * @contractRole canonical
 */
export declare const BillingRouteOfferVariantSchema: z.ZodType<BillingRouteOfferVariantDefinition, BillingRouteOfferVariantSchemaInput>;
export type BillingRouteOfferVariant = z.infer<typeof BillingRouteOfferVariantSchema>;
export {};
//# sourceMappingURL=route-offer-variant.d.ts.map