// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityResearchPublicSourceSchema } from "./research-public-source.js";
const EntityCounterpartEvidenceSchemaDefinition = z.object({
    /** Source-stated effective date, preserving stored precision. */
    asOf: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Relationship-specific detail note when recorded. */
    detail: z.string().nullish(),
    /** Integer id of the relationship record. */
    id: z.int(),
    /** Whether this underlying relationship edge is current. */
    isCurrent: z.boolean().nullish(),
    /** Offering entity UUID that owns this edge when surfaced through a vendor offering. */
    offeringId: z.uuid().nullish(),
    /** Published source page behind this edge when public. */
    publicSource: EntityResearchPublicSourceSchema.nullish(),
});
/**
 * Single relationship edge contributing to a counterpart group, preserving optional offering attribution, detail note, effective date, and public source.
 *
 * @openapiSchema EntityCounterpartEvidence
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @endpoint GET /v1/entities/{entityId}/relationships
 * @endpoint GET /v1/entities/relationships/{relationshipId}
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntityRelationshipSchema
 * @contractShape entity.counterpart-evidence
 * @contractRole canonical
 */
export const EntityCounterpartEvidenceSchema = EntityCounterpartEvidenceSchemaDefinition;
//# sourceMappingURL=counterpart-evidence.js.map