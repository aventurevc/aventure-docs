// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationMultipleTypeSchemaKnownMembers = z.enum([
    "MARKET_VALUE_TO_REVENUE",
    "GROWTH_ADJUSTED_REVENUE",
    "PRICE_TO_BOOK",
    "PRICE_TO_EARNINGS",
    "EV_TO_EBITDA",
    "PERCENT_OF_RAUM",
]);
/**
 * Valuation multiple basis used for a listed-company comparison.
 *
 * @openapiSchema ValuationMultipleType
 * @contractShape valuation.multiple-type
 * @contractRole canonical
 */
export const ValuationMultipleTypeSchema = Object.assign(z.union([ValuationMultipleTypeSchemaKnownMembers, z.string()]), { enum: ValuationMultipleTypeSchemaKnownMembers.enum });
