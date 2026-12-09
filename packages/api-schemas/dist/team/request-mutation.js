// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultFileRequestStatusSchema } from "../vault/file-request-status.js";
const TeamRequestMutationSchemaDefinition = z.object({
    allowedExtension: z.array(z.string()).max(50).nullish(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    expectedUpdatedAt: z.iso.datetime({ offset: true }).nullish(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    folderId: z.uuid().nullish(),
    instructions: z.string().max(4000).nullish(),
    maxFileBytes: z.number().int().nullish(),
    maxSubmissions: z.int().nullish(),
    overdueReminderIntervalDay: z.int().min(1).max(60).nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    reminderOffsetDay: z.int().min(1).max(60).nullish(),
    replyToEmail: z.email().max(320).nullish(),
    requiresEmailOtp: z.boolean().nullish(),
    roomId: z.uuid().nullish(),
    senderName: z.string().max(120).nullish(),
    senderTitle: z.string().max(120).nullish(),
    status: VaultFileRequestStatusSchema.nullish(),
    title: z.string().max(255).nullish(),
});
/**
 * @openapiSchema TeamRequestMutation
 * @contractShape team.request-mutation
 * @contractRole canonical
 */
export const TeamRequestMutationSchema = TeamRequestMutationSchemaDefinition;
