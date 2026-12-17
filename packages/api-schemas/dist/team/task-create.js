// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestRecipientAdditionSchema } from "./request-recipient-addition.js";
import { TeamRequestSlotMutationSchema } from "./request-slot-mutation.js";
import { VaultTableColumnInputSchema } from "../vault/table-column-input.js";
const TeamTaskCreateSchemaDefinition = z.object({
    /** Allowed file extensions for uploads. Empty allows every supported format. */
    allowedExtension: z.array(z.string()).max(50).optional(),
    /** Inline structured questions that create a backing form table when tableId is omitted. */
    column: z.array(VaultTableColumnInputSchema).optional(),
    /** Mint a shareable self-onboarding URL immediately on creation. Defaults to true. */
    createShareLink: z.boolean().optional(),
    defaultCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    expiresAt: z.iso.datetime({ offset: true }).nullish(),
    folderId: z.uuid().nullish(),
    /** Optional initial relationships and invitees to assign immediately as requests. */
    initialRecipient: TeamRequestRecipientAdditionSchema.nullish(),
    instructions: z.string().max(4000).nullish(),
    maxFileBytes: z.number().int().nullish(),
    periodEnd: z.iso.date().nullish(),
    periodStart: z.iso.date().nullish(),
    /** Require emailed 6-digit verification code on the task share link. Defaults to false. */
    requiresEmailOtp: z.boolean().optional(),
    roomId: z.uuid().nullish(),
    /** Deliverable FILE or URL slots requested as part of this task. */
    slot: z.array(TeamRequestSlotMutationSchema).max(100).optional(),
    tableId: z.uuid().nullish(),
    title: z.string().max(255),
});
/**
 * @openapiSchema TeamTaskCreate
 * @contractShape team.task-create
 * @contractRole canonical
 */
export const TeamTaskCreateSchema = TeamTaskCreateSchemaDefinition;
