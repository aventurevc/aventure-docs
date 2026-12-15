// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Optional UTM campaign, content, or term selectors routing ad traffic to a variant.
 *
 * @openapiSchema LandingPageUtmMatch
 * @contractShape landing.page-utm-match
 * @contractRole canonical
 */
export const LandingPageUtmMatchSchema = z.object({
    /** Optional utm_campaign value matched case-insensitively. */
    utmCampaign: z.string().nullish(),
    /** Optional utm_content value matched case-insensitively. */
    utmContent: z.string().nullish(),
    /** Optional utm_term value matched case-insensitively. */
    utmTerm: z.string().nullish(),
});
