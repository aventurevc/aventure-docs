import { z } from "zod/v4";
declare const IncomingUpdateSubmitSchemaDefinition: z.ZodObject<{
    existingDocumentId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    expectedRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    inlineFile: z.ZodOptional<z.ZodArray<z.ZodObject<{
        contentBase64: z.ZodString;
        filename: z.ZodString;
        mediaType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    linkAttachment: z.ZodOptional<z.ZodArray<z.ZodType<{
        itemId?: string | null | undefined;
        label?: string | null | undefined;
        note?: string | null | undefined;
        url: string;
    }, import("../portfolio/update-link-attachment.ts").PortfolioUpdateLinkAttachmentSchemaInput, z.core.$ZodTypeInternals<{
        itemId?: string | null | undefined;
        label?: string | null | undefined;
        note?: string | null | undefined;
        url: string;
    }, import("../portfolio/update-link-attachment.ts").PortfolioUpdateLinkAttachmentSchemaInput>>>>;
    note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    value: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>>;
}, z.core.$strip>;
type IncomingUpdateSubmitDefinition = z.infer<typeof IncomingUpdateSubmitSchemaDefinition>;
export interface IncomingUpdateSubmitSchemaInput extends z.input<typeof IncomingUpdateSubmitSchemaDefinition> {
}
/**
 * @openapiSchema IncomingUpdateSubmit
 * @contractShape incoming.update-submit
 * @contractRole canonical
 */
export declare const IncomingUpdateSubmitSchema: z.ZodType<IncomingUpdateSubmitDefinition, IncomingUpdateSubmitSchemaInput>;
export type IncomingUpdateSubmit = z.infer<typeof IncomingUpdateSubmitSchema>;
export {};
