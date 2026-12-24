// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationChapterKindSchemaKnownMembers = z.enum([
    "WHOLE",
    "BEFORE_FIRST_VALUATION",
    "RISE",
    "LARGEST_RISE",
    "RECOVERY",
    "FALL",
    "RECENT",
    "UNRECORDED_YEARS",
    "LATER_ROUND",
    "STOCK_MARKET",
    "LAST_MONTH",
]);
/**
 * What a part of the story covers.
 *
 * @openapiSchema ValuationChapterKind
 * @contractShape valuation.chapter-kind
 * @contractRole canonical
 */
export const ValuationChapterKindSchema = Object.assign(z.union([ValuationChapterKindSchemaKnownMembers, z.string()]), { enum: ValuationChapterKindSchemaKnownMembers.enum });
