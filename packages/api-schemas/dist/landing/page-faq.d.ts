import { z } from "zod/v4";
declare const LandingPageFaqSchemaDefinition: z.ZodObject<{
    answer: z.ZodString;
    billingOnly: z.ZodBoolean;
    href: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    linkLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    question: z.ZodString;
}, z.core.$strip>;
type LandingPageFaqDefinition = z.infer<typeof LandingPageFaqSchemaDefinition>;
export interface LandingPageFaqSchemaInput extends z.input<typeof LandingPageFaqSchemaDefinition> {
}
/**
 * Single question-and-answer entry on a service landing page.
 *
 * @openapiSchema LandingPageFaq
 * @contractShape landing.page-faq
 * @contractRole canonical
 */
export declare const LandingPageFaqSchema: z.ZodType<LandingPageFaqDefinition, LandingPageFaqSchemaInput>;
export type LandingPageFaq = z.infer<typeof LandingPageFaqSchema>;
export {};
