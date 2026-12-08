// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Kind of value a research detail holds
 *
 * @openapiSchema EntityResearchValueType
 * @contractShape entity.research-value-type
 * @contractRole canonical
 */
export const EntityResearchValueTypeSchema = z.enum([
    "text",
    "numeric",
    "monetary",
    "percentage",
    "date",
]);
