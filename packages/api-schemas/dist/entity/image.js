// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ImageVariantSchema } from "../image/variant.js";
const EntityImageSchemaDefinition = z.object({
    /** True when this entity owns a real non-monogram square logo on its own record rather than inheriting a parent or provider mark; null when unknown. */
    hasOwnLogo: z.boolean().nullish(),
    /** Whether entity image monogram */
    isMonogram: z.boolean(),
    logo: z.string().nullish(),
    logoSquare: z.string().nullish(),
    /** Perceptual visual hash of logoSquare (`aHash:dHash` hex pair or `sha256:` fallback) used to deduplicate identical marks stored under distinct storage paths; omitted when unavailable. */
    logoSquareHash: z.string().nullish(),
    /** Verified variants of logoSquare's exact final master path; null means unknown, an empty array means known-empty. Use the master when absent or empty. */
    logoSquareVariant: z.array(ImageVariantSchema).nullish(),
    /** Verified variants of logo's exact final master path; null means unknown, an empty array means known-empty. Use the master when absent or empty. */
    logoVariant: z.array(ImageVariantSchema).nullish(),
});
/**
 * Grouped entity image fields for square, standard, and monogram logo state
 *
 * @openapiSchema EntityImage
 * @contractShape entity.image
 * @contractRole canonical
 */
export const EntityImageSchema = EntityImageSchemaDefinition;
