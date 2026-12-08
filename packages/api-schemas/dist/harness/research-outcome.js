// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const HarnessResearchOutcomeSchemaKnownMembers = z.enum(["PARTIAL", "BLOCKED"]);
/**
 * How unsuccessful research ended: PARTIAL (some of it finished) or BLOCKED
 *
 * @openapiSchema HarnessResearchOutcome
 * @contractShape harness.research-outcome
 * @contractRole canonical
 */
export const HarnessResearchOutcomeSchema = Object.assign(z.union([HarnessResearchOutcomeSchemaKnownMembers, z.string()]), { enum: HarnessResearchOutcomeSchemaKnownMembers.enum });
