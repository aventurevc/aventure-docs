// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityTextBundleSchemaDefinition = z.object({
    /** Expanded summary text */
    expanded: z.string().nullish(),
    /** Generated SEO meta description text */
    generatedDescription: z.string().nullish(),
    /** Short summary text */
    short: z.string().nullish(),
});
/**
 * Grouped entity/person text content
 *
 * @openapiSchema EntityTextBundle
 * @contractShape entity.text-bundle
 * @contractRole canonical
 */
export const EntityTextBundleSchema = EntityTextBundleSchemaDefinition;
