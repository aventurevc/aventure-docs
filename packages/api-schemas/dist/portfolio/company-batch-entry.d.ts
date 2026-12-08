import { z } from "zod/v4";
declare const PortfolioCompanyBatchEntrySchemaDefinition: z.ZodObject<{
    cohort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contactEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contactName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contactRoleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    stage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioCompanyBatchEntryDefinition = z.infer<typeof PortfolioCompanyBatchEntrySchemaDefinition>;
export interface PortfolioCompanyBatchEntrySchemaInput extends z.input<typeof PortfolioCompanyBatchEntrySchemaDefinition> {
}
/**
 * @openapiSchema PortfolioCompanyBatchEntry
 * @contractShape portfolio.company-batch-entry
 * @contractRole canonical
 */
export declare const PortfolioCompanyBatchEntrySchema: z.ZodType<PortfolioCompanyBatchEntryDefinition, PortfolioCompanyBatchEntrySchemaInput>;
export type PortfolioCompanyBatchEntry = z.infer<typeof PortfolioCompanyBatchEntrySchema>;
export {};
