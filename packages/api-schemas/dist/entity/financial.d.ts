import { z } from "zod/v4";
declare const EntityFinancialSchemaDefinition: z.ZodObject<{
    currency: z.ZodNullable<z.ZodString>;
    entityId: z.ZodUUID;
    functionalCurrency: z.ZodNullable<z.ZodString>;
    id: z.ZodInt;
    period: z.ZodString;
    revenue: z.ZodNullable<z.ZodString>;
    year: z.ZodInt;
}, z.core.$strip>;
type EntityFinancialDefinition = z.infer<typeof EntityFinancialSchemaDefinition>;
export interface EntityFinancialSchemaInput extends z.input<typeof EntityFinancialSchemaDefinition> {
}
/**
 * Stored financial facts for one exact year and period
 *
 * @openapiSchema EntityFinancial
 * @contractShape entity.financial
 * @contractRole canonical
 */
export declare const EntityFinancialSchema: z.ZodType<EntityFinancialDefinition, EntityFinancialSchemaInput>;
export type EntityFinancial = z.infer<typeof EntityFinancialSchema>;
export {};
