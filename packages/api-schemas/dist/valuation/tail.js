// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationTailSchemaKnownMembers = z.enum(["MEASURED", "CALCULATED"]);
/**
 * @openapiSchema ValuationTail
 * @contractShape valuation.tail
 * @contractRole canonical
 */
export const ValuationTailSchema = Object.assign(z.union([ValuationTailSchemaKnownMembers, z.string()]), { enum: ValuationTailSchemaKnownMembers.enum });
