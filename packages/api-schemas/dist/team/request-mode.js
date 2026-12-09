// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRequestModeSchemaKnownMembers = z.enum(["OPEN_LINK", "RECIPIENT_CAMPAIGN"]);
/**
 * Delivery modality for a team request (`OPEN_LINK` or `RECIPIENT_CAMPAIGN`).
 *
 * @openapiSchema TeamRequestMode
 * @contractShape team.request-mode
 * @contractRole canonical
 */
export const TeamRequestModeSchema = Object.assign(z.union([TeamRequestModeSchemaKnownMembers, z.string()]), { enum: TeamRequestModeSchemaKnownMembers.enum });
