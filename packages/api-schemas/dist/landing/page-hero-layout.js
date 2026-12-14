// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const LandingPageHeroLayoutSchemaKnownMembers = z.enum([
    "SPLIT_MEDIA",
    "DARK_COVER",
    "SPLIT_FORM",
    "COMPACT_CONVERSION",
]);
/**
 * Visual layout mode for a service landing page hero section.
 *
 * @openapiSchema LandingPageHeroLayout
 * @contractShape landing.page-hero-layout
 * @contractRole canonical
 */
export const LandingPageHeroLayoutSchema = Object.assign(z.union([LandingPageHeroLayoutSchemaKnownMembers, z.string()]), { enum: LandingPageHeroLayoutSchemaKnownMembers.enum });
