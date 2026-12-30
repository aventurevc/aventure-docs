// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationMosaicRefusalSchemaKnownMembers = z.enum([
    "NOT_A_PRICED_EQUITY_ROUND",
    "UNSUPPORTED_CURRENCY",
    "MISSING_DATE",
    "FUTURE_DATE",
    "NO_AMOUNT_OR_NEIGHBOR",
    "NO_SUPPORTED_EVIDENCE",
    "RANGE_TOO_WIDE",
]);
/**
 * Why a round has no estimated valuation.
 *
 * @openapiSchema ValuationMosaicRefusal
 * @contractShape valuation.mosaic-refusal
 * @contractRole canonical
 */
export const ValuationMosaicRefusalSchema = Object.assign(z.union([ValuationMosaicRefusalSchemaKnownMembers, z.string()]), { enum: ValuationMosaicRefusalSchemaKnownMembers.enum });
