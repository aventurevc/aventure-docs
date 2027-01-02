import { z } from "zod/v4";
declare const VaultTableEntryMutationSchemaDefinition: z.ZodObject<{
    createOnly: z.ZodOptional<z.ZodBoolean>;
    expectedEntryId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    expectedRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodKey: z.ZodString;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    portfolioCompanyId: z.ZodUUID;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sourceType: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>;
    value: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
}, z.core.$strip>;
type VaultTableEntryMutationDefinition = z.infer<typeof VaultTableEntryMutationSchemaDefinition>;
export interface VaultTableEntryMutationSchemaInput extends z.input<typeof VaultTableEntryMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableEntryMutation
 * @contractShape vault.table-entry-mutation
 * @contractRole canonical
 */
export declare const VaultTableEntryMutationSchema: z.ZodType<VaultTableEntryMutationDefinition, VaultTableEntryMutationSchemaInput>;
export type VaultTableEntryMutation = z.infer<typeof VaultTableEntryMutationSchema>;
export {};
