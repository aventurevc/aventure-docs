import { z } from "zod/v4";
/**
 * Editable heading, subtext, and destination for the conversion module.
 *
 * @openapiSchema LandingPageConversion
 * @contractShape landing.page-conversion
 * @contractRole canonical
 */
export declare const LandingPageConversionSchema: z.ZodObject<{
    destination: z.ZodString;
    heading: z.ZodString;
    subtext: z.ZodString;
}, z.core.$strip>;
export interface LandingPageConversionSchemaInput extends z.input<typeof LandingPageConversionSchema> {
}
export type LandingPageConversion = z.infer<typeof LandingPageConversionSchema>;
