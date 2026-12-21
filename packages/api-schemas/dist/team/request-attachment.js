// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestSlotTypeSchema } from "./request-slot-type.js";
const TeamRequestAttachmentSchemaDefinition = z.object({
    attachmentType: TeamRequestSlotTypeSchema,
    createdAt: z.iso.datetime({ offset: true }),
    documentId: z.uuid().nullish(),
    filename: z.string().nullish(),
    id: z.uuid(),
    itemId: z.uuid().nullish(),
    note: z.string().nullish(),
    recipientId: z.uuid(),
    submissionId: z.uuid().nullish(),
    urlLabel: z.string().nullish(),
    urlValue: z.string().nullish(),
});
/**
 * @openapiSchema TeamRequestAttachment
 * @contractShape team.request-attachment
 * @contractRole canonical
 */
export const TeamRequestAttachmentSchema = TeamRequestAttachmentSchemaDefinition;
/**
 * @deprecated Use TeamRequestAttachmentSchema instead.
 * @openapiSchema TeamRequestAttachment
 * @contractShape team.request-attachment
 * @contractRole projection
 */
export { TeamRequestAttachmentSchema as PortfolioUpdateAttachmentSchema, };
