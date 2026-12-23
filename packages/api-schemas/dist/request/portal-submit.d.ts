import { z } from "zod/v4";
declare const RequestPortalSubmitSchemaDefinition: z.ZodObject<{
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
    }, import("../team/request-link-attachment.ts").TeamRequestLinkAttachmentSchemaInput, z.core.$ZodTypeInternals<{
        itemId?: string | null | undefined;
        label?: string | null | undefined;
        note?: string | null | undefined;
        url: string;
    }, import("../team/request-link-attachment.ts").TeamRequestLinkAttachmentSchemaInput>>>>;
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
type RequestPortalSubmitDefinition = z.infer<typeof RequestPortalSubmitSchemaDefinition>;
export interface RequestPortalSubmitSchemaInput extends z.input<typeof RequestPortalSubmitSchemaDefinition> {
}
/**
 * @openapiSchema RequestPortalSubmit
 * @contractShape request.portal-submit
 * @contractRole canonical
 */
export declare const RequestPortalSubmitSchema: z.ZodType<RequestPortalSubmitDefinition, RequestPortalSubmitSchemaInput>;
export type RequestPortalSubmit = z.infer<typeof RequestPortalSubmitSchema>;
/**
 * @deprecated Use RequestPortalSubmitSchema instead.
 * @openapiSchema RequestPortalSubmit
 * @contractShape request.portal-submit
 * @contractRole projection
 */
export { RequestPortalSubmitSchema as IncomingUpdateSubmitSchema, type RequestPortalSubmit as IncomingUpdateSubmit, type RequestPortalSubmitSchemaInput as IncomingUpdateSubmitSchemaInput, };
