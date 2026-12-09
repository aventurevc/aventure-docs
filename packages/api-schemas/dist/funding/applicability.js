// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const FundingApplicabilitySchemaKnownMembers = z.enum(["UNKNOWN", "NOT_APPLICABLE", "RECORDED"]);
/**
 * Whether financing amounts are recorded, unknown, or inapplicable.
 *
 * @openapiSchema FundingApplicability
 * @contractShape funding.applicability
 * @contractRole canonical
 */
export const FundingApplicabilitySchema = Object.assign(z.union([FundingApplicabilitySchemaKnownMembers, z.string()]), { enum: FundingApplicabilitySchemaKnownMembers.enum });
