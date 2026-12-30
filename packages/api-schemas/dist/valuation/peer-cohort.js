// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationPeerCohortSchemaKnownMembers = z.enum(["COMPARABLE_PEER", "INDUSTRY"]);
/**
 * @openapiSchema ValuationPeerCohort
 * @contractShape valuation.peer-cohort
 * @contractRole canonical
 */
export const ValuationPeerCohortSchema = Object.assign(z.union([ValuationPeerCohortSchemaKnownMembers, z.string()]), { enum: ValuationPeerCohortSchemaKnownMembers.enum });
