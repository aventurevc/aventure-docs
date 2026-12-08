import { z } from "zod/v4";
declare const PersonEnrichmentPromptSchemaDefinition: z.ZodObject<{
    userPrompt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PersonEnrichmentPromptDefinition = z.infer<typeof PersonEnrichmentPromptSchemaDefinition>;
export interface PersonEnrichmentPromptSchemaInput extends z.input<typeof PersonEnrichmentPromptSchemaDefinition> {
}
/**
 * Optional steering prompt for one person enrichment run
 *
 * @openapiSchema PersonEnrichmentPrompt
 * @contractShape person.enrichment-prompt
 * @contractRole canonical
 */
export declare const PersonEnrichmentPromptSchema: z.ZodType<PersonEnrichmentPromptDefinition, PersonEnrichmentPromptSchemaInput>;
export type PersonEnrichmentPrompt = z.infer<typeof PersonEnrichmentPromptSchema>;
export {};
