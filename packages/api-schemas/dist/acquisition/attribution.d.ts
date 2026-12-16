import { z } from "zod/v4";
/**
 * Optional first-party paid and organic acquisition attribution captured from visitor landing, UTM parameters, ad click identifiers, and US CCPA ad opt-out preference.
 *
 * @openapiSchema AcquisitionAttribution
 * @contractShape acquisition.attribution
 * @contractRole canonical
 */
export declare const AcquisitionAttributionSchema: z.ZodObject<{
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
}, z.core.$strip>;
export interface AcquisitionAttributionSchemaInput extends z.input<typeof AcquisitionAttributionSchema> {
}
export type AcquisitionAttribution = z.infer<typeof AcquisitionAttributionSchema>;
