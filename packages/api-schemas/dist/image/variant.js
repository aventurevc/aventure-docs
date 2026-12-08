// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ImageVariantSchemaDefinition = z.object({
    /** Content type verified from the stored image bytes */
    contentType: z.string(),
    /** Actual pixel height */
    height: z.int().min(1),
    /** Managed path of the actual stored variant */
    path: z.string(),
    /** Actual pixel width */
    width: z.int().min(1),
});
/**
 * A stored image variant with verified dimensions and content type
 *
 * @openapiSchema ImageVariant
 * @contractShape image.variant
 * @contractRole canonical
 */
export const ImageVariantSchema = ImageVariantSchemaDefinition;
