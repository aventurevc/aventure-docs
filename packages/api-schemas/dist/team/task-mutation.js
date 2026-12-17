// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultFileRequestStatusSchema } from "../vault/file-request-status.js";
import { VaultTableColumnInputSchema } from "../vault/table-column-input.js";
const TeamTaskMutationSchemaDefinition = z.object({
    allowedExtension: z.array(z.string()).max(50).nullish(),
    column: z.array(VaultTableColumnInputSchema).nullish(),
    defaultCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    expectedUpdatedAt: z.iso.datetime({ offset: true }).nullish(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    folderId: z.uuid().nullish(),
    instructions: z.string().max(4000).nullish(),
    maxFileBytes: z.number().int().nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    requiresEmailOtp: z.boolean().nullish(),
    status: VaultFileRequestStatusSchema.nullish(),
    tableId: z.uuid().nullish(),
    title: z.string().max(255).nullish(),
});
/**
 * @openapiSchema TeamTaskMutation
 * @contractShape team.task-mutation
 * @contractRole canonical
 */
export const TeamTaskMutationSchema = TeamTaskMutationSchemaDefinition;
