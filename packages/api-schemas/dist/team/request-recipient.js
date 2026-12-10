// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateRecipientStatusSchema } from "../portfolio/update-recipient-status.js";
import { TeamRelationshipStageSchema } from "./relationship-stage.js";
import { TeamRelationshipTargetTypeSchema } from "./relationship-target-type.js";
import { TeamRelationshipTypeSchema } from "./relationship-type.js";
const TeamRequestRecipientSchemaDefinition = z.object({
    firstViewedAt: z.iso.datetime({ offset: true }).nullish(),
    hasBouncedEmail: z.boolean(),
    id: z.uuid(),
    lastReminderSentAt: z.iso.datetime({ offset: true }).nullish(),
    linkId: z.uuid().nullish(),
    name: z.string(),
    relationshipId: z.uuid(),
    relationshipStage: TeamRelationshipStageSchema,
    relationshipType: z.array(TeamRelationshipTypeSchema),
    reminderCount: z.int(),
    reportingCurrency: z.string().nullish(),
    requestId: z.uuid(),
    reviewedAt: z.iso.datetime({ offset: true }).nullish(),
    revision: z.int(),
    shareToken: z.string().nullish(),
    status: PortfolioUpdateRecipientStatusSchema,
    submittedAt: z.iso.datetime({ offset: true }).nullish(),
    targetType: TeamRelationshipTargetTypeSchema,
    website: z.string().nullish(),
});
/**
 * @openapiSchema TeamRequestRecipient
 * @contractShape team.request-recipient
 * @contractRole canonical
 */
export const TeamRequestRecipientSchema = TeamRequestRecipientSchemaDefinition;
