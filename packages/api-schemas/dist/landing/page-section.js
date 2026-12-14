// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const LandingPageSectionSchemaDefinition = z.object({
    /** Optional relative path or anchor target for the section CTA. */
    ctaHref: z.string().nullish(),
    /** Optional section CTA label. */
    ctaLabel: z.string().nullish(),
    /** Section heading; 2 to 100 characters. */
    heading: z.string(),
    /** Stable section slot key bound by the page template. */
    slotKey: z.string(),
    /** Optional section supporting sentence. */
    subtext: z.string().nullish(),
});
/**
 * Editable heading, subtext, and optional action for one page section slot.
 *
 * @openapiSchema LandingPageSection
 * @contractShape landing.page-section
 * @contractRole canonical
 */
export const LandingPageSectionSchema = LandingPageSectionSchemaDefinition;
