// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { LandingPageEntrySchema } from "./page-entry.js";
const LandingPageCatalogDetailSchemaDefinition = z.object({
    /** Stored catalog revision. */
    catalogRevision: z.int(),
    /** Configured landing page routes and their variants. */
    page: z.array(LandingPageEntrySchema),
});
/**
 * Landing page catalog and the stored revision serving or created by an edit.
 *
 * @openapiSchema LandingPageCatalogDetail
 * @contractShape landing.page-catalog-detail
 * @contractRole canonical
 */
export const LandingPageCatalogDetailSchema = LandingPageCatalogDetailSchemaDefinition;
