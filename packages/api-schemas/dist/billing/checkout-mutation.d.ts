import { z } from "zod/v4";
declare const BillingCheckoutMutationSchemaDefinition: z.ZodObject<{
    attribution: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        adOptOut: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        clientEventId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fbc: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fbclid: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fbp: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        firstTouchLandingRoute: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        firstTouchLandingVariant: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        firstTouchUtmCampaign: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        firstTouchUtmMedium: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        firstTouchUtmSource: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        gbraid: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        gclid: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        landingCatalogRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        landingRoute: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        landingVariant: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        rdtCid: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        referrerUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        utmCampaign: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        utmContent: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        utmMedium: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        utmSource: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        utmTerm: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        wbraid: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    offer: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        ONBOARDING_TRIAL: "ONBOARDING_TRIAL";
        THREE_MONTH_INTRO: "THREE_MONTH_INTRO";
    }>>>;
    offerVariantKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    plan: z.ZodUnion<readonly [z.ZodEnum<{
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
    };
    seatCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    uiMode: z.ZodOptional<z.ZodEnum<{
        ELEMENTS: "ELEMENTS";
        HOSTED_PAGE: "HOSTED_PAGE";
    }>>;
}, z.core.$strip>;
type BillingCheckoutMutationDefinition = z.infer<typeof BillingCheckoutMutationSchemaDefinition>;
export interface BillingCheckoutMutationSchemaInput extends z.input<typeof BillingCheckoutMutationSchemaDefinition> {
}
/**
 * Caller-selected plan and Checkout presentation for server-owned Checkout creation.
 *
 * @openapiSchema BillingCheckoutMutation
 * @contractShape billing.checkout-mutation
 * @contractRole canonical
 */
export declare const BillingCheckoutMutationSchema: z.ZodType<BillingCheckoutMutationDefinition, BillingCheckoutMutationSchemaInput>;
export type BillingCheckoutMutation = z.infer<typeof BillingCheckoutMutationSchema>;
export {};
