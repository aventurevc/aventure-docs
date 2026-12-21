import { z } from "zod/v4";
declare const CompanyCoverageSchemaDefinition: z.ZodObject<{
    note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    notificationEmail: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    url: z.ZodString;
}, z.core.$strip>;
type CompanyCoverageDefinition = z.infer<typeof CompanyCoverageSchemaDefinition>;
export interface CompanyCoverageSchemaInput extends z.input<typeof CompanyCoverageSchemaDefinition> {
}
/**
 * Request to add a company aVenture does not cover yet; aVenture records it as a contact-form submission for manual review and never starts research from it.
 *
 * @openapiSchema CompanyCoverageRequest
 * @contractShape company.coverage
 * @contractRole canonical
 */
export declare const CompanyCoverageSchema: z.ZodType<CompanyCoverageDefinition, CompanyCoverageSchemaInput>;
export type CompanyCoverage = z.infer<typeof CompanyCoverageSchema>;
export {};
