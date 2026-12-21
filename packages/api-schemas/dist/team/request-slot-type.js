// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRequestSlotTypeSchemaKnownMembers = z.enum(["FILE", "URL"]);
/**
 * Whether a checklist slot expects an uploaded file or a URL link.
 *
 * @openapiSchema TeamRequestSlotType
 * @contractShape team.request-slot-type
 * @contractRole canonical
 */
export const TeamRequestSlotTypeSchema = Object.assign(z.union([TeamRequestSlotTypeSchemaKnownMembers, z.string()]), { enum: TeamRequestSlotTypeSchemaKnownMembers.enum });
/**
 * @deprecated Use TeamRequestSlotTypeSchema instead.
 * @openapiSchema TeamRequestSlotType
 * @contractShape team.request-slot-type
 * @contractRole projection
 */
export { TeamRequestSlotTypeSchema as PortfolioUpdateSlotTypeSchema, };
