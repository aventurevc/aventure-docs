import { z } from "zod/v4";
declare const TeamRequestAttachmentSchemaDefinition: z.ZodObject<{
    attachmentType: z.ZodUnion<readonly [z.ZodEnum<{
        FILE: "FILE";
        URL: "URL";
    }>, z.ZodString]> & {
        enum: {
            FILE: "FILE";
            URL: "URL";
        };
    };
    createdAt: z.ZodISODateTime;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    filename: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    itemId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    recipientId: z.ZodUUID;
    submissionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    urlLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    urlValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamRequestAttachmentDefinition = z.infer<typeof TeamRequestAttachmentSchemaDefinition>;
export interface TeamRequestAttachmentSchemaInput extends z.input<typeof TeamRequestAttachmentSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestAttachment
 * @contractShape team.request-attachment
 * @contractRole canonical
 */
export declare const TeamRequestAttachmentSchema: z.ZodType<TeamRequestAttachmentDefinition, TeamRequestAttachmentSchemaInput>;
export type TeamRequestAttachment = z.infer<typeof TeamRequestAttachmentSchema>;
/**
 * @deprecated Use TeamRequestAttachmentSchema instead.
 * @openapiSchema TeamRequestAttachment
 * @contractShape team.request-attachment
 * @contractRole projection
 */
export { TeamRequestAttachmentSchema as PortfolioUpdateAttachmentSchema, type TeamRequestAttachment as PortfolioUpdateAttachment, type TeamRequestAttachmentSchemaInput as PortfolioUpdateAttachmentSchemaInput, };
