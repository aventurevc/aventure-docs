// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateRecipientStatusSchema } from "../portfolio/update-recipient-status.js";
import { TeamRequestModeSchema } from "../team/request-mode.js";
const RequestInboxSchemaDefinition = z.object({
    companyName: z.string(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    mode: TeamRequestModeSchema,
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    recipientId: z.uuid(),
    requesterLogoPath: z.string().nullish(),
    requesterName: z.string(),
    requestId: z.uuid(),
    /** Personal browser URL where the recipient can upload files or complete this task. */
    responseUrl: z.string().nullish(),
    revision: z.int(),
    status: PortfolioUpdateRecipientStatusSchema,
    submittedAt: z.iso.datetime({ offset: true }).nullish(),
    title: z.string(),
});
/**
 * @openapiSchema RequestInbox
 * @contractShape request.inbox
 * @contractRole canonical
 */
export const RequestInboxSchema = RequestInboxSchemaDefinition;
