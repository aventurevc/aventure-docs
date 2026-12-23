import { z } from "zod/v4";
declare const TeamRequestLinkAttachmentSchemaDefinition: z.ZodObject<{
    itemId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    url: z.ZodString;
}, z.core.$strip>;
type TeamRequestLinkAttachmentDefinition = z.infer<typeof TeamRequestLinkAttachmentSchemaDefinition>;
export interface TeamRequestLinkAttachmentSchemaInput extends z.input<typeof TeamRequestLinkAttachmentSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestLinkAttachmentInput
 * @contractShape team.request-link-attachment
 * @contractRole canonical
 */
export declare const TeamRequestLinkAttachmentSchema: z.ZodType<TeamRequestLinkAttachmentDefinition, TeamRequestLinkAttachmentSchemaInput>;
export type TeamRequestLinkAttachment = z.infer<typeof TeamRequestLinkAttachmentSchema>;
export {};
