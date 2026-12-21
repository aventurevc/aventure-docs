// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestRecipientStatusSchema } from "../team/request-recipient-status.js";
const IncomingUpdateSchemaDefinition = z.object({
    companyName: z.string(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    recipientId: z.uuid(),
    requesterLogoPath: z.string().nullish(),
    requesterName: z.string(),
    revision: z.int(),
    status: TeamRequestRecipientStatusSchema,
    submittedAt: z.iso.datetime({ offset: true }).nullish(),
    title: z.string(),
    updateId: z.uuid(),
});
/**
 * @openapiSchema IncomingUpdate
 * @contractShape incoming.update
 * @contractRole canonical
 */
export const IncomingUpdateSchema = IncomingUpdateSchemaDefinition;
