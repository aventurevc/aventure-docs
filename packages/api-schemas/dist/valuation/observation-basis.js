// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationObservationBasisSchemaKnownMembers = z.enum([
    "POST_MONEY",
    "PRE_MONEY",
    "REPORTED_ASSUMED_POST",
    "VALUATION_CAP",
    "MARKET_CAP",
    "PROSPECTUS_IMPLIED_MARKET_CAP",
]);
/**
 * Valuation measurement basis on a unified observation.
 *
 * @openapiSchema ValuationObservationBasis
 * @contractShape valuation.observation-basis
 * @contractRole canonical
 */
export const ValuationObservationBasisSchema = Object.assign(z.union([ValuationObservationBasisSchemaKnownMembers, z.string()]), { enum: ValuationObservationBasisSchemaKnownMembers.enum });
