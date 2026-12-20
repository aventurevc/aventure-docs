import { z } from "zod/v4";
declare const BlobResourceContentsSchemaDefinition: z.ZodObject<{
    _meta: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    blob: z.ZodOptional<z.ZodString>;
    mimeType: z.ZodOptional<z.ZodString>;
    uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
type BlobResourceContentsDefinition = z.infer<typeof BlobResourceContentsSchemaDefinition>;
export interface BlobResourceContentsSchemaInput extends z.input<typeof BlobResourceContentsSchemaDefinition> {
}
/**
 * @openapiSchema BlobResourceContents
 * @contractShape blob.resource-contents
 * @contractRole canonical
 * @ownerModule blob/resource-contents.ts
 */
export declare const BlobResourceContentsSchema: z.ZodType<BlobResourceContentsDefinition, BlobResourceContentsSchemaInput>;
export type BlobResourceContents = z.infer<typeof BlobResourceContentsSchema>;
export {};
