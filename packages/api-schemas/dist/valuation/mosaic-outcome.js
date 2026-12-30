// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationMosaicOutcomeSchemaKnownMembers = z.enum(["STATED", "ESTIMATED", "NOT_ESTIMATED"]);
/**
 * Whether a round's valuation is stated, estimated, or not estimated.
 *
 * @openapiSchema ValuationMosaicOutcome
 * @contractShape valuation.mosaic-outcome
 * @contractRole canonical
 */
export const ValuationMosaicOutcomeSchema = Object.assign(z.union([ValuationMosaicOutcomeSchemaKnownMembers, z.string()]), { enum: ValuationMosaicOutcomeSchemaKnownMembers.enum });
