// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { LandingPageCtaModeSchema } from "./page-cta-mode.js";
const LandingPageHeroSchemaDefinition = z.object({
    /** Optional post-signup destination path for inline email start. */
    emailDestination: z.string().nullish(),
    /** Optional placeholder text when inline email start is active. */
    emailInputPlaceholder: z.string().nullish(),
    /** Primary H1 headline; 3 to 90 characters, no trailing period. */
    headline: z.string(),
    /** Relative path or anchor target for the primary CTA. */
    primaryCtaHref: z.string(),
    /** Primary CTA button label; 1 to 40 characters. */
    primaryCtaLabel: z.string(),
    /** Primary CTA interaction mode. */
    primaryCtaMode: LandingPageCtaModeSchema,
    /** Optional relative path or anchor target for the secondary CTA. */
    secondaryCtaHref: z.string().nullish(),
    /** Optional secondary CTA button label. */
    secondaryCtaLabel: z.string().nullish(),
    /** Concise subtext under the headline; 10 to 200 characters. */
    subtext: z.string(),
});
/**
 * Above-the-fold hero copy, CTA mode, and action destinations.
 *
 * @openapiSchema LandingPageHero
 * @contractShape landing.page-hero
 * @contractRole canonical
 */
export const LandingPageHeroSchema = LandingPageHeroSchemaDefinition;
