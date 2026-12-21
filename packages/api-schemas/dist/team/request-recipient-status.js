// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRequestRecipientStatusSchemaKnownMembers = z.enum([
    "NOT_STARTED",
    "IN_PROGRESS",
    "SUBMITTED",
    "APPROVED",
    "REVISION_REQUESTED",
]);
/**
 * Current progress and review state of one portfolio company's update.
 *
 * @openapiSchema TeamRequestRecipientStatus
 * @contractShape team.request-recipient-status
 * @contractRole canonical
 */
export const TeamRequestRecipientStatusSchema = Object.assign(z.union([TeamRequestRecipientStatusSchemaKnownMembers, z.string()]), { enum: TeamRequestRecipientStatusSchemaKnownMembers.enum });
/**
 * @deprecated Use TeamRequestRecipientStatusSchema instead.
 * @openapiSchema TeamRequestRecipientStatus
 * @contractShape team.request-recipient-status
 * @contractRole projection
 */
export { TeamRequestRecipientStatusSchema as PortfolioUpdateRecipientStatusSchema, };
