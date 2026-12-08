import { z } from "zod/v4";
/**
 * Kind of value a research detail holds
 *
 * @openapiSchema EntityResearchValueType
 * @contractShape entity.research-value-type
 * @contractRole canonical
 */
export declare const EntityResearchValueTypeSchema: z.ZodEnum<{
    date: "date";
    monetary: "monetary";
    numeric: "numeric";
    percentage: "percentage";
    text: "text";
}>;
export type EntityResearchValueType = z.infer<typeof EntityResearchValueTypeSchema>;
