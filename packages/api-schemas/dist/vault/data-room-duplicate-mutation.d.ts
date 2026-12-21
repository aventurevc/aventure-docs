import { z } from "zod/v4";
declare const VaultDataRoomDuplicateMutationSchemaDefinition: z.ZodObject<{
    copyMemberGrant: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    copyVisitorGroupPermission: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isTemplate: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultDataRoomDuplicateMutationDefinition = z.infer<typeof VaultDataRoomDuplicateMutationSchemaDefinition>;
export interface VaultDataRoomDuplicateMutationSchemaInput extends z.input<typeof VaultDataRoomDuplicateMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultDataRoomDuplicateMutation
 * @contractShape vault.data-room-duplicate-mutation
 * @contractRole canonical
 */
export declare const VaultDataRoomDuplicateMutationSchema: z.ZodType<VaultDataRoomDuplicateMutationDefinition, VaultDataRoomDuplicateMutationSchemaInput>;
export type VaultDataRoomDuplicateMutation = z.infer<typeof VaultDataRoomDuplicateMutationSchema>;
export {};
