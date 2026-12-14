// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const LandingPageFaqSchemaDefinition = z.object({
    /** Plain-text answer sentence(s). */
    answer: z.string(),
    /** When true, omitted in native Apple app-store shells. */
    billingOnly: z.boolean(),
    /** Optional relative link target. */
    href: z.string().nullish(),
    /** Optional link text when href is present. */
    linkLabel: z.string().nullish(),
    /** Question heading. */
    question: z.string(),
});
/**
 * Single question-and-answer entry on a service landing page.
 *
 * @openapiSchema LandingPageFaq
 * @contractShape landing.page-faq
 * @contractRole canonical
 */
export const LandingPageFaqSchema = LandingPageFaqSchemaDefinition;
