import { z } from "zod/v4";
declare const IncomingUpdateDraftMutationSchemaDefinition: z.ZodObject<{
    expectedRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    linkAttachment: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        itemId?: string | null | undefined;
        label?: string | null | undefined;
        note?: string | null | undefined;
        url: string;
    }, import("../portfolio/update-link-attachment.ts").PortfolioUpdateLinkAttachmentSchemaInput, z.core.$ZodTypeInternals<{
        itemId?: string | null | undefined;
        label?: string | null | undefined;
        note?: string | null | undefined;
        url: string;
    }, import("../portfolio/update-link-attachment.ts").PortfolioUpdateLinkAttachmentSchemaInput>>>>>;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    value: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
}, z.core.$strip>;
type IncomingUpdateDraftMutationDefinition = z.infer<typeof IncomingUpdateDraftMutationSchemaDefinition>;
export interface IncomingUpdateDraftMutationSchemaInput extends z.input<typeof IncomingUpdateDraftMutationSchemaDefinition> {
}
/**
 * @openapiSchema IncomingUpdateDraftMutation
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @contractShape incoming.update-draft-mutation
 * @contractRole canonical
 */
export declare const IncomingUpdateDraftMutationSchema: z.ZodType<IncomingUpdateDraftMutationDefinition, IncomingUpdateDraftMutationSchemaInput>;
export type IncomingUpdateDraftMutation = z.infer<typeof IncomingUpdateDraftMutationSchema>;
export {};
//# sourceMappingURL=update-draft-mutation.d.ts.map