import { z } from "zod/v4";
declare const VaultRoomIndexExportSchemaDefinition: z.ZodObject<{
    entry: z.ZodArray<z.ZodType<{
        canDownload?: boolean | null | undefined;
        canPrint?: boolean | null | undefined;
        createdAt: string;
        depth: number;
        documentHidden?: boolean | null | undefined;
        documentId?: string | null | undefined;
        downloadOnly?: boolean | null | undefined;
        embeddingStatus?: string | null | undefined;
        entryType: string;
        externalUrl?: string | null | undefined;
        hidden: boolean;
        id: string;
        indexLabel?: string | null | undefined;
        name: string;
        parentFolderId?: string | null | undefined;
        published?: boolean | null | undefined;
        signable?: boolean | null | undefined;
        sortOrder: number;
        updatedAt: string;
        watermarkOverride?: boolean | null | undefined;
    }, import("./room-index-entry.ts").VaultRoomIndexEntrySchemaInput, z.core.$ZodTypeInternals<{
        canDownload?: boolean | null | undefined;
        canPrint?: boolean | null | undefined;
        createdAt: string;
        depth: number;
        documentHidden?: boolean | null | undefined;
        documentId?: string | null | undefined;
        downloadOnly?: boolean | null | undefined;
        embeddingStatus?: string | null | undefined;
        entryType: string;
        externalUrl?: string | null | undefined;
        hidden: boolean;
        id: string;
        indexLabel?: string | null | undefined;
        name: string;
        parentFolderId?: string | null | undefined;
        published?: boolean | null | undefined;
        signable?: boolean | null | undefined;
        sortOrder: number;
        updatedAt: string;
        watermarkOverride?: boolean | null | undefined;
    }, import("./room-index-entry.ts").VaultRoomIndexEntrySchemaInput>>>;
    generatedAt: z.ZodISODateTime;
    indexNumberingMode: z.ZodUnion<readonly [z.ZodEnum<{
        FLAT: "FLAT";
        HIERARCHICAL: "HIERARCHICAL";
        NONE: "NONE";
    }>, z.ZodString]> & {
        enum: {
            FLAT: "FLAT";
            HIERARCHICAL: "HIERARCHICAL";
            NONE: "NONE";
        };
    };
    roomId: z.ZodUUID;
    roomName: z.ZodString;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        FROZEN: "FROZEN";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            ARCHIVED: "ARCHIVED";
            FROZEN: "FROZEN";
        };
    };
    vaultId: z.ZodUUID;
}, z.core.$strip>;
type VaultRoomIndexExportDefinition = z.infer<typeof VaultRoomIndexExportSchemaDefinition>;
export interface VaultRoomIndexExportSchemaInput extends z.input<typeof VaultRoomIndexExportSchemaDefinition> {
}
/**
 * @openapiSchema VaultRoomIndexExport
 * @contractShape vault.room-index-export
 * @contractRole canonical
 */
export declare const VaultRoomIndexExportSchema: z.ZodType<VaultRoomIndexExportDefinition, VaultRoomIndexExportSchemaInput>;
export type VaultRoomIndexExport = z.infer<typeof VaultRoomIndexExportSchema>;
export {};
