import { z } from "zod/v4";
declare const VaultTableParsedFileSchemaDefinition: z.ZodObject<{
    filename: z.ZodString;
    match: z.ZodArray<z.ZodType<{
        columnKey: string;
        matchedHeader: string;
        normalizedCell: {
            specialOption?: string | null | undefined;
            value?: string | null | undefined;
        };
        rawValue: string;
    }, import("./table-parsed-column-match.ts").VaultTableParsedColumnMatchSchemaInput, z.core.$ZodTypeInternals<{
        columnKey: string;
        matchedHeader: string;
        normalizedCell: {
            specialOption?: string | null | undefined;
            value?: string | null | undefined;
        };
        rawValue: string;
    }, import("./table-parsed-column-match.ts").VaultTableParsedColumnMatchSchemaInput>>>;
    mediaType: z.ZodString;
    proposedValue: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sheet: z.ZodArray<z.ZodType<{
        header: string[];
        name: string;
        row: string[][];
        truncated: boolean;
    }, import("./table-parsed-sheet.ts").VaultTableParsedSheetSchemaInput, z.core.$ZodTypeInternals<{
        header: string[];
        name: string;
        row: string[][];
        truncated: boolean;
    }, import("./table-parsed-sheet.ts").VaultTableParsedSheetSchemaInput>>>;
    tableId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    textChunk: z.ZodArray<z.ZodType<{
        content: string;
        pageNumber: number;
        sectionLabel?: string | null | undefined;
    }, import("./table-parsed-chunk.ts").VaultTableParsedChunkSchemaInput, z.core.$ZodTypeInternals<{
        content: string;
        pageNumber: number;
        sectionLabel?: string | null | undefined;
    }, import("./table-parsed-chunk.ts").VaultTableParsedChunkSchemaInput>>>;
    unmatchedColumnKey: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type VaultTableParsedFileDefinition = z.infer<typeof VaultTableParsedFileSchemaDefinition>;
export interface VaultTableParsedFileSchemaInput extends z.input<typeof VaultTableParsedFileSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableParsedFile
 * @contractShape vault.table-parsed-file
 * @contractRole canonical
 */
export declare const VaultTableParsedFileSchema: z.ZodType<VaultTableParsedFileDefinition, VaultTableParsedFileSchemaInput>;
export type VaultTableParsedFile = z.infer<typeof VaultTableParsedFileSchema>;
export {};
