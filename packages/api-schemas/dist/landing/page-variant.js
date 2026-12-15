// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { LandingPageConversionSchema } from "./page-conversion.js";
import { LandingPageFaqSchema } from "./page-faq.js";
import { LandingPageHeroLayoutSchema } from "./page-hero-layout.js";
import { LandingPageHeroSchema } from "./page-hero.js";
import { LandingPageSectionSchema } from "./page-section.js";
import { LandingPageUtmMatchSchema } from "./page-utm-match.js";
const LandingPageVariantSchemaDefinition = z.object({
    /** Optional below-the-fold conversion module copy. */
    conversion: LandingPageConversionSchema.nullish(),
    /** Ordered FAQ items shown on this variant. */
    faq: z.array(LandingPageFaqSchema),
    /** Above-the-fold hero copy and primary action. */
    hero: LandingPageHeroSchema,
    /** Hero layout variant. */
    heroLayout: LandingPageHeroLayoutSchema,
    /** Stable slug key selected by ?variant=<key> or defaultVariantKey. */
    key: z.string(),
    /** Operator-facing label for this variant. */
    label: z.string(),
    /** Meta description for search snippets. */
    metaDescription: z.string(),
    /** HTML title tag for search engines and browser tabs. */
    metaTitle: z.string(),
    /** Optional BillingPlanCatalog routeOffer variant key paired with this page. */
    offerVariantKey: z.string().nullish(),
    /** Operator-only target Google search query or buyer pain point. */
    painPointQuery: z.string().nullish(),
    /** Editable section copy keyed by slotKey. */
    section: z.array(LandingPageSectionSchema),
    /** Optional percentage traffic split weight (0 to 100) for weighted variant assignment. */
    trafficWeight: z.int().nullish(),
    /** Optional UTM parameter matching rules that route matching ad traffic to this variant. */
    utmMatch: LandingPageUtmMatchSchema.nullish(),
});
/**
 * Complete editable copy, layout, and CTA configuration for one page variant.
 *
 * @openapiSchema LandingPageVariant
 * @contractShape landing.page-variant
 * @contractRole canonical
 */
export const LandingPageVariantSchema = LandingPageVariantSchemaDefinition;
