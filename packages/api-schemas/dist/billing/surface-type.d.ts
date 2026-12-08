import { z } from "zod/v4";
/**
 * Product surface where a sellable billing plan variant is displayed.
 *
 * @openapiSchema BillingSurfaceType
 * @endpoint GET /v1/billing/plans
 * @usedBySchema BillingCatalogPlanSchema
 * @contractShape billing.surface-type
 * @contractRole canonical
 */
export declare const BillingSurfaceTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    APPLE_APP: "APPLE_APP";
    DATA_ROOMS: "DATA_ROOMS";
    HOMEPAGE: "HOMEPAGE";
    LANDING_PAGE: "LANDING_PAGE";
    MCP_CLI: "MCP_CLI";
    ONBOARDING_TRIAL: "ONBOARDING_TRIAL";
    PRICING_PAGE: "PRICING_PAGE";
    SETTINGS_PICKER: "SETTINGS_PICKER";
}>, z.ZodString]> & {
    enum: {
        APPLE_APP: "APPLE_APP";
        DATA_ROOMS: "DATA_ROOMS";
        HOMEPAGE: "HOMEPAGE";
        LANDING_PAGE: "LANDING_PAGE";
        MCP_CLI: "MCP_CLI";
        ONBOARDING_TRIAL: "ONBOARDING_TRIAL";
        PRICING_PAGE: "PRICING_PAGE";
        SETTINGS_PICKER: "SETTINGS_PICKER";
    };
};
export type BillingSurfaceType = z.infer<typeof BillingSurfaceTypeSchema>;
//# sourceMappingURL=surface-type.d.ts.map