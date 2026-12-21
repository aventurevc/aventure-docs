import { z } from "zod/v4";
declare const VaultDataRoomMutationSchemaDefinition: z.ZodObject<{
    copyMemberGrant: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    copyVisitorGroupPermission: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    formTemplateFolderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    indexNumberingMode: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        FLAT: "FLAT";
        HIERARCHICAL: "HIERARCHICAL";
        NONE: "NONE";
    }>, z.ZodString]> & {
        enum: {
            FLAT: "FLAT";
            HIERARCHICAL: "HIERARCHICAL";
            NONE: "NONE";
        };
    }>>;
    initializeFormFolders: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isTemplate: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    signedFormFolderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    templateSourceRoomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type VaultDataRoomMutationDefinition = z.infer<typeof VaultDataRoomMutationSchemaDefinition>;
export interface VaultDataRoomMutationSchemaInput extends z.input<typeof VaultDataRoomMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultDataRoomMutation
 * @contractShape vault.data-room-mutation
 * @contractRole canonical
 */
export declare const VaultDataRoomMutationSchema: z.ZodType<VaultDataRoomMutationDefinition, VaultDataRoomMutationSchemaInput>;
export type VaultDataRoomMutation = z.infer<typeof VaultDataRoomMutationSchema>;
export {};
