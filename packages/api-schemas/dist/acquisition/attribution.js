// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Optional first-party paid and organic acquisition attribution captured from visitor landing, UTM parameters, ad click identifiers, and US CCPA ad opt-out preference.
 *
 * @openapiSchema AcquisitionAttribution
 * @contractShape acquisition.attribution
 * @contractRole canonical
 */
export const AcquisitionAttributionSchema = z.object({
    /** True when the visitor exercised US CCPA ad opt-out (for example Global Privacy Control); suppresses Meta CAPI, Google Ads, and Reddit Conversions API dispatch while retaining internal first-party attribution. */
    adOptOut: z.boolean().nullish(),
    /** Client-generated event identifier used to deduplicate pixel and server events. */
    clientEventId: z.string().max(128).nullish(),
    /** Meta click cookie identifier (_fbc cookie). */
    fbc: z.string().max(256).nullish(),
    /** Meta Ads click identifier (fbclid). */
    fbclid: z.string().max(256).nullish(),
    /** Meta browser pixel identifier (_fbp cookie). */
    fbp: z.string().max(256).nullish(),
    /** First-touch landing route recorded on the visitor's initial session. */
    firstTouchLandingRoute: z.string().max(256).nullish(),
    /** First-touch landing variant key recorded on the visitor's initial session. */
    firstTouchLandingVariant: z.string().max(128).nullish(),
    /** First-touch utm_campaign recorded on the visitor's initial session. */
    firstTouchUtmCampaign: z.string().max(256).nullish(),
    /** First-touch utm_medium recorded on the visitor's initial session. */
    firstTouchUtmMedium: z.string().max(128).nullish(),
    /** First-touch utm_source recorded on the visitor's initial session. */
    firstTouchUtmSource: z.string().max(128).nullish(),
    /** Google Ads app-to-web click identifier (gbraid). */
    gbraid: z.string().max(256).nullish(),
    /** Google Ads click identifier (gclid). */
    gclid: z.string().max(256).nullish(),
    /** Landing page catalog revision number served when the visitor landed. */
    landingCatalogRevision: z.int().min(1).nullish(),
    /** Last-touch service landing route path (for example /research-reports). */
    landingRoute: z.string().max(256).nullish(),
    /** Active landing page catalog variant key served on the landing route. */
    landingVariant: z.string().max(128).nullish(),
    /** Reddit Ads click identifier (rdt_cid). */
    rdtCid: z.string().max(256).nullish(),
    /** Sanitized HTTP referrer URL from the landing visit. */
    referrerUrl: z.string().max(512).nullish(),
    /** Last-touch utm_campaign identifier. */
    utmCampaign: z.string().max(256).nullish(),
    /** Last-touch utm_content creative or ad variant tag. */
    utmContent: z.string().max(256).nullish(),
    /** Last-touch utm_medium parameter (for example cpc, paid_social, organic). */
    utmMedium: z.string().max(128).nullish(),
    /** Last-touch utm_source parameter (for example google, meta, linkedin). */
    utmSource: z.string().max(128).nullish(),
    /** Last-touch utm_term search keyword or audience term. */
    utmTerm: z.string().max(256).nullish(),
    /** Google Ads web-to-app click identifier (wbraid). */
    wbraid: z.string().max(256).nullish(),
});
