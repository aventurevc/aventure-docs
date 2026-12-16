import { z } from "zod/v4";
declare const VaultRoomPermissionMatrixMutationSchemaDefinition: z.ZodObject<{
    replaceAll: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    rule: z.ZodArray<z.ZodType<{
        canDownload: boolean;
        canPrint: boolean;
        canView: boolean;
        targetId: string;
        targetType: string;
        visitorGroupId: string;
        watermarkOverride?: boolean | null | undefined;
    }, import("./room-permission-rule.ts").VaultRoomPermissionRuleSchemaInput, z.core.$ZodTypeInternals<{
        canDownload: boolean;
        canPrint: boolean;
        canView: boolean;
        targetId: string;
        targetType: string;
        visitorGroupId: string;
        watermarkOverride?: boolean | null | undefined;
    }, import("./room-permission-rule.ts").VaultRoomPermissionRuleSchemaInput>>>;
    targetId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    targetType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        DOCUMENT: "DOCUMENT";
        FOLDER: "FOLDER";
        ROOM: "ROOM";
    }>, z.ZodString]> & {
        enum: {
            DOCUMENT: "DOCUMENT";
            FOLDER: "FOLDER";
            ROOM: "ROOM";
        };
    }>>;
    visitorGroupId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type VaultRoomPermissionMatrixMutationDefinition = z.infer<typeof VaultRoomPermissionMatrixMutationSchemaDefinition>;
export interface VaultRoomPermissionMatrixMutationSchemaInput extends z.input<typeof VaultRoomPermissionMatrixMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomPermissionMatrixMutation
 * @contractShape vault.room-permission-matrix-mutation
 * @contractRole canonical
 */
export declare const VaultRoomPermissionMatrixMutationSchema: z.ZodType<VaultRoomPermissionMatrixMutationDefinition, VaultRoomPermissionMatrixMutationSchemaInput>;
export type VaultRoomPermissionMatrixMutation = z.infer<typeof VaultRoomPermissionMatrixMutationSchema>;
export {};
