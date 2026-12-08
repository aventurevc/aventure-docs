import { z } from "zod/v4";
declare const SharedSearchListSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    id: z.ZodUUID;
    query: z.ZodString;
    slug: z.ZodString;
}, z.core.$strip>;
type SharedSearchListDefinition = z.infer<typeof SharedSearchListSchemaDefinition>;
export interface SharedSearchListSchemaInput extends z.input<typeof SharedSearchListSchemaDefinition> {
}
/**
 * Public search publication metadata.
 *
 * @openapiSchema SharedSearchList
 * @contractShape shared.search-list
 * @contractRole canonical
 */
export declare const SharedSearchListSchema: z.ZodType<SharedSearchListDefinition, SharedSearchListSchemaInput>;
export type SharedSearchList = z.infer<typeof SharedSearchListSchema>;
export {};
