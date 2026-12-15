import { z } from "zod/v4";
/**
 * Optional UTM campaign, content, or term selectors routing ad traffic to a variant.
 *
 * @openapiSchema LandingPageUtmMatch
 * @contractShape landing.page-utm-match
 * @contractRole canonical
 */
export declare const LandingPageUtmMatchSchema: z.ZodObject<{
    utmCampaign: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    utmContent: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    utmTerm: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface LandingPageUtmMatchSchemaInput extends z.input<typeof LandingPageUtmMatchSchema> {
}
export type LandingPageUtmMatch = z.infer<typeof LandingPageUtmMatchSchema>;
