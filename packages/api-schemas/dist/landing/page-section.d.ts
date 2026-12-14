import { z } from "zod/v4";
declare const LandingPageSectionSchemaDefinition: z.ZodObject<{
    ctaHref: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ctaLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    heading: z.ZodString;
    slotKey: z.ZodString;
    subtext: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type LandingPageSectionDefinition = z.infer<typeof LandingPageSectionSchemaDefinition>;
export interface LandingPageSectionSchemaInput extends z.input<typeof LandingPageSectionSchemaDefinition> {
}
/**
 * Editable heading, subtext, and optional action for one page section slot.
 *
 * @openapiSchema LandingPageSection
 * @contractShape landing.page-section
 * @contractRole canonical
 */
export declare const LandingPageSectionSchema: z.ZodType<LandingPageSectionDefinition, LandingPageSectionSchemaInput>;
export type LandingPageSection = z.infer<typeof LandingPageSectionSchema>;
export {};
