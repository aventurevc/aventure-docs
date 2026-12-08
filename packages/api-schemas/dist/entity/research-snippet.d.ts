import { z } from "zod/v4";
/**
 * Persisted research snippet row for one entity.
 *
 * @openapiSchema EntityResearchSnippet
 * @contractShape entity.research-snippet
 * @contractRole canonical
 */
export declare const EntityResearchSnippetSchema: z.ZodObject<{
    compliance: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        characterCount: z.ZodInt;
        meetsRequirements: z.ZodBoolean;
        violation: z.ZodArray<z.ZodString>;
        wordCount: z.ZodInt;
    }, z.core.$strip>>>;
    entityId: z.ZodUUID;
    id: z.ZodInt;
    isCurrent: z.ZodOptional<z.ZodBoolean>;
    isPrimary: z.ZodOptional<z.ZodBoolean>;
    publicSource: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        recordedAt: z.ZodISODateTime;
        sourceDetail: z.ZodString;
    }, z.core.$strip>>>;
    text: z.ZodString;
    textType: z.ZodString;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    visible: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export interface EntityResearchSnippetSchemaInput extends z.input<typeof EntityResearchSnippetSchema> {
}
export type EntityResearchSnippet = z.infer<typeof EntityResearchSnippetSchema>;
