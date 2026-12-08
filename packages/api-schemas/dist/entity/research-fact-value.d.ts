import { z } from "zod/v4";
declare const EntityResearchFactValueSchemaDefinition: z.ZodObject<{
    asOfDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currentEligible: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    dataConfidence: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        high: "high";
        low: "low";
        medium: "medium";
    }>>>;
    dateValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    decimalValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    measurementBasis: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    numericValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    referenceValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    reportingScope: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    textValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    valueType: z.ZodEnum<{
        date: "date";
        monetary: "monetary";
        numeric: "numeric";
        percentage: "percentage";
        text: "text";
    }>;
}, z.core.$strip>;
type EntityResearchFactValueDefinition = z.infer<typeof EntityResearchFactValueSchemaDefinition>;
export interface EntityResearchFactValueSchemaInput extends z.input<typeof EntityResearchFactValueSchemaDefinition> {
}
/**
 * A typed research fact value, nested under the entity's research fields
 *
 * @openapiSchema EntityResearchFactValue
 * @contractShape entity.research-fact-value
 * @contractRole canonical
 */
export declare const EntityResearchFactValueSchema: z.ZodType<EntityResearchFactValueDefinition, EntityResearchFactValueSchemaInput>;
export type EntityResearchFactValue = z.infer<typeof EntityResearchFactValueSchema>;
export {};
