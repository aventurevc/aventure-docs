import { z } from "zod/v4";
declare const VaultDocumentVersionSchemaDefinition: z.ZodObject<{
    acceptedAt: z.ZodISODateTime;
    byteCount: z.ZodNumber;
    documentId: z.ZodUUID;
    id: z.ZodUUID;
    orientationOverride: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        landscape: "landscape";
        portrait: "portrait";
    }>>>;
    published: z.ZodBoolean;
    sequence: z.ZodInt;
    suppliedFilename: z.ZodString;
    suppliedMediaType: z.ZodString;
}, z.core.$strip>;
type VaultDocumentVersionDefinition = z.infer<typeof VaultDocumentVersionSchemaDefinition>;
export interface VaultDocumentVersionSchemaInput extends z.input<typeof VaultDocumentVersionSchemaDefinition> {
}
/**
 * @openapiSchema VaultDocumentVersion
 * @contractShape vault.document-version
 * @contractRole canonical
 */
export declare const VaultDocumentVersionSchema: z.ZodType<VaultDocumentVersionDefinition, VaultDocumentVersionSchemaInput>;
export type VaultDocumentVersion = z.infer<typeof VaultDocumentVersionSchema>;
export {};
