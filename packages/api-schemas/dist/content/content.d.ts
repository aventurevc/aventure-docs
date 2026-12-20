import { z } from "zod/v4";
declare const ContentSchemaDefinition: z.ZodObject<{
    type: z.ZodString;
}, z.core.$strip>;
type ContentDefinition = z.infer<typeof ContentSchemaDefinition>;
export interface ContentSchemaInput extends z.input<typeof ContentSchemaDefinition> {
}
/**
 * @openapiSchema Content
 * @contractShape content.content
 * @contractRole canonical
 * @ownerModule content/content.ts
 */
export declare const ContentSchema: z.ZodType<ContentDefinition, ContentSchemaInput>;
export type Content = z.infer<typeof ContentSchema>;
export {};
