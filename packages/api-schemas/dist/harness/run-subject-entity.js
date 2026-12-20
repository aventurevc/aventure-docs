// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * The profile a research run's target resolves to: id, slug, brand name, square logo, and public page URL. A hidden or unpublished profile is named only to a caller with private-visibility authority and has no public page URL.
 *
 * @openapiSchema HarnessRunSubjectEntity
 * @contractShape harness.run-subject-entity
 * @contractRole canonical
 */
export const HarnessRunSubjectEntitySchema = z.object({
    /** Entity id */
    id: z.uuid(),
    /** Square logo path; the standard logo when the profile has no square logo; null without either */
    logoSquare: z.string().nullish(),
    /** Brand name the profile heading shows */
    nameBrand: z.string(),
    /** Exact absolute public profile URL; null when the profile has no renderable public route */
    publicUrl: z.string().nullish(),
    /** Current public profile slug */
    slug: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255),
});
