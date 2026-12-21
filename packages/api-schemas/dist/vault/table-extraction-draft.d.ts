import { z } from "zod/v4";
declare const VaultTableExtractionDraftSchemaDefinition: z.ZodObject<{
    field: z.ZodArray<z.ZodType<{
        columnKey: string;
        confidence: string;
        sourceExcerpt?: string | null | undefined;
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-extraction-field.ts").VaultTableExtractionFieldSchemaInput, z.core.$ZodTypeInternals<{
        columnKey: string;
        confidence: string;
        sourceExcerpt?: string | null | undefined;
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-extraction-field.ts").VaultTableExtractionFieldSchemaInput>>>;
    filename: z.ZodString;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    tableId: z.ZodUUID;
}, z.core.$strip>;
type VaultTableExtractionDraftDefinition = z.infer<typeof VaultTableExtractionDraftSchemaDefinition>;
export interface VaultTableExtractionDraftSchemaInput extends z.input<typeof VaultTableExtractionDraftSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableExtractionDraft
 * @contractShape vault.table-extraction-draft
 * @contractRole canonical
 */
export declare const VaultTableExtractionDraftSchema: z.ZodType<VaultTableExtractionDraftDefinition, VaultTableExtractionDraftSchemaInput>;
export type VaultTableExtractionDraft = z.infer<typeof VaultTableExtractionDraftSchema>;
export {};
