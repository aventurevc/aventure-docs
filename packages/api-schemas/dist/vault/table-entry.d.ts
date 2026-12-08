import { z } from "zod/v4";
declare const VaultTableEntrySchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    fileRequestId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    id: z.ZodUUID;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodKey: z.ZodString;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    portfolioCompanyId: z.ZodUUID;
    portfolioCompanyName: z.ZodString;
    portfolioCompanyWebsite: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    recipientId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    revision: z.ZodInt;
    sourceType: z.ZodUnion<readonly [z.ZodEnum<{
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
    tableId: z.ZodUUID;
    teamId: z.ZodUUID;
    updatedAt: z.ZodISODateTime;
    value: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
}, z.core.$strip>;
type VaultTableEntryDefinition = z.infer<typeof VaultTableEntrySchemaDefinition>;
export interface VaultTableEntrySchemaInput extends z.input<typeof VaultTableEntrySchemaDefinition> {
}
/**
 * @openapiSchema VaultTableEntry
 * @endpoint GET /v1/tables/{tableId}/entries
 * @endpoint PUT /v1/tables/{tableId}/entries
 * @contractShape vault.table-entry
 * @contractRole canonical
 */
export declare const VaultTableEntrySchema: z.ZodType<VaultTableEntryDefinition, VaultTableEntrySchemaInput>;
export type VaultTableEntry = z.infer<typeof VaultTableEntrySchema>;
export {};
//# sourceMappingURL=table-entry.d.ts.map