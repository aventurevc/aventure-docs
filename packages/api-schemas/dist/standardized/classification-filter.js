// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const StandardizedClassificationFilterSchemaDefinition = z.object({
    /** Existing standardized category; no inferred namespace. */
    category: z.string(),
    /** Exact legacy numeric code; may match multiple editions unless edition is constrained. */
    code: z.int().nullish(),
    /** Exact source-stated code text, never reconstructed from numeric code. */
    codeText: z.string().max(255).nullish(),
    /** Exact supplied codebook edition; omitted does not assume the current edition. */
    edition: z.string().max(128).nullish(),
    /** true selects recorded editions; false selects unknown edition; omit it to match either. */
    hasEdition: z.boolean().nullish(),
});
/**
 * Exact standardized reference tuple. All supplied fields match one reference; no edition filter means any edition, hasEdition=false selects unknown edition.
 *
 * @openapiSchema StandardizedClassificationFilter
 * @contractShape standardized.classification-filter
 * @contractRole canonical
 */
export const StandardizedClassificationFilterSchema = StandardizedClassificationFilterSchemaDefinition;
