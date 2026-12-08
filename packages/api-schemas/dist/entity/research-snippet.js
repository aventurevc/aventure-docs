// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContentComplianceSchema } from "../content/compliance.js";
import { EntityResearchPublicSourceSchema } from "./research-public-source.js";
/**
 * Persisted research snippet row for one entity.
 *
 * @openapiSchema EntityResearchSnippet
 * @contractShape entity.research-snippet
 * @contractRole canonical
 */
export const EntityResearchSnippetSchema = z.object({
    /** Character and word counts for this snippet and whether it meets its type's length and paragraph rules; null when not checked. */
    compliance: ContentComplianceSchema.nullish(),
    /** Entity id (UUID) */
    entityId: z.uuid(),
    id: z.int(),
    /** Current row. The live snippet for its type; demoted historical rows read only with includePrivate. */
    isCurrent: z.boolean().optional(),
    /** Primary row among the current snippets of its type. */
    isPrimary: z.boolean().optional(),
    /** Published page behind this value, read from the provenance event that wrote it; absent for internal sources. */
    publicSource: EntityResearchPublicSourceSchema.nullish(),
    text: z.string(),
    textType: z.string(),
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Whether the snippet appears in default reads. Admin/private reads (includePrivate) also return hidden rows. */
    visible: z.boolean().optional(),
});
