// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationHistoryPointKindSchemaKnownMembers = z.enum([
    "STATED",
    "ESTIMATED",
    "LISTED",
    "MARKET",
]);
/**
 * What a value on the timeline comes from.
 *
 * @openapiSchema ValuationHistoryPointKind
 * @contractShape valuation.history-point-kind
 * @contractRole canonical
 */
export const ValuationHistoryPointKindSchema = Object.assign(z.union([ValuationHistoryPointKindSchemaKnownMembers, z.string()]), { enum: ValuationHistoryPointKindSchemaKnownMembers.enum });
