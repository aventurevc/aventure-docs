// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Editable heading, subtext, and destination for the conversion module.
 *
 * @openapiSchema LandingPageConversion
 * @contractShape landing.page-conversion
 * @contractRole canonical
 */
export const LandingPageConversionSchema = z.object({
    /** Post-signup destination path starting with '/'. */
    destination: z.string(),
    /** Conversion module heading. */
    heading: z.string(),
    /** Conversion module subtext. */
    subtext: z.string(),
});
