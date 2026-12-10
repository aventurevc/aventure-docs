// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SavedResourceFrontmatterSchemaDefinition = z.object({
    description: z.string().max(255).nullish(),
    /** Title */
    title: z.string().min(1).max(100),
});
/**
 * Saved resource frontmatter
 *
 * @openapiSchema SavedResourceFrontmatter
 * @contractShape saved.resource-frontmatter
 * @contractRole canonical
 */
export const SavedResourceFrontmatterSchema = SavedResourceFrontmatterSchemaDefinition;
