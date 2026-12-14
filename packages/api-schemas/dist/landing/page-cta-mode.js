// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const LandingPageCtaModeSchemaKnownMembers = z.enum([
    "LINK",
    "INLINE_EMAIL_START",
    "SCROLL_TO_CONVERSION",
]);
/**
 * How the hero primary CTA acts when a visitor engages with it.
 *
 * @openapiSchema LandingPageCtaMode
 * @contractShape landing.page-cta-mode
 * @contractRole canonical
 */
export const LandingPageCtaModeSchema = Object.assign(z.union([LandingPageCtaModeSchemaKnownMembers, z.string()]), { enum: LandingPageCtaModeSchemaKnownMembers.enum });
