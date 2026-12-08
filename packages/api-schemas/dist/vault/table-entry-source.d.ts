import { z } from "zod/v4";
/**
 * Origin channel that wrote this table entry.
 *
 * @openapiSchema VaultTableEntrySource
 * @endpoint GET /v1/tables/{tableId}/entries
 * @endpoint PUT /v1/tables/{tableId}/entries
 * @usedBySchema VaultTableEntryMutationSchema
 * @usedBySchema VaultTableEntrySchema
 * @contractShape vault.table-entry-source
 * @contractRole canonical
 */
export declare const VaultTableEntrySourceSchema: z.ZodUnion<readonly [z.ZodEnum<{
    API: "API";
    IMPORT: "IMPORT";
    MANUAL: "MANUAL";
    PORTAL: "PORTAL";
}>, z.ZodString]> & {
    enum: {
        API: "API";
        IMPORT: "IMPORT";
        MANUAL: "MANUAL";
        PORTAL: "PORTAL";
    };
};
export type VaultTableEntrySource = z.infer<typeof VaultTableEntrySourceSchema>;
//# sourceMappingURL=table-entry-source.d.ts.map