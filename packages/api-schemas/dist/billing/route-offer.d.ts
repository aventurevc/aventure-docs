import { z } from "zod/v4";
declare const BillingRouteOfferSchemaDefinition: z.ZodObject<{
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
    route: z.ZodString;
    variant: z.ZodArray<z.ZodType<{
        defaultPlan?: string | null | undefined;
        key: string;
        plan: string[];
        trialDays?: number | null | undefined;
    }, import("./route-offer-variant.ts").BillingRouteOfferVariantSchemaInput, z.core.$ZodTypeInternals<{
        defaultPlan?: string | null | undefined;
        key: string;
        plan: string[];
        trialDays?: number | null | undefined;
    }, import("./route-offer-variant.ts").BillingRouteOfferVariantSchemaInput>>>;
}, z.core.$strip>;
type BillingRouteOfferDefinition = z.infer<typeof BillingRouteOfferSchemaDefinition>;
export interface BillingRouteOfferSchemaInput extends z.input<typeof BillingRouteOfferSchemaDefinition> {
}
/**
 * Maps a page route to its marketed plan codes and optional experiment variants.
 *
 * @openapiSchema BillingRouteOffer
 * @endpoint GET /v1/billing/plans
 * @usedBySchema BillingCatalogSchema
 * @contractShape billing.route-offer
 * @contractRole canonical
 */
export declare const BillingRouteOfferSchema: z.ZodType<BillingRouteOfferDefinition, BillingRouteOfferSchemaInput>;
export type BillingRouteOffer = z.infer<typeof BillingRouteOfferSchema>;
export {};
//# sourceMappingURL=route-offer.d.ts.map