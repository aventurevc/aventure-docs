// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { LandingPageVariantSchema } from "./page-variant.js";
const LandingPageEntrySchemaDefinition = z.object({
    /** Variant key served when no ?variant query parameter is supplied. */
    defaultVariantKey: z.string(),
    /** Front-end route path starting with '/', e.g. /research-reports. */
    route: z.string(),
    /** All variants configured for this route. */
    variant: z.array(LandingPageVariantSchema),
});
/**
 * Route binding with its active default variant and all experiment variants.
 *
 * @openapiSchema LandingPageEntry
 * @contractShape landing.page-entry
 * @contractRole canonical
 */
export const LandingPageEntrySchema = LandingPageEntrySchemaDefinition;
