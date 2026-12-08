// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ImageVariantSchema } from "../image/variant.js";
const PersonImageSchemaDefinition = z.object({
    /** Whether person image monogram */
    isMonogram: z.boolean(),
    picture: z.string().nullish(),
    /** Verified variants of picture's exact final master path; null means unknown, an empty array means known-empty. Use the master when absent or empty. */
    pictureVariant: z.array(ImageVariantSchema).nullish(),
});
/**
 * A person's image fields, as returned in detail and list responses.
 *
 * @openapiSchema PersonImage
 * @contractShape person.image
 * @contractRole canonical
 */
export const PersonImageSchema = PersonImageSchemaDefinition;
