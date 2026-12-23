import { z } from "zod/v4";
declare const RequestPortalDraftMutationSchemaDefinition: z.ZodObject<{
    expectedRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    linkAttachment: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        itemId?: string | null | undefined;
        label?: string | null | undefined;
        note?: string | null | undefined;
        url: string;
    }, import("../team/request-link-attachment.ts").TeamRequestLinkAttachmentSchemaInput, z.core.$ZodTypeInternals<{
        itemId?: string | null | undefined;
        label?: string | null | undefined;
        note?: string | null | undefined;
        url: string;
    }, import("../team/request-link-attachment.ts").TeamRequestLinkAttachmentSchemaInput>>>>>;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    value: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>>;
}, z.core.$strip>;
type RequestPortalDraftMutationDefinition = z.infer<typeof RequestPortalDraftMutationSchemaDefinition>;
export interface RequestPortalDraftMutationSchemaInput extends z.input<typeof RequestPortalDraftMutationSchemaDefinition> {
}
/**
 * @openapiSchema RequestPortalDraftMutation
 * @contractShape request.portal-draft-mutation
 * @contractRole canonical
 */
export declare const RequestPortalDraftMutationSchema: z.ZodType<RequestPortalDraftMutationDefinition, RequestPortalDraftMutationSchemaInput>;
export type RequestPortalDraftMutation = z.infer<typeof RequestPortalDraftMutationSchema>;
/**
 * @deprecated Use RequestPortalDraftMutationSchema instead.
 * @openapiSchema RequestPortalDraftMutation
 * @contractShape request.portal-draft-mutation
 * @contractRole projection
 */
export { RequestPortalDraftMutationSchema as IncomingUpdateDraftMutationSchema, type RequestPortalDraftMutation as IncomingUpdateDraftMutation, type RequestPortalDraftMutationSchemaInput as IncomingUpdateDraftMutationSchemaInput, };
