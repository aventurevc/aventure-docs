import { z } from "zod/v4";
/**
 * Character and word counts for the text, and whether it meets its text type's rules (word and character limits and paragraph shape). violation lists each unmet rule and is empty when the text meets them all.
 *
 * @openapiSchema ContentCompliance
 * @contractShape content.compliance
 * @contractRole canonical
 */
export declare const ContentComplianceSchema: z.ZodObject<{
    characterCount: z.ZodInt;
    meetsRequirements: z.ZodBoolean;
    violation: z.ZodArray<z.ZodString>;
    wordCount: z.ZodInt;
}, z.core.$strip>;
export interface ContentComplianceSchemaInput extends z.input<typeof ContentComplianceSchema> {
}
export type ContentCompliance = z.infer<typeof ContentComplianceSchema>;
